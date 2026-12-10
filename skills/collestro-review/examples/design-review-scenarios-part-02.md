# Volume 11 - Design Review Scenarios (Part 2 of 3)

## Scenario 76: Unsaved Changes meets Tesler's Law

<a id="scenario-76-unsaved-changes-meets-tesler-s-law"></a>

**Context.** A user is in the unsaved changes while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Explicit loss warning - States that edits will be discarded if closed.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-14 - Unsaved Changes |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 77: Unsaved Changes meets Loss Aversion

<a id="scenario-77-unsaved-changes-meets-loss-aversion"></a>

**Context.** A user is in the unsaved changes while trying to complete a task where Loss Aversion applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Explicit loss warning - States that edits will be discarded if closed.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-14 - Unsaved Changes |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety |

## Scenario 78: Partial Success meets Postel's Law

<a id="scenario-78-partial-success-meets-postel-s-law"></a>

**Context.** A user is in the partial success while trying to complete a task where Postel's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Clear tally - Displays exact counts of succeeded and failed items.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-15 - Partial Success |
| Law | LAW-05 - Postel's Law |
| Shared tags | data |

## Scenario 79: Partial Success meets Peak-End Rule

<a id="scenario-79-partial-success-meets-peak-end-rule"></a>

**Context.** A user is in the partial success while trying to complete a task where Peak-End Rule applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** Clear tally - Displays exact counts of succeeded and failed items.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-15 - Partial Success |
| Law | LAW-06 - Peak-End Rule |
| Shared tags | feedback |

## Scenario 80: Confirmation State meets Peak-End Rule

<a id="scenario-80-confirmation-state-meets-peak-end-rule"></a>

**Context.** A user is in the confirmation state while trying to complete a task where Peak-End Rule applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** Named subject - Explicitly names the item or person affected.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-17 - Confirmation State |
| Law | LAW-06 - Peak-End Rule |
| Shared tags | trust |

## Scenario 81: Timeout State meets Tesler's Law

<a id="scenario-81-timeout-state-meets-tesler-s-law"></a>

**Context.** A user is in the timeout state while trying to complete a task where Tesler's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Explicit timeout notice - Explains that the server exceeded the response deadline.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-18 - Timeout State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 82: Timeout State meets Doherty Threshold

<a id="scenario-82-timeout-state-meets-doherty-threshold"></a>

**Context.** A user is in the timeout state while trying to complete a task where Doherty Threshold applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Explicit timeout notice - Explains that the server exceeded the response deadline.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-18 - Timeout State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | performance |

## Scenario 83: Conflict State meets Tesler's Law

<a id="scenario-83-conflict-state-meets-tesler-s-law"></a>

**Context.** A user is in the conflict state while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Who edited and when - Names the teammate and timestamp of the competing edit.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-19 - Conflict State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 84: Conflict State meets Zeigarnik Effect

<a id="scenario-84-conflict-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the conflict state while trying to complete a task where Zeigarnik Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Who edited and when - Names the teammate and timestamp of the competing edit.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-19 - Conflict State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | recovery |

## Scenario 85: Conflict State meets Loss Aversion

<a id="scenario-85-conflict-state-meets-loss-aversion"></a>

**Context.** A user is in the conflict state while trying to complete a task where Loss Aversion applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Who edited and when - Names the teammate and timestamp of the competing edit.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-19 - Conflict State |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety |

## Scenario 86: Upload / Download State meets Goal-Gradient Effect

<a id="scenario-86-upload-download-state-meets-goal-gradient-effect"></a>

**Context.** A user is in the upload / download state while trying to complete a task where Goal-Gradient Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Per-file progress - Individual progress bars and transfer speeds.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-20 - Upload / Download State |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback |

## Scenario 87: Upload / Download State meets Flow

<a id="scenario-87-upload-download-state-meets-flow"></a>

**Context.** A user is in the upload / download state while trying to complete a task where Flow applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Modal prompts during focused work. They break the state and are often dismissed without reading.

**Likely mechanism.** Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

**Diagnostic questions.**

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?

**Recommended response.** Set a clear goal for the session. Ambiguity about what to do next breaks absorption.

**State requirement.** Per-file progress - Individual progress bars and transfer speeds.

**Measurement.** M-02 - Session duration and uninterrupted work blocks.

| Reference | Entry |
| --- | --- |
| State | STATE-20 - Upload / Download State |
| Law | LAW-18 - Flow |
| Shared tags | performance |

## Scenario 88: Background Processing meets Goal-Gradient Effect

<a id="scenario-88-background-processing-meets-goal-gradient-effect"></a>

**Context.** A user is in the background processing while trying to complete a task where Goal-Gradient Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Reassurance to leave - Tells users they can safely close or navigate away.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-21 - Background Processing |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback |

## Scenario 89: Background Processing meets Flow

<a id="scenario-89-background-processing-meets-flow"></a>

**Context.** A user is in the background processing while trying to complete a task where Flow applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Modal prompts during focused work. They break the state and are often dismissed without reading.

**Likely mechanism.** Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

**Diagnostic questions.**

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?

**Recommended response.** Set a clear goal for the session. Ambiguity about what to do next breaks absorption.

**State requirement.** Reassurance to leave - Tells users they can safely close or navigate away.

**Measurement.** M-02 - Session duration and uninterrupted work blocks.

| Reference | Entry |
| --- | --- |
| State | STATE-21 - Background Processing |
| Law | LAW-18 - Flow |
| Shared tags | performance |

## Scenario 90: Cancelled State meets Tesler's Law

<a id="scenario-90-cancelled-state-meets-tesler-s-law"></a>

**Context.** A user is in the cancelled state while trying to complete a task where Tesler's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Explicit cancellation notice - Confirms the cancellation completed cleanly.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-22 - Cancelled State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 91: Cancelled State meets Chesterton's Fence

<a id="scenario-91-cancelled-state-meets-chesterton-s-fence"></a>

**Context.** A user is in the cancelled state while trying to complete a task where Chesterton's Fence applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Deleting validation because it blocks a demo. The validation may be protective.

**Likely mechanism.** Existing practices often encode hard-won knowledge that is not written down. A rule, workaround, or constraint that looks arbitrary may exist because of a failure that is no longer visible in the current code or process.

**Diagnostic questions.**

- Why does this fence exist?
- Who knows the history?
- Does the original condition still apply?

**Recommended response.** Investigate before removing. Understand the original problem.

**State requirement.** Explicit cancellation notice - Confirms the cancellation completed cleanly.

**Measurement.** M-18 - Incidents after removing legacy controls.

| Reference | Entry |
| --- | --- |
| State | STATE-22 - Cancelled State |
| Law | LAW-36 - Chesterton's Fence |
| Shared tags | safety |

## Scenario 92: Maintenance State meets Doherty Threshold

<a id="scenario-92-maintenance-state-meets-doherty-threshold"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | performance |

## Scenario 93: Maintenance State meets Chesterton's Fence

<a id="scenario-93-maintenance-state-meets-chesterton-s-fence"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Chesterton's Fence applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Deleting validation because it blocks a demo. The validation may be protective.

**Likely mechanism.** Existing practices often encode hard-won knowledge that is not written down. A rule, workaround, or constraint that looks arbitrary may exist because of a failure that is no longer visible in the current code or process.

**Diagnostic questions.**

- Why does this fence exist?
- Who knows the history?
- Does the original condition still apply?

**Recommended response.** Investigate before removing. Understand the original problem.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-18 - Incidents after removing legacy controls.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-36 - Chesterton's Fence |
| Shared tags | process |

## Scenario 94: First-Time User meets Von Restorff Effect

<a id="scenario-94-first-time-user-meets-von-restorff-effect"></a>

**Context.** A user is in the first-time user while trying to complete a task where Von Restorff Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Highlighting every card and call to action. The page becomes a highlight reel and nothing is prioritized.

**Likely mechanism.** Attention is drawn to difference. Distinctiveness creates a local contrast that captures attention during encoding and provides a unique retrieval cue later. The isolated item is remembered because it is separable from the background pattern.

**Diagnostic questions.**

- How many elements are competing to be the most important?
- What is the one thing the user should do here?
- Does our emphasis still work in grayscale?

**Recommended response.** Reserve visual distinction for one element per decision. A single high-contrast action is noticed; five are not.

**State requirement.** Warm personalized greeting - Welcomes the user by name with an encouraging tone.

**Measurement.** M-10 - First-click accuracy on the intended primary action.

| Reference | Entry |
| --- | --- |
| State | STATE-24 - First-Time User |
| Law | LAW-08 - Von Restorff Effect |
| Shared tags | content |

## Scenario 95: Completion State meets Tesler's Law

<a id="scenario-95-completion-state-meets-tesler-s-law"></a>

**Context.** A user is in the completion state while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Celebratory visual - A completion badge or subtle celebration graphic.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-25 - Completion State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | trust |

## Scenario 96: Completion State meets Loss Aversion

<a id="scenario-96-completion-state-meets-loss-aversion"></a>

**Context.** A user is in the completion state while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Celebratory visual - A completion badge or subtle celebration graphic.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-25 - Completion State |
| Law | LAW-32 - Loss Aversion |
| Shared tags | trust |

## Scenario 97: Hover / Focus / Pressed meets Doherty Threshold

<a id="scenario-97-hover-focus-pressed-meets-doherty-threshold"></a>

**Context.** A user is in the hover / focus / pressed while trying to complete a task where Doherty Threshold applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Distinct hover state - Slight elevation and color darkening on hover.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-26 - Hover / Focus / Pressed |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback |

## Scenario 98: Instant Update & Undo (Optimistic UI) meets Tesler's Law

<a id="scenario-98-instant-update-undo-optimistic-ui-meets-tesler-s-law"></a>

**Context.** A user is in the instant update & undo (optimistic ui) while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Instant state toggle - The checkbox marks instantly without waiting for the network.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-27 - Instant Update & Undo (Optimistic UI) |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 99: Instant Update & Undo (Optimistic UI) meets Selective Attention

<a id="scenario-99-instant-update-undo-optimistic-ui-meets-selective-attention"></a>

**Context.** A user is in the instant update & undo (optimistic ui) while trying to complete a task where Selective Attention applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Instant state toggle - The checkbox marks instantly without waiting for the network.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-27 - Instant Update & Undo (Optimistic UI) |
| Law | LAW-16 - Selective Attention |
| Shared tags | safety |

## Scenario 100: Undo State meets Fitts's Law

<a id="scenario-100-undo-state-meets-fitts-s-law"></a>

**Context.** A user is in the undo state while trying to complete a task where Fitts's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Tiny icon-only buttons with no expanded hit area. Missed taps, accidental neighboring actions, and abandonment.

**Likely mechanism.** Aiming is a feedback loop. The user makes an initial ballistic movement toward the target, then corrects with smaller adjustments until the pointer lands inside the target. Larger targets allow the initial movement to succeed without correction; smaller targets demand additional correction cycles, each costing time and adding error risk.

**Diagnostic questions.**

- Which of our targets are small, far, or adjacent to a destructive neighbor?
- Where do users have to reposition their hand or hunt for the primary action?
- Which controls could keep their visual size but gain a larger hit area?

**Recommended response.** Make primary actions large and visually distinct. Size directly reduces correction cycles and errors on the most important path.

**State requirement.** Instant action toast - Confirms which item was moved or archived.

**Measurement.** M-03 - Mis-tap and accidental activation rate per control.

| Reference | Entry |
| --- | --- |
| State | STATE-28 - Undo State |
| Law | LAW-02 - Fitts's Law |
| Shared tags | safety |

## Scenario 101: Undo State meets Tesler's Law

<a id="scenario-101-undo-state-meets-tesler-s-law"></a>

**Context.** A user is in the undo state while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Instant action toast - Confirms which item was moved or archived.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-28 - Undo State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 102: Undo State meets Doherty Threshold

<a id="scenario-102-undo-state-meets-doherty-threshold"></a>

**Context.** A user is in the undo state while trying to complete a task where Doherty Threshold applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Instant action toast - Confirms which item was moved or archived.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-28 - Undo State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback |

## Scenario 103: Undo State meets Gestalt Common Fate

<a id="scenario-103-undo-state-meets-gestalt-common-fate"></a>

**Context.** A user is in the undo state while trying to complete a task where Gestalt Common Fate applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Independent animations for a single conceptual object. The object feels fragmented.

**Likely mechanism.** Motion is a powerful grouping cue. Elements that share direction and timing are perceived as a single group or system, even when they are visually dissimilar and spatially separated.

**Diagnostic questions.**

- What does this animation group or explain?
- Are related elements moving together?
- Does motion reinforce cause and effect?

**Recommended response.** Animate related elements together. Shared motion creates a perceived group.

**State requirement.** Instant action toast - Confirms which item was moved or archived.

**Measurement.** M-02 - Time to understand a transition.

| Reference | Entry |
| --- | --- |
| State | STATE-28 - Undo State |
| Law | LAW-26 - Gestalt Common Fate |
| Shared tags | feedback |

## Scenario 104: Too Many Requests meets Tesler's Law

<a id="scenario-104-too-many-requests-meets-tesler-s-law"></a>

**Context.** A user is in the too many requests while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Transparent reason - Explains that rate limiting is a security measure.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-29 - Too Many Requests |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 105: Too Many Requests meets Doherty Threshold

<a id="scenario-105-too-many-requests-meets-doherty-threshold"></a>

**Context.** A user is in the too many requests while trying to complete a task where Doherty Threshold applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Transparent reason - Explains that rate limiting is a security measure.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-29 - Too Many Requests |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | performance |

## Scenario 106: Too Many Requests meets Loss Aversion

<a id="scenario-106-too-many-requests-meets-loss-aversion"></a>

**Context.** A user is in the too many requests while trying to complete a task where Loss Aversion applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Transparent reason - Explains that rate limiting is a security measure.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-29 - Too Many Requests |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety |

## Scenario 107: Waiting in Queue meets Flow

<a id="scenario-107-waiting-in-queue-meets-flow"></a>

**Context.** A user is in the waiting in queue while trying to complete a task where Flow applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Modal prompts during focused work. They break the state and are often dismissed without reading.

**Likely mechanism.** Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

**Diagnostic questions.**

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?

**Recommended response.** Set a clear goal for the session. Ambiguity about what to do next breaks absorption.

**State requirement.** Real queue position - Displays the current spot in line.

**Measurement.** M-02 - Session duration and uninterrupted work blocks.

| Reference | Entry |
| --- | --- |
| State | STATE-30 - Waiting in Queue |
| Law | LAW-18 - Flow |
| Shared tags | performance |

## Scenario 108: Sync State meets Postel's Law

<a id="scenario-108-sync-state-meets-postel-s-law"></a>

**Context.** A user is in the sync state while trying to complete a task where Postel's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Continuous status icon - A cloud icon showing syncing, synced, or error.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-32 - Sync State |
| Law | LAW-05 - Postel's Law |
| Shared tags | data |

## Scenario 109: Multi-Step Form meets Selective Attention

<a id="scenario-109-multi-step-form-meets-selective-attention"></a>

**Context.** A user is in the multi-step form while trying to complete a task where Selective Attention applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Numbered progress indicator - Shows the current step, total steps, and upcoming stages.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-33 - Multi-Step Form |
| Law | LAW-16 - Selective Attention |
| Shared tags | forms |

## Scenario 110: Accessibility State meets Gestalt Past Experience

<a id="scenario-110-accessibility-state-meets-gestalt-past-experience"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Past Experience applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Designing for your own mental model. The team is not the user.

**Likely mechanism.** Perception is not a neutral recording. Schemas built from prior experience guide what is noticed, how it is categorized, and what it is predicted to do. A folder icon means a container to users who have used desktop computers; it may mean nothing to a first-time smartphone user.

**Diagnostic questions.**

- Whose experience are we designing for?
- Which symbols assume a schema our users may not have?
- Have we tested recognition with the actual audience?

**Recommended response.** Research the audience's prior experience. Designers are not representative users.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-02 - Time to recognize symbols.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-28 - Gestalt Past Experience |
| Shared tags | content |

## Scenario 111: Update Required meets Jakob's Law

<a id="scenario-111-update-required-meets-jakob-s-law"></a>

**Context.** A user is in the update required while trying to complete a task where Jakob's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Inventing navigation to look distinctive. Users hunt for familiar landmarks and leave when they cannot find them.

**Likely mechanism.** Users arrive with mental models assembled from every interface they have used. A mental model is an internal simulation of how a system behaves: what a cart icon holds, what a back button does, where settings live, and what happens after a payment is submitted. When a new product matches those simulations, users predict correctly without conscious effort.

**Diagnostic questions.**

- Which conventions are our users already importing from other products, and where are we forcing them to unlearn those habits?
- For each deliberate deviation, what measurable user benefit justifies the learning cost?
- Which of our screens would be instantly usable if we simply copied the category-standard structure?

**Recommended response.** Use platform conventions for routine, frequent, and high-stakes tasks. Conventions carry the accumulated learning of millions of users; deviating imposes a learning tax exactly where errors are most costly.

**State requirement.** Transparent upgrade reason - Explains why the update is required.

**Measurement.** M-10 - First-click success on the novel pattern; below 70% indicates a model mismatch.

| Reference | Entry |
| --- | --- |
| State | STATE-35 - Update Required |
| Law | LAW-01 - Jakob's Law |
| Shared tags | trust |

## Scenario 112: Update Required meets Hyrum's Law

<a id="scenario-112-update-required-meets-hyrum-s-law"></a>

**Context.** A user is in the update required while trying to complete a task where Hyrum's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Breaking changes without a deprecation window. Customers break without warning.

**Likely mechanism.** Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

**Diagnostic questions.**

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?

**Recommended response.** Treat observable behavior as contract. If users can see it, someone depends on it.

**State requirement.** Transparent upgrade reason - Explains why the update is required.

**Measurement.** M-18 - Incidents caused by undocumented behavior changes.

| Reference | Entry |
| --- | --- |
| State | STATE-35 - Update Required |
| Law | LAW-35 - Hyrum's Law |
| Shared tags | process |

## Scenario 113: OS Permission Primer meets Jakob's Law

<a id="scenario-113-os-permission-primer-meets-jakob-s-law"></a>

**Context.** A user is in the os permission primer while trying to complete a task where Jakob's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Inventing navigation to look distinctive. Users hunt for familiar landmarks and leave when they cannot find them.

**Likely mechanism.** Users arrive with mental models assembled from every interface they have used. A mental model is an internal simulation of how a system behaves: what a cart icon holds, what a back button does, where settings live, and what happens after a payment is submitted. When a new product matches those simulations, users predict correctly without conscious effort.

**Diagnostic questions.**

- Which conventions are our users already importing from other products, and where are we forcing them to unlearn those habits?
- For each deliberate deviation, what measurable user benefit justifies the learning cost?
- Which of our screens would be instantly usable if we simply copied the category-standard structure?

**Recommended response.** Use platform conventions for routine, frequent, and high-stakes tasks. Conventions carry the accumulated learning of millions of users; deviating imposes a learning tax exactly where errors are most costly.

**State requirement.** Value explanation - Explains the benefit before the system prompt.

**Measurement.** M-10 - First-click success on the novel pattern; below 70% indicates a model mismatch.

| Reference | Entry |
| --- | --- |
| State | STATE-37 - OS Permission Primer |
| Law | LAW-01 - Jakob's Law |
| Shared tags | trust |

## Scenario 114: OS Permission Primer meets Tesler's Law

<a id="scenario-114-os-permission-primer-meets-tesler-s-law"></a>

**Context.** A user is in the os permission primer while trying to complete a task where Tesler's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Value explanation - Explains the benefit before the system prompt.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-37 - OS Permission Primer |
| Law | LAW-09 - Tesler's Law |
| Shared tags | trust |

## Scenario 115: OS Permission Primer meets Zeigarnik Effect

<a id="scenario-115-os-permission-primer-meets-zeigarnik-effect"></a>

**Context.** A user is in the os permission primer while trying to complete a task where Zeigarnik Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Value explanation - Explains the benefit before the system prompt.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-37 - OS Permission Primer |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | onboarding |

## Scenario 116: Quota / Credit Exhausted meets Doherty Threshold

<a id="scenario-116-quota-credit-exhausted-meets-doherty-threshold"></a>

**Context.** A user is in the quota / credit exhausted while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Exact usage and limit - Shows what was consumed and what remains.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-38 - Quota / Credit Exhausted |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | ai |

## Scenario 117: Quota / Credit Exhausted meets Pareto Principle

<a id="scenario-117-quota-credit-exhausted-meets-pareto-principle"></a>

**Context.** A user is in the quota / credit exhausted while trying to complete a task where Pareto Principle applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Redesigning every screen equally. Effort is diluted across low-traffic areas.

**Likely mechanism.** Distributions in products are rarely uniform. A small number of screens, tasks, features, and defects account for most usage, conversion, support load, and risk. Concentrating effort on the vital few produces disproportionate returns.

**Diagnostic questions.**

- Which few items create most of the value or risk?
- Where is our effort spread evenly despite unequal impact?
- What does the data say about the top of the distribution?

**Recommended response.** Rank before investing. Effort should follow measured contribution, not intuition or seniority.

**State requirement.** Exact usage and limit - Shows what was consumed and what remains.

**Measurement.** M-01 - Task completion on the vital few flows.

| Reference | Entry |
| --- | --- |
| State | STATE-38 - Quota / Credit Exhausted |
| Law | LAW-14 - Pareto Principle |
| Shared tags | growth |

## Scenario 118: Deprecation & Sunset Notice meets Gestalt Past Experience

<a id="scenario-118-deprecation-sunset-notice-meets-gestalt-past-experience"></a>

**Context.** A user is in the deprecation & sunset notice while trying to complete a task where Gestalt Past Experience applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Designing for your own mental model. The team is not the user.

**Likely mechanism.** Perception is not a neutral recording. Schemas built from prior experience guide what is noticed, how it is categorized, and what it is predicted to do. A folder icon means a container to users who have used desktop computers; it may mean nothing to a first-time smartphone user.

**Diagnostic questions.**

- Whose experience are we designing for?
- Which symbols assume a schema our users may not have?
- Have we tested recognition with the actual audience?

**Recommended response.** Research the audience's prior experience. Designers are not representative users.

**State requirement.** Clear timeline - States when the change takes effect.

**Measurement.** M-02 - Time to recognize symbols.

| Reference | Entry |
| --- | --- |
| State | STATE-40 - Deprecation & Sunset Notice |
| Law | LAW-28 - Gestalt Past Experience |
| Shared tags | content |

## Scenario 119: Deprecation & Sunset Notice meets Chesterton's Fence

<a id="scenario-119-deprecation-sunset-notice-meets-chesterton-s-fence"></a>

**Context.** A user is in the deprecation & sunset notice while trying to complete a task where Chesterton's Fence applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Deleting validation because it blocks a demo. The validation may be protective.

**Likely mechanism.** Existing practices often encode hard-won knowledge that is not written down. A rule, workaround, or constraint that looks arbitrary may exist because of a failure that is no longer visible in the current code or process.

**Diagnostic questions.**

- Why does this fence exist?
- Who knows the history?
- Does the original condition still apply?

**Recommended response.** Investigate before removing. Understand the original problem.

**State requirement.** Clear timeline - States when the change takes effect.

**Measurement.** M-18 - Incidents after removing legacy controls.

| Reference | Entry |
| --- | --- |
| State | STATE-40 - Deprecation & Sunset Notice |
| Law | LAW-36 - Chesterton's Fence |
| Shared tags | process |

## Scenario 120: Deprecation & Sunset Notice meets Mere Exposure Effect

<a id="scenario-120-deprecation-sunset-notice-meets-mere-exposure-effect"></a>

**Context.** A user is in the deprecation & sunset notice while trying to complete a task where Mere Exposure Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Judging a redesign on first exposure. Users are biased toward the old design.

**Likely mechanism.** Familiarity reduces uncertainty. The brain processes familiar stimuli more fluently, and fluency is experienced as pleasant. This is why repeated exposure to a design, brand, or interface increases preference over time.

**Diagnostic questions.**

- Are we judging a redesign too early?
- How much of our preference is familiarity?
- Are we changing things for novelty alone?

**Recommended response.** Give redesigns an adjustment period before judging. Initial reactions are biased toward the familiar.

**State requirement.** Clear timeline - States when the change takes effect.

**Measurement.** M-09 - Satisfaction over repeated sessions.

| Reference | Entry |
| --- | --- |
| State | STATE-40 - Deprecation & Sunset Notice |
| Law | LAW-40 - Mere Exposure Effect |
| Shared tags | content, process, trust |

## Scenario 121: Streaming Partial Output meets Goal-Gradient Effect

<a id="scenario-121-streaming-partial-output-meets-goal-gradient-effect"></a>

**Context.** A user is in the streaming partial output while trying to complete a task where Goal-Gradient Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Streaming text - Tokens appear as they are generated.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-41 - Streaming Partial Output |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback |

## Scenario 122: Infinite Scroll End meets Miller's Law

<a id="scenario-122-infinite-scroll-end-meets-miller-s-law"></a>

**Context.** A user is in the infinite scroll end while trying to complete a task where Miller's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Long unstructured menus with more than nine peer items. Users scan repeatedly and miss items outside the first screen.

**Likely mechanism.** Working memory is a limited temporary workspace. Chunks are meaningful units: a single digit is a chunk for most adults, a ten-digit string is ten chunks, but a familiar phone number formatted as three groups may be three chunks.

**Diagnostic questions.**

- How many unrelated decisions is the user holding at once on this screen?
- What would make this one chunk instead of five?
- Which items are only there for internal completeness?

**Recommended response.** Group related items into meaningful categories. Groups become single chunks and reduce simultaneous load.

**State requirement.** End-of-list message - States that all content has been shown.

**Measurement.** M-01 - Task completion on structured versus unstructured variants.

| Reference | Entry |
| --- | --- |
| State | STATE-42 - Infinite Scroll End |
| Law | LAW-04 - Miller's Law |
| Shared tags | navigation |

## Scenario 123: Infinite Scroll End meets Doherty Threshold

<a id="scenario-123-infinite-scroll-end-meets-doherty-threshold"></a>

**Context.** A user is in the infinite scroll end while trying to complete a task where Doherty Threshold applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** End-of-list message - States that all content has been shown.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-42 - Infinite Scroll End |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | performance |

## Scenario 124: Idle Timeout Warning meets Postel's Law

<a id="scenario-124-idle-timeout-warning-meets-postel-s-law"></a>

**Context.** A user is in the idle timeout warning while trying to complete a task where Postel's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Time-remaining warning - States how long until the session ends.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-43 - Idle Timeout Warning |
| Law | LAW-05 - Postel's Law |
| Shared tags | forms |

## Scenario 125: Idle Timeout Warning meets Tesler's Law

<a id="scenario-125-idle-timeout-warning-meets-tesler-s-law"></a>

**Context.** A user is in the idle timeout warning while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Time-remaining warning - States how long until the session ends.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-43 - Idle Timeout Warning |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 126: Idle Timeout Warning meets Loss Aversion

<a id="scenario-126-idle-timeout-warning-meets-loss-aversion"></a>

**Context.** A user is in the idle timeout warning while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Time-remaining warning - States how long until the session ends.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-43 - Idle Timeout Warning |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety |

## Scenario 127: Storage Limit Reached meets Tesler's Law

<a id="scenario-127-storage-limit-reached-meets-tesler-s-law"></a>

**Context.** A user is in the storage limit reached while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Exact usage and limit - Shows consumed and available space.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-44 - Storage Limit Reached |
| Law | LAW-09 - Tesler's Law |
| Shared tags | trust |

## Scenario 128: Background Refresh (Pull-to-Refresh) meets Flow

<a id="scenario-128-background-refresh-pull-to-refresh-meets-flow"></a>

**Context.** A user is in the background refresh (pull-to-refresh) while trying to complete a task where Flow applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Modal prompts during focused work. They break the state and are often dismissed without reading.

**Likely mechanism.** Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

**Diagnostic questions.**

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?

**Recommended response.** Set a clear goal for the session. Ambiguity about what to do next breaks absorption.

**State requirement.** Pull gesture indicator - Shows the refresh threshold and progress.

**Measurement.** M-02 - Session duration and uninterrupted work blocks.

| Reference | Entry |
| --- | --- |
| State | STATE-45 - Background Refresh (Pull-to-Refresh) |
| Law | LAW-18 - Flow |
| Shared tags | performance |

## Scenario 129: Empty State meets Gestalt Similarity

<a id="scenario-129-empty-state-meets-gestalt-similarity"></a>

**Context.** A user is in the empty state while trying to complete a task where Gestalt Similarity applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Three different primary button styles. Users cannot tell which is the real action.

**Likely mechanism.** Similarity in color, shape, size, orientation, or typography signals membership in a group. The visual system uses shared features to parse a scene before reading individual items.

**Diagnostic questions.**

- Where do similar-looking elements behave differently?
- Where do different elements look interchangeable?
- Does every color have exactly one meaning?

**Recommended response.** Use a consistent component for the same kind of action. Users learn the component once and apply it everywhere.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-03 - Errors from misclassified controls.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-20 - Gestalt Similarity |
| Shared tags | content, navigation |

## Scenario 130: Empty State meets Gestalt Closure

<a id="scenario-130-empty-state-meets-gestalt-closure"></a>

**Context.** A user is in the empty state while trying to complete a task where Gestalt Closure applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Icons that rely on a missing critical detail. Users complete them incorrectly.

**Likely mechanism.** The visual system prefers complete, stable objects. When a contour is interrupted, the mind supplies the missing segment, a phenomenon called reification. This is why a few lines can read as a circle and why a partially hidden icon remains recognizable.

**Diagnostic questions.**

- Which icons depend on the user filling in a gap?
- Does the gap carry meaning?
- What do users actually see at 16 px?

**Recommended response.** Use simplified, recognizable shapes. Closure makes minimal icons work.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-02 - Time to recognize an icon's meaning.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-21 - Gestalt Closure |
| Shared tags | content, navigation |

## Scenario 131: Empty State meets Gestalt Continuity

<a id="scenario-131-empty-state-meets-gestalt-continuity"></a>

**Context.** A user is in the empty state while trying to complete a task where Gestalt Continuity applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Zigzag reading order in a multi-step flow. Users lose the sequence.

**Likely mechanism.** The visual system follows smooth paths. When lines intersect, perception tends to continue along the smoothest trajectory rather than turning sharply, which is why overlapping lines are tracked by their direction.

**Diagnostic questions.**

- What path does the eye follow here?
- Do our connectors imply the right sequence?
- Which decorative lines create false relationships?

**Recommended response.** Use connectors to indicate sequence. Lines communicate order without labels.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-10 - First-click accuracy following the intended path.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-22 - Gestalt Continuity |
| Shared tags | content, navigation |

## Scenario 132: Empty State meets Gestalt Common Region

<a id="scenario-132-empty-state-meets-gestalt-common-region"></a>

**Context.** A user is in the empty state while trying to complete a task where Gestalt Common Region applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Every element wrapped in a card. Visual noise and false grouping.

**Likely mechanism.** A boundary, background, or container creates a strong grouping cue. Common region typically overrides proximity: two items inside the same card read as related even if they are farther apart than two items in different cards.

**Diagnostic questions.**

- What does each container group, and is that grouping real?
- Which cards are decorative?
- Does our tint carry meaning?

**Recommended response.** Use containers deliberately. Borders and backgrounds create meaning.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-02 - Time to locate an item within a group.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-23 - Gestalt Common Region |
| Shared tags | content, navigation |

## Scenario 133: Empty State meets Gestalt Uniform Connectedness

<a id="scenario-133-empty-state-meets-gestalt-uniform-connectedness"></a>

**Context.** A user is in the empty state while trying to complete a task where Gestalt Uniform Connectedness applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Decorative connector lines. They assert relationships that do not exist.

**Likely mechanism.** A visible connector is a stronger grouping cue than proximity or similarity. A line between two nodes overrides distance and style, which is why diagrams, trees, and flowcharts are legible despite spatial separation.

**Diagnostic questions.**

- What relationship does each connector claim?
- Is that relationship real?
- Do our arrows point the right way?

**Recommended response.** Use connectors to show real relationships. Only connect what is actually related.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-02 - Time to understand a diagram.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-25 - Gestalt Uniform Connectedness |
| Shared tags | content, navigation |

## Scenario 134: Empty State meets Gestalt Symmetry

<a id="scenario-134-empty-state-meets-gestalt-symmetry"></a>

**Context.** A user is in the empty state while trying to complete a task where Gestalt Symmetry applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Slightly misaligned columns. Users perceive error.

**Likely mechanism.** Symmetry signals structure and completeness. The visual system detects balanced arrangements quickly and treats them as a single unit. This is why symmetric layouts feel orderly and why paired elements are read as related.

**Diagnostic questions.**

- Is our asymmetry intentional or accidental?
- Where does symmetry support comparison?
- Does visual weight balance?

**Recommended response.** Use symmetry for paired or comparative content. Balance signals equivalence.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-02 - Time to compare options.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-27 - Gestalt Symmetry |
| Shared tags | content, navigation |

## Scenario 135: Empty State meets Gestalt Past Experience

<a id="scenario-135-empty-state-meets-gestalt-past-experience"></a>

**Context.** A user is in the empty state while trying to complete a task where Gestalt Past Experience applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Designing for your own mental model. The team is not the user.

**Likely mechanism.** Perception is not a neutral recording. Schemas built from prior experience guide what is noticed, how it is categorized, and what it is predicted to do. A folder icon means a container to users who have used desktop computers; it may mean nothing to a first-time smartphone user.

**Diagnostic questions.**

- Whose experience are we designing for?
- Which symbols assume a schema our users may not have?
- Have we tested recognition with the actual audience?

**Recommended response.** Research the audience's prior experience. Designers are not representative users.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-02 - Time to recognize symbols.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-28 - Gestalt Past Experience |
| Shared tags | content, navigation |

## Scenario 136: Empty State meets Prägnanz (Occam's Razor for perception)

<a id="scenario-136-empty-state-meets-pr-gnanz-occam-s-razor-for-perception"></a>

**Context.** A user is in the empty state while trying to complete a task where Prägnanz (Occam's Razor for perception) applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Overlapping chart series without separation. Users see a blob.

**Likely mechanism.** The visual system minimizes complexity. When a shape is ambiguous, the interpretation requiring the fewest assumptions wins. This is why overlapping circles are seen as a Venn diagram rather than two unrelated arcs.

**Diagnostic questions.**

- What is the simplest interpretation of this screen?
- Is that the interpretation we intended?
- Where does decoration create ambiguity?

**Recommended response.** Reduce ambiguity in diagrams. Users will pick the simplest interpretation, which may be wrong.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-02 - Time to interpret a visual.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-29 - Prägnanz (Occam's Razor for perception) |
| Shared tags | content, navigation |

## Scenario 137: Loading State meets Zeigarnik Effect

<a id="scenario-137-loading-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the loading state while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Skeleton placeholders - Mirror the shape of incoming cards and text.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-02 - Loading State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 138: Saving State meets Goal-Gradient Effect

<a id="scenario-138-saving-state-meets-goal-gradient-effect"></a>

**Context.** A user is in the saving state while trying to complete a task where Goal-Gradient Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** In-button spinner - Replaces the button label with a saving indicator.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-03 - Saving State |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback, forms |

## Scenario 139: Progress State meets Zeigarnik Effect

<a id="scenario-139-progress-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the progress state while trying to complete a task where Zeigarnik Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Exact progress bar - Displays a real percentage and transferred bytes.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-04 - Progress State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 140: Success State meets Aesthetic-Usability Effect

<a id="scenario-140-success-state-meets-aesthetic-usability-effect"></a>

**Context.** A user is in the success state while trying to complete a task where Aesthetic-Usability Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Prioritizing a hero animation over form usability. Users admire the entry and fail at the task.

**Likely mechanism.** Aesthetic quality acts as a halo. Attractive interfaces signal care, competence, and modernity, and users transfer that judgment to unrelated attributes such as ease of use, accuracy, and trustworthiness.

**Diagnostic questions.**

- Does our visual polish match our actual task performance?
- Which state is the least polished, and what does it signal?
- Are we using beauty to hide a flaw?

**Recommended response.** Invest in visual quality as a trust signal. Polish raises patience and reduces the chance that users abandon before discovering value.

**State requirement.** Positive visual badge - A clear confirmation that the action succeeded.

**Measurement.** M-09 - SUS alongside completion; a high SUS with low completion signals masking.

| Reference | Entry |
| --- | --- |
| State | STATE-07 - Success State |
| Law | LAW-07 - Aesthetic-Usability Effect |
| Shared tags | content, trust |

## Scenario 141: Success State meets Social Proof

<a id="scenario-141-success-state-meets-social-proof"></a>

**Context.** A user is in the success state while trying to complete a task where Social Proof applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Fake testimonials or stock-photo customers. Deceptive and damaging when discovered.

**Likely mechanism.** Uncertainty makes other people's behavior informative. If many users choose a restaurant, the crowd provides evidence about quality. If experts endorse a product, their expertise provides a shortcut for judgment.

**Diagnostic questions.**

- Is our social proof real and verifiable?
- Does it match the audience?
- Where in the funnel does it appear?

**Recommended response.** Use real, verifiable social proof. Fabricated proof is deception and often illegal.

**State requirement.** Positive visual badge - A clear confirmation that the action succeeded.

**Measurement.** M-04 - Conversion with and without proof.

| Reference | Entry |
| --- | --- |
| State | STATE-07 - Success State |
| Law | LAW-33 - Social Proof |
| Shared tags | content, trust |

## Scenario 142: Success State meets Mere Exposure Effect

<a id="scenario-142-success-state-meets-mere-exposure-effect"></a>

**Context.** A user is in the success state while trying to complete a task where Mere Exposure Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Judging a redesign on first exposure. Users are biased toward the old design.

**Likely mechanism.** Familiarity reduces uncertainty. The brain processes familiar stimuli more fluently, and fluency is experienced as pleasant. This is why repeated exposure to a design, brand, or interface increases preference over time.

**Diagnostic questions.**

- Are we judging a redesign too early?
- How much of our preference is familiarity?
- Are we changing things for novelty alone?

**Recommended response.** Give redesigns an adjustment period before judging. Initial reactions are biased toward the familiar.

**State requirement.** Positive visual badge - A clear confirmation that the action succeeded.

**Measurement.** M-09 - Satisfaction over repeated sessions.

| Reference | Entry |
| --- | --- |
| State | STATE-07 - Success State |
| Law | LAW-40 - Mere Exposure Effect |
| Shared tags | content, trust |

## Scenario 143: No Results State meets Postel's Law

<a id="scenario-143-no-results-state-meets-postel-s-law"></a>

**Context.** A user is in the no results state while trying to complete a task where Postel's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** The exact search query - Displays the words and filters applied.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-08 - No Results State |
| Law | LAW-05 - Postel's Law |
| Shared tags |  |

## Scenario 144: No Results State meets Peak-End Rule

<a id="scenario-144-no-results-state-meets-peak-end-rule"></a>

**Context.** A user is in the no results state while trying to complete a task where Peak-End Rule applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** The exact search query - Displays the words and filters applied.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-08 - No Results State |
| Law | LAW-06 - Peak-End Rule |
| Shared tags |  |

## Scenario 145: Validation State meets Tesler's Law

<a id="scenario-145-validation-state-meets-tesler-s-law"></a>

**Context.** A user is in the validation state while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** High-contrast error border - Clearly outlines the specific field.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-09 - Validation State |
| Law | LAW-09 - Tesler's Law |
| Shared tags |  |

## Scenario 146: Validation State meets Zeigarnik Effect

<a id="scenario-146-validation-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the validation state while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** High-contrast error border - Clearly outlines the specific field.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-09 - Validation State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | forms, recovery |

## Scenario 147: Validation State meets Loss Aversion

<a id="scenario-147-validation-state-meets-loss-aversion"></a>

**Context.** A user is in the validation state while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** High-contrast error border - Clearly outlines the specific field.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-09 - Validation State |
| Law | LAW-32 - Loss Aversion |
| Shared tags |  |

## Scenario 148: Warning State meets Selective Attention

<a id="scenario-148-warning-state-meets-selective-attention"></a>

**Context.** A user is in the warning state while trying to complete a task where Selective Attention applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Prominent warning symbol - An amber or red badge highlighting permanent danger.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-10 - Warning State |
| Law | LAW-16 - Selective Attention |
| Shared tags | error, safety |

## Scenario 149: Offline State meets Postel's Law

<a id="scenario-149-offline-state-meets-postel-s-law"></a>

**Context.** A user is in the offline state while trying to complete a task where Postel's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Persistent offline banner - A subtle top bar indicating offline mode.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-11 - Offline State |
| Law | LAW-05 - Postel's Law |
| Shared tags |  |

## Scenario 150: Offline State meets Doherty Threshold

<a id="scenario-150-offline-state-meets-doherty-threshold"></a>

**Context.** A user is in the offline state while trying to complete a task where Doherty Threshold applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Persistent offline banner - A subtle top bar indicating offline mode.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-11 - Offline State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags |  |

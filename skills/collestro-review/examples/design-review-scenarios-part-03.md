# Volume 11 - Design Review Scenarios (Part 3 of 3)

## Scenario 151: Reconnecting State meets Postel's Law

<a id="scenario-151-reconnecting-state-meets-postel-s-law"></a>

**Context.** A user is in the reconnecting state while trying to complete a task where Postel's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Gentle status banner - A top notification showing an active reconnect attempt.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-12 - Reconnecting State |
| Law | LAW-05 - Postel's Law |
| Shared tags |  |

## Scenario 152: Reconnecting State meets Zeigarnik Effect

<a id="scenario-152-reconnecting-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the reconnecting state while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Gentle status banner - A top notification showing an active reconnect attempt.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-12 - Reconnecting State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 153: Session Expired meets Selective Attention

<a id="scenario-153-session-expired-meets-selective-attention"></a>

**Context.** A user is in the session expired while trying to complete a task where Selective Attention applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Plain security reason - Explains that the session timed out to protect the account.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-13 - Session Expired |
| Law | LAW-16 - Selective Attention |
| Shared tags | forms, safety |

## Scenario 154: Unsaved Changes meets Selective Attention

<a id="scenario-154-unsaved-changes-meets-selective-attention"></a>

**Context.** A user is in the unsaved changes while trying to complete a task where Selective Attention applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Explicit loss warning - States that edits will be discarded if closed.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-14 - Unsaved Changes |
| Law | LAW-16 - Selective Attention |
| Shared tags | forms, safety |

## Scenario 155: Partial Success meets Tesler's Law

<a id="scenario-155-partial-success-meets-tesler-s-law"></a>

**Context.** A user is in the partial success while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Clear tally - Displays exact counts of succeeded and failed items.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-15 - Partial Success |
| Law | LAW-09 - Tesler's Law |
| Shared tags |  |

## Scenario 156: Partial Success meets Loss Aversion

<a id="scenario-156-partial-success-meets-loss-aversion"></a>

**Context.** A user is in the partial success while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Clear tally - Displays exact counts of succeeded and failed items.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-15 - Partial Success |
| Law | LAW-32 - Loss Aversion |
| Shared tags |  |

## Scenario 157: Disabled State meets Tesler's Law

<a id="scenario-157-disabled-state-meets-tesler-s-law"></a>

**Context.** A user is in the disabled state while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Reduced visual weight - Faded color and a not-allowed cursor.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-16 - Disabled State |
| Law | LAW-09 - Tesler's Law |
| Shared tags |  |

## Scenario 158: Disabled State meets Goal-Gradient Effect

<a id="scenario-158-disabled-state-meets-goal-gradient-effect"></a>

**Context.** A user is in the disabled state while trying to complete a task where Goal-Gradient Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Reduced visual weight - Faded color and a not-allowed cursor.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-16 - Disabled State |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback, forms |

## Scenario 159: Disabled State meets Loss Aversion

<a id="scenario-159-disabled-state-meets-loss-aversion"></a>

**Context.** A user is in the disabled state while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Reduced visual weight - Faded color and a not-allowed cursor.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-16 - Disabled State |
| Law | LAW-32 - Loss Aversion |
| Shared tags |  |

## Scenario 160: Timeout State meets Postel's Law

<a id="scenario-160-timeout-state-meets-postel-s-law"></a>

**Context.** A user is in the timeout state while trying to complete a task where Postel's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Explicit timeout notice - Explains that the server exceeded the response deadline.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-18 - Timeout State |
| Law | LAW-05 - Postel's Law |
| Shared tags |  |

## Scenario 161: Upload / Download State meets Zeigarnik Effect

<a id="scenario-161-upload-download-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the upload / download state while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Per-file progress - Individual progress bars and transfer speeds.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-20 - Upload / Download State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 162: Upload / Download State meets Hyrum's Law

<a id="scenario-162-upload-download-state-meets-hyrum-s-law"></a>

**Context.** A user is in the upload / download state while trying to complete a task where Hyrum's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Breaking changes without a deprecation window. Customers break without warning.

**Likely mechanism.** Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

**Diagnostic questions.**

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?

**Recommended response.** Treat observable behavior as contract. If users can see it, someone depends on it.

**State requirement.** Per-file progress - Individual progress bars and transfer speeds.

**Measurement.** M-18 - Incidents caused by undocumented behavior changes.

| Reference | Entry |
| --- | --- |
| State | STATE-20 - Upload / Download State |
| Law | LAW-35 - Hyrum's Law |
| Shared tags | data, performance |

## Scenario 163: Upload / Download State meets Conway's Law

<a id="scenario-163-upload-download-state-meets-conway-s-law"></a>

**Context.** A user is in the upload / download state while trying to complete a task where Conway's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Component teams with no end-to-end ownership. Every feature requires handoffs.

**Likely mechanism.** The paths of communication within an organization become the interfaces of the system. If four teams work on a compiler, the compiler will have four main components. Boundaries between teams become boundaries between modules.

**Diagnostic questions.**

- How does our org chart show up in our architecture?
- Where are handoffs slowing delivery?
- Which capabilities have no clear owner?

**Recommended response.** Design teams around the architecture you want. Team boundaries become system boundaries.

**State requirement.** Per-file progress - Individual progress bars and transfer speeds.

**Measurement.** M-01 - Lead time for cross-cutting changes.

| Reference | Entry |
| --- | --- |
| State | STATE-20 - Upload / Download State |
| Law | LAW-37 - Conway's Law |
| Shared tags | data, performance |

## Scenario 164: Background Processing meets Zeigarnik Effect

<a id="scenario-164-background-processing-meets-zeigarnik-effect"></a>

**Context.** A user is in the background processing while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Reassurance to leave - Tells users they can safely close or navigate away.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-21 - Background Processing |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 165: Background Processing meets Hyrum's Law

<a id="scenario-165-background-processing-meets-hyrum-s-law"></a>

**Context.** A user is in the background processing while trying to complete a task where Hyrum's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Breaking changes without a deprecation window. Customers break without warning.

**Likely mechanism.** Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

**Diagnostic questions.**

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?

**Recommended response.** Treat observable behavior as contract. If users can see it, someone depends on it.

**State requirement.** Reassurance to leave - Tells users they can safely close or navigate away.

**Measurement.** M-18 - Incidents caused by undocumented behavior changes.

| Reference | Entry |
| --- | --- |
| State | STATE-21 - Background Processing |
| Law | LAW-35 - Hyrum's Law |
| Shared tags | ai, performance |

## Scenario 166: Cancelled State meets Gestalt Past Experience

<a id="scenario-166-cancelled-state-meets-gestalt-past-experience"></a>

**Context.** A user is in the cancelled state while trying to complete a task where Gestalt Past Experience applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Designing for your own mental model. The team is not the user.

**Likely mechanism.** Perception is not a neutral recording. Schemas built from prior experience guide what is noticed, how it is categorized, and what it is predicted to do. A folder icon means a container to users who have used desktop computers; it may mean nothing to a first-time smartphone user.

**Diagnostic questions.**

- Whose experience are we designing for?
- Which symbols assume a schema our users may not have?
- Have we tested recognition with the actual audience?

**Recommended response.** Research the audience's prior experience. Designers are not representative users.

**State requirement.** Explicit cancellation notice - Confirms the cancellation completed cleanly.

**Measurement.** M-02 - Time to recognize symbols.

| Reference | Entry |
| --- | --- |
| State | STATE-22 - Cancelled State |
| Law | LAW-28 - Gestalt Past Experience |
| Shared tags |  |

## Scenario 167: Cancelled State meets Hyrum's Law

<a id="scenario-167-cancelled-state-meets-hyrum-s-law"></a>

**Context.** A user is in the cancelled state while trying to complete a task where Hyrum's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Breaking changes without a deprecation window. Customers break without warning.

**Likely mechanism.** Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

**Diagnostic questions.**

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?

**Recommended response.** Treat observable behavior as contract. If users can see it, someone depends on it.

**State requirement.** Explicit cancellation notice - Confirms the cancellation completed cleanly.

**Measurement.** M-18 - Incidents caused by undocumented behavior changes.

| Reference | Entry |
| --- | --- |
| State | STATE-22 - Cancelled State |
| Law | LAW-35 - Hyrum's Law |
| Shared tags |  |

## Scenario 168: Maintenance State meets Aesthetic-Usability Effect

<a id="scenario-168-maintenance-state-meets-aesthetic-usability-effect"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Aesthetic-Usability Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Prioritizing a hero animation over form usability. Users admire the entry and fail at the task.

**Likely mechanism.** Aesthetic quality acts as a halo. Attractive interfaces signal care, competence, and modernity, and users transfer that judgment to unrelated attributes such as ease of use, accuracy, and trustworthiness.

**Diagnostic questions.**

- Does our visual polish match our actual task performance?
- Which state is the least polished, and what does it signal?
- Are we using beauty to hide a flaw?

**Recommended response.** Invest in visual quality as a trust signal. Polish raises patience and reduces the chance that users abandon before discovering value.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-09 - SUS alongside completion; a high SUS with low completion signals masking.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-07 - Aesthetic-Usability Effect |
| Shared tags | performance, trust |

## Scenario 169: Maintenance State meets Parkinson's Law

<a id="scenario-169-maintenance-state-meets-parkinson-s-law"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Parkinson's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Open-ended projects with no milestone. Work expands and morale declines.

**Likely mechanism.** Without a binding constraint, tasks absorb available time through elaboration, polish, meetings, and scope growth. Deadlines compress effort by forcing prioritization and reducing the value of marginal improvements.

**Diagnostic questions.**

- What is the real stopping rule for this work?
- What would we cut if the deadline moved up a week?
- Is this deadline honest or theatrical?

**Recommended response.** Set honest timeboxes with a clear definition of done. Constraints improve prioritization when the goal is specific.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-01 - Cycle time from idea to validated release.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-13 - Parkinson's Law |
| Shared tags | performance, process |

## Scenario 170: Maintenance State meets Pareto Principle

<a id="scenario-170-maintenance-state-meets-pareto-principle"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Pareto Principle applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Redesigning every screen equally. Effort is diluted across low-traffic areas.

**Likely mechanism.** Distributions in products are rarely uniform. A small number of screens, tasks, features, and defects account for most usage, conversion, support load, and risk. Concentrating effort on the vital few produces disproportionate returns.

**Diagnostic questions.**

- Which few items create most of the value or risk?
- Where is our effort spread evenly despite unequal impact?
- What does the data say about the top of the distribution?

**Recommended response.** Rank before investing. Effort should follow measured contribution, not intuition or seniority.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-01 - Task completion on the vital few flows.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-14 - Pareto Principle |
| Shared tags | performance, process |

## Scenario 171: Maintenance State meets Flow

<a id="scenario-171-maintenance-state-meets-flow"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Flow applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Modal prompts during focused work. They break the state and are often dismissed without reading.

**Likely mechanism.** Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

**Diagnostic questions.**

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?

**Recommended response.** Set a clear goal for the session. Ambiguity about what to do next breaks absorption.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-02 - Session duration and uninterrupted work blocks.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-18 - Flow |
| Shared tags | performance, process |

## Scenario 172: Maintenance State meets Gestalt Past Experience

<a id="scenario-172-maintenance-state-meets-gestalt-past-experience"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Gestalt Past Experience applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Designing for your own mental model. The team is not the user.

**Likely mechanism.** Perception is not a neutral recording. Schemas built from prior experience guide what is noticed, how it is categorized, and what it is predicted to do. A folder icon means a container to users who have used desktop computers; it may mean nothing to a first-time smartphone user.

**Diagnostic questions.**

- Whose experience are we designing for?
- Which symbols assume a schema our users may not have?
- Have we tested recognition with the actual audience?

**Recommended response.** Research the audience's prior experience. Designers are not representative users.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-02 - Time to recognize symbols.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-28 - Gestalt Past Experience |
| Shared tags |  |

## Scenario 173: Maintenance State meets Goodhart's Law

<a id="scenario-173-maintenance-state-meets-goodhart-s-law"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Goodhart's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Optimizing time on site. It rewards confusion and addiction.

**Likely mechanism.** Optimizing a proxy changes behavior in ways that improve the proxy without improving the underlying outcome. Teams focus on the metric they are measured on, and the gap between metric and meaning widens.

**Diagnostic questions.**

- What behavior does this metric actually reward?
- How could we improve the number without improving the product?
- What guardrail should accompany it?

**Recommended response.** Pair every target metric with a quality guardrail. Speed paired with satisfaction; volume paired with outcome.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-04 - Qualified conversion paired with retention.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-34 - Goodhart's Law |
| Shared tags | performance, process |

## Scenario 174: Maintenance State meets Conway's Law

<a id="scenario-174-maintenance-state-meets-conway-s-law"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Conway's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Component teams with no end-to-end ownership. Every feature requires handoffs.

**Likely mechanism.** The paths of communication within an organization become the interfaces of the system. If four teams work on a compiler, the compiler will have four main components. Boundaries between teams become boundaries between modules.

**Diagnostic questions.**

- How does our org chart show up in our architecture?
- Where are handoffs slowing delivery?
- Which capabilities have no clear owner?

**Recommended response.** Design teams around the architecture you want. Team boundaries become system boundaries.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-01 - Lead time for cross-cutting changes.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-37 - Conway's Law |
| Shared tags | performance, process |

## Scenario 175: Maintenance State meets Brooks's Law

<a id="scenario-175-maintenance-state-meets-brooks-s-law"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Brooks's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Doubling the team in the final sprint. Coordination cost exceeds capacity gain.

**Likely mechanism.** New people require training from existing team members, which reduces productive capacity in the short term. Communication paths grow quadratically with team size, increasing coordination overhead. Some tasks cannot be parallelized, so additional people cannot compress them.

**Diagnostic questions.**

- What is the critical path?
- Is the remaining work separable?
- What scope can we cut instead of adding people?

**Recommended response.** Do not add people to a late project without reducing scope. Capacity does not buy time in the short term.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-01 - Delivery against the committed scope.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-38 - Brooks's Law |
| Shared tags | performance, process |

## Scenario 176: Maintenance State meets Hofstadter's Law

<a id="scenario-176-maintenance-state-meets-hofstadter-s-law"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Hofstadter's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Single-point estimates presented as commitments. They create false certainty.

**Likely mechanism.** Estimates are built from imagined ideal sequences. Real work includes integration, review, debugging, communication, and unexpected dependencies. People also anchor on the most similar past project and underestimate its differences.

**Diagnostic questions.**

- What does history say about similar work?
- Are integration and review in the estimate?
- Did we give a range or a false point?

**Recommended response.** Decompose work into small, estimable units. Large vague items hide unknowns.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-01 - Estimate accuracy across releases.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-39 - Hofstadter's Law |
| Shared tags | performance, process |

## Scenario 177: Maintenance State meets Mere Exposure Effect

<a id="scenario-177-maintenance-state-meets-mere-exposure-effect"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Mere Exposure Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Judging a redesign on first exposure. Users are biased toward the old design.

**Likely mechanism.** Familiarity reduces uncertainty. The brain processes familiar stimuli more fluently, and fluency is experienced as pleasant. This is why repeated exposure to a design, brand, or interface increases preference over time.

**Diagnostic questions.**

- Are we judging a redesign too early?
- How much of our preference is familiarity?
- Are we changing things for novelty alone?

**Recommended response.** Give redesigns an adjustment period before judging. Initial reactions are biased toward the familiar.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-09 - Satisfaction over repeated sessions.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-40 - Mere Exposure Effect |
| Shared tags | process, trust |

## Scenario 178: First-Time User meets Jakob's Law

<a id="scenario-178-first-time-user-meets-jakob-s-law"></a>

**Context.** A user is in the first-time user while trying to complete a task where Jakob's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Inventing navigation to look distinctive. Users hunt for familiar landmarks and leave when they cannot find them.

**Likely mechanism.** Users arrive with mental models assembled from every interface they have used. A mental model is an internal simulation of how a system behaves: what a cart icon holds, what a back button does, where settings live, and what happens after a payment is submitted. When a new product matches those simulations, users predict correctly without conscious effort.

**Diagnostic questions.**

- Which conventions are our users already importing from other products, and where are we forcing them to unlearn those habits?
- For each deliberate deviation, what measurable user benefit justifies the learning cost?
- Which of our screens would be instantly usable if we simply copied the category-standard structure?

**Recommended response.** Use platform conventions for routine, frequent, and high-stakes tasks. Conventions carry the accumulated learning of millions of users; deviating imposes a learning tax exactly where errors are most costly.

**State requirement.** Warm personalized greeting - Welcomes the user by name with an encouraging tone.

**Measurement.** M-10 - First-click success on the novel pattern; below 70% indicates a model mismatch.

| Reference | Entry |
| --- | --- |
| State | STATE-24 - First-Time User |
| Law | LAW-01 - Jakob's Law |
| Shared tags |  |

## Scenario 179: First-Time User meets Zeigarnik Effect

<a id="scenario-179-first-time-user-meets-zeigarnik-effect"></a>

**Context.** A user is in the first-time user while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Warm personalized greeting - Welcomes the user by name with an encouraging tone.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-24 - First-Time User |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | motivation, onboarding |

## Scenario 180: First-Time User meets Social Proof

<a id="scenario-180-first-time-user-meets-social-proof"></a>

**Context.** A user is in the first-time user while trying to complete a task where Social Proof applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Fake testimonials or stock-photo customers. Deceptive and damaging when discovered.

**Likely mechanism.** Uncertainty makes other people's behavior informative. If many users choose a restaurant, the crowd provides evidence about quality. If experts endorse a product, their expertise provides a shortcut for judgment.

**Diagnostic questions.**

- Is our social proof real and verifiable?
- Does it match the audience?
- Where in the funnel does it appear?

**Recommended response.** Use real, verifiable social proof. Fabricated proof is deception and often illegal.

**State requirement.** Warm personalized greeting - Welcomes the user by name with an encouraging tone.

**Measurement.** M-04 - Conversion with and without proof.

| Reference | Entry |
| --- | --- |
| State | STATE-24 - First-Time User |
| Law | LAW-33 - Social Proof |
| Shared tags | content, growth |

## Scenario 181: Completion State meets Zeigarnik Effect

<a id="scenario-181-completion-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the completion state while trying to complete a task where Zeigarnik Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Celebratory visual - A completion badge or subtle celebration graphic.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-25 - Completion State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | motivation, onboarding |

## Scenario 182: Hover / Focus / Pressed meets Gestalt Figure/Ground

<a id="scenario-182-hover-focus-pressed-meets-gestalt-figure-ground"></a>

**Context.** A user is in the hover / focus / pressed while trying to complete a task where Gestalt Figure/Ground applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Low-contrast text on a busy background. The figure disappears.

**Likely mechanism.** Perception organizes scenes into a figure that occupies attention and a ground that recedes. Contrast, sharpness, size, and position determine which element becomes the figure.

**Diagnostic questions.**

- What is the figure on this screen?
- Does the background recede or compete?
- Is focus visible in every theme?

**Recommended response.** Establish one clear focal point per context. Competing figures create instability.

**State requirement.** Distinct hover state - Slight elevation and color darkening on hover.

**Measurement.** M-02 - Time to locate the primary element.

| Reference | Entry |
| --- | --- |
| State | STATE-26 - Hover / Focus / Pressed |
| Law | LAW-24 - Gestalt Figure/Ground |
| Shared tags | accessibility, desktop |

## Scenario 183: Too Many Requests meets Postel's Law

<a id="scenario-183-too-many-requests-meets-postel-s-law"></a>

**Context.** A user is in the too many requests while trying to complete a task where Postel's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Transparent reason - Explains that rate limiting is a security measure.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-29 - Too Many Requests |
| Law | LAW-05 - Postel's Law |
| Shared tags |  |

## Scenario 184: Waiting in Queue meets Aesthetic-Usability Effect

<a id="scenario-184-waiting-in-queue-meets-aesthetic-usability-effect"></a>

**Context.** A user is in the waiting in queue while trying to complete a task where Aesthetic-Usability Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Prioritizing a hero animation over form usability. Users admire the entry and fail at the task.

**Likely mechanism.** Aesthetic quality acts as a halo. Attractive interfaces signal care, competence, and modernity, and users transfer that judgment to unrelated attributes such as ease of use, accuracy, and trustworthiness.

**Diagnostic questions.**

- Does our visual polish match our actual task performance?
- Which state is the least polished, and what does it signal?
- Are we using beauty to hide a flaw?

**Recommended response.** Invest in visual quality as a trust signal. Polish raises patience and reduces the chance that users abandon before discovering value.

**State requirement.** Real queue position - Displays the current spot in line.

**Measurement.** M-09 - SUS alongside completion; a high SUS with low completion signals masking.

| Reference | Entry |
| --- | --- |
| State | STATE-30 - Waiting in Queue |
| Law | LAW-07 - Aesthetic-Usability Effect |
| Shared tags | performance, trust |

## Scenario 185: Waiting in Queue meets Tesler's Law

<a id="scenario-185-waiting-in-queue-meets-tesler-s-law"></a>

**Context.** A user is in the waiting in queue while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Real queue position - Displays the current spot in line.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-30 - Waiting in Queue |
| Law | LAW-09 - Tesler's Law |
| Shared tags | ai, trust |

## Scenario 186: Waiting in Queue meets Goal-Gradient Effect

<a id="scenario-186-waiting-in-queue-meets-goal-gradient-effect"></a>

**Context.** A user is in the waiting in queue while trying to complete a task where Goal-Gradient Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Real queue position - Displays the current spot in line.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-30 - Waiting in Queue |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags |  |

## Scenario 187: Waiting in Queue meets Zeigarnik Effect

<a id="scenario-187-waiting-in-queue-meets-zeigarnik-effect"></a>

**Context.** A user is in the waiting in queue while trying to complete a task where Zeigarnik Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Real queue position - Displays the current spot in line.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-30 - Waiting in Queue |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 188: Waiting in Queue meets Hyrum's Law

<a id="scenario-188-waiting-in-queue-meets-hyrum-s-law"></a>

**Context.** A user is in the waiting in queue while trying to complete a task where Hyrum's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Breaking changes without a deprecation window. Customers break without warning.

**Likely mechanism.** Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

**Diagnostic questions.**

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?

**Recommended response.** Treat observable behavior as contract. If users can see it, someone depends on it.

**State requirement.** Real queue position - Displays the current spot in line.

**Measurement.** M-18 - Incidents caused by undocumented behavior changes.

| Reference | Entry |
| --- | --- |
| State | STATE-30 - Waiting in Queue |
| Law | LAW-35 - Hyrum's Law |
| Shared tags | ai, performance |

## Scenario 189: Old Data State meets Doherty Threshold

<a id="scenario-189-old-data-state-meets-doherty-threshold"></a>

**Context.** A user is in the old data state while trying to complete a task where Doherty Threshold applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Plain cache timestamp - States exactly when data was last retrieved.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-31 - Old Data State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags |  |

## Scenario 190: Old Data State meets Zeigarnik Effect

<a id="scenario-190-old-data-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the old data state while trying to complete a task where Zeigarnik Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Plain cache timestamp - States exactly when data was last retrieved.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-31 - Old Data State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 191: Sync State meets Doherty Threshold

<a id="scenario-191-sync-state-meets-doherty-threshold"></a>

**Context.** A user is in the sync state while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Continuous status icon - A cloud icon showing syncing, synced, or error.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-32 - Sync State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags |  |

## Scenario 192: Sync State meets Zeigarnik Effect

<a id="scenario-192-sync-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the sync state while trying to complete a task where Zeigarnik Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Continuous status icon - A cloud icon showing syncing, synced, or error.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-32 - Sync State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags |  |

## Scenario 193: Multi-Step Form meets Tesler's Law

<a id="scenario-193-multi-step-form-meets-tesler-s-law"></a>

**Context.** A user is in the multi-step form while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Numbered progress indicator - Shows the current step, total steps, and upcoming stages.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-33 - Multi-Step Form |
| Law | LAW-09 - Tesler's Law |
| Shared tags |  |

## Scenario 194: Multi-Step Form meets Doherty Threshold

<a id="scenario-194-multi-step-form-meets-doherty-threshold"></a>

**Context.** A user is in the multi-step form while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Numbered progress indicator - Shows the current step, total steps, and upcoming stages.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-33 - Multi-Step Form |
| Law | LAW-10 - Doherty Threshold |
| Shared tags |  |

## Scenario 195: Accessibility State meets Gestalt Similarity

<a id="scenario-195-accessibility-state-meets-gestalt-similarity"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Similarity applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Three different primary button styles. Users cannot tell which is the real action.

**Likely mechanism.** Similarity in color, shape, size, orientation, or typography signals membership in a group. The visual system uses shared features to parse a scene before reading individual items.

**Diagnostic questions.**

- Where do similar-looking elements behave differently?
- Where do different elements look interchangeable?
- Does every color have exactly one meaning?

**Recommended response.** Use a consistent component for the same kind of action. Users learn the component once and apply it everywhere.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-03 - Errors from misclassified controls.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-20 - Gestalt Similarity |
| Shared tags | content, desktop |

## Scenario 196: Accessibility State meets Gestalt Closure

<a id="scenario-196-accessibility-state-meets-gestalt-closure"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Closure applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Icons that rely on a missing critical detail. Users complete them incorrectly.

**Likely mechanism.** The visual system prefers complete, stable objects. When a contour is interrupted, the mind supplies the missing segment, a phenomenon called reification. This is why a few lines can read as a circle and why a partially hidden icon remains recognizable.

**Diagnostic questions.**

- Which icons depend on the user filling in a gap?
- Does the gap carry meaning?
- What do users actually see at 16 px?

**Recommended response.** Use simplified, recognizable shapes. Closure makes minimal icons work.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-02 - Time to recognize an icon's meaning.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-21 - Gestalt Closure |
| Shared tags | content, mobile |

## Scenario 197: Accessibility State meets Gestalt Continuity

<a id="scenario-197-accessibility-state-meets-gestalt-continuity"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Continuity applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Zigzag reading order in a multi-step flow. Users lose the sequence.

**Likely mechanism.** The visual system follows smooth paths. When lines intersect, perception tends to continue along the smoothest trajectory rather than turning sharply, which is why overlapping lines are tracked by their direction.

**Diagnostic questions.**

- What path does the eye follow here?
- Do our connectors imply the right sequence?
- Which decorative lines create false relationships?

**Recommended response.** Use connectors to indicate sequence. Lines communicate order without labels.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-10 - First-click accuracy following the intended path.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-22 - Gestalt Continuity |
| Shared tags | content, desktop |

## Scenario 198: Accessibility State meets Gestalt Common Region

<a id="scenario-198-accessibility-state-meets-gestalt-common-region"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Common Region applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Every element wrapped in a card. Visual noise and false grouping.

**Likely mechanism.** A boundary, background, or container creates a strong grouping cue. Common region typically overrides proximity: two items inside the same card read as related even if they are farther apart than two items in different cards.

**Diagnostic questions.**

- What does each container group, and is that grouping real?
- Which cards are decorative?
- Does our tint carry meaning?

**Recommended response.** Use containers deliberately. Borders and backgrounds create meaning.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-02 - Time to locate an item within a group.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-23 - Gestalt Common Region |
| Shared tags | content, desktop |

## Scenario 199: Accessibility State meets Gestalt Common Fate

<a id="scenario-199-accessibility-state-meets-gestalt-common-fate"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Common Fate applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Independent animations for a single conceptual object. The object feels fragmented.

**Likely mechanism.** Motion is a powerful grouping cue. Elements that share direction and timing are perceived as a single group or system, even when they are visually dissimilar and spatially separated.

**Diagnostic questions.**

- What does this animation group or explain?
- Are related elements moving together?
- Does motion reinforce cause and effect?

**Recommended response.** Animate related elements together. Shared motion creates a perceived group.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-02 - Time to understand a transition.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-26 - Gestalt Common Fate |
| Shared tags | accessibility, mobile |

## Scenario 200: Accessibility State meets Gestalt Symmetry

<a id="scenario-200-accessibility-state-meets-gestalt-symmetry"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Symmetry applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Slightly misaligned columns. Users perceive error.

**Likely mechanism.** Symmetry signals structure and completeness. The visual system detects balanced arrangements quickly and treats them as a single unit. This is why symmetric layouts feel orderly and why paired elements are read as related.

**Diagnostic questions.**

- Is our asymmetry intentional or accidental?
- Where does symmetry support comparison?
- Does visual weight balance?

**Recommended response.** Use symmetry for paired or comparative content. Balance signals equivalence.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-02 - Time to compare options.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-27 - Gestalt Symmetry |
| Shared tags | content, desktop |

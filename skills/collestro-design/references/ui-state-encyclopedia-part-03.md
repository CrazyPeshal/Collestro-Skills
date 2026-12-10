# Volume 3 - UI State Encyclopedia (Part 3 of 7)

## STATE-15 - Partial Success

<a id="state-15"></a>

| Field | Value |
| --- | --- |
| ID | STATE-15 |
| Group | Confirmation and completion |
| Purpose | Distinguish successful items from failed ones in batch tasks. |
| Primary tags | error, recovery, feedback, data |
| Order in volume | 15 of 45 |

> **Purpose**
>
> Distinguish successful items from failed ones in batch tasks.

### STATE-15.1 When this state appears

<a id="state-15-1-when-this-state-appears"></a>

A batch action such as uploading ten images finishes with two errors.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-15.2 Anatomy

<a id="state-15-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Clear tally | Displays exact counts of succeeded and failed items. |
| Exact reason per failure | Lists why each failed item could not be completed. |
| Targeted retry button | Retries only the failed subset. |

### STATE-15.3 What to show

<a id="state-15-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A summary count of successes and failures | Users understand the overall outcome. |
| A per-item status list | Users can see exactly what failed and why. |
| A retry action scoped to failures | Users do not repeat successful work. |

### STATE-15.4 What to avoid

<a id="state-15-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Labeling the entire batch as a complete failure | Users redo successful work. | Separate successes from failures. |
| Forcing users to re-upload files that already succeeded | Wastes time and creates duplicates. | Retry only failed items. |
| Hiding which specific records encountered errors | Users cannot fix the problem. | List item-level reasons. |

### STATE-15.5 Copy deck

<a id="state-15-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Upload results: 8 of 10 complete |
| Body | 2 files could not be uploaded. Retry only the failed files. |
| Primary action | Retry 2 failed files |
| Secondary action | View details |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-15.6 Visual specification

<a id="state-15-6-visual-specification"></a>

A summary banner, a list of items with success or failure badges, an expandable reason for each failure, and a retry button scoped to failures.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-15.7 Accessibility requirements

<a id="state-15-7-accessibility-requirements"></a>

- The summary is announced with counts.
- Each item's status is readable in text, not only color.
- The retry action is clearly scoped.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-15.8 Implementation notes

<a id="state-15-8-implementation-notes"></a>

1. Track per-item status in the batch.

2. Display a summary count and an item-level list.

3. Capture a specific error for each failure.

4. Provide a retry function that accepts only failed IDs.

5. Mark successful items as confirmed so they are not duplicated.

```ts
const failed = results.filter((r) => r.status === 'failed');

return (
  <BatchResults
    succeeded={results.length - failed.length}
    failed={failed}
    onRetry={() => retryBatch(failed.map((f) => f.id))}
  />
);
```

### STATE-15.9 Edge cases and failure modes

<a id="state-15-9-edge-cases-and-failure-modes"></a>

- Some failures are permanent and should not be retried.

- Partial success may require user decision on the failed subset.

- Large batches need pagination or virtualization.

- Retries can themselves partially fail.

### STATE-15.10 QA test matrix

<a id="state-15-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the summary separate successes from failures?
- [ ] Does each failure show a specific reason?
- [ ] Does retry process only failures?
- [ ] Are successful items protected from duplication?
- [ ] Is the status readable in text?
- [ ] Are counts announced?

| Test | Pass criterion |
| --- | --- |
| Retry scope test | Retry processes only failed items. |
| Duplicate test | Successful items are not duplicated. |
| Reason test | Each failure has a specific reason. |
| Summary test | Counts match the item list. |

### STATE-15.11 Metrics

<a id="state-15-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Recovery rate for failed items. |
| M-03 | Batch failure rate. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-15.12 Platform adaptations

<a id="state-15-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Expandable results table. |
| mobile | Compact list with expandable details. |
| ai | Summarize which parts completed and which need attention. |

### STATE-15.13 Cross-references

<a id="state-15-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-14"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-05 | Law | Postel's Law |
| LAW-16 | Law | Selective Attention |
| LAW-06 | Law | Peak-End Rule |
| LAW-10 | Law | Doherty Threshold |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |

#### Related states

<a id="related-states-14"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-20 | UI state | Upload / Download State |
| STATE-07 | UI state | Success State |
| STATE-05 | UI state | Error State |

#### Related production controls

<a id="related-production-controls-54"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-079 | Production control | Refunds |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-082 | Production control | Invoices |
| PR-040 | Production control | Friendly Error Pages |
| PR-013 | Production control | Soft Deletes |

### STATE-15.14 Content design notes

<a id="state-15-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Partial Success' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-15.15 Design review questions

<a id="state-15-15-design-review-questions"></a>

- Can a first-time user explain what partial success means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-15.16 Definition of done

<a id="state-15-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-15.17 Copy variants

<a id="state-15-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Upload results: 8 of 10 complete |
| Guided | The user needs a next step. | 2 files could not be uploaded. Retry only the failed files. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-15.18 Visual states matrix

<a id="state-15-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-15.19 Analytics events

<a id="state-15-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-15_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-15_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-15_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-15_error | The state fails to render | error_code, component | Measure defects |
| state-15_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-15.20 Accessibility acceptance criteria

<a id="state-15-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-15.21 Localization notes

<a id="state-15-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-15.22 Common questions

<a id="state-15-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Partial Success, follow the visual specification in section STATE-15.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-16 - Disabled State

<a id="state-16"></a>

| Field | Value |
| --- | --- |
| ID | STATE-16 |
| Group | Failure and restriction |
| Purpose | Explain why an action cannot be performed yet and how to enable it. |
| Primary tags | forms, validation, error, feedback |
| Order in volume | 16 of 45 |

> **Purpose**
>
> Explain why an action cannot be performed yet and how to enable it.

### STATE-16.1 When this state appears

<a id="state-16-1-when-this-state-appears"></a>

A submit button is locked until all required fields are filled.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-16.2 Anatomy

<a id="state-16-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Reduced visual weight | Faded color and a not-allowed cursor. |
| Helpful inline hint | Explains what requirement is missing. |
| Instant activation | The button enables as soon as requirements are satisfied. |

### STATE-16.3 What to show

<a id="state-16-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A visible explanation of the missing requirement | Users know what to do next. |
| Immediate feedback when the requirement is met | Confirms progress. |
| An alternative path such as save draft | Users are not blocked from making progress. |

### STATE-16.4 What to avoid

<a id="state-16-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A completely unresponsive 'mystery' button | Users cannot tell why it is disabled. | Explain the missing requirement. |
| Leaving users guessing which field was missed | Frustration and abandonment. | Link the hint to the specific field. |
| Hiding the button entirely | Users do not know the action exists. | Keep it visible and explain. |

### STATE-16.5 Copy deck

<a id="state-16-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Place order |
| Body | Add a shipping address to continue. |
| Primary action | Place order |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-16.6 Visual specification

<a id="state-16-6-visual-specification"></a>

A primary button at 40-50% opacity with a not-allowed cursor and a one-line hint directly above it naming the missing requirement.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-16.7 Accessibility requirements

<a id="state-16-7-accessibility-requirements"></a>

- Use aria-disabled rather than only the disabled attribute when you need the control to remain focusable for explanation.
- The reason is programmatically associated with the control.
- Activation is still prevented.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-16.8 Implementation notes

<a id="state-16-8-implementation-notes"></a>

1. Compute a list of unmet requirements.

2. Keep the control visible and focusable.

3. Show the first missing requirement in plain language.

4. Re-validate on every relevant change and enable immediately.

5. Consider allowing submission and showing inline errors instead.

```tsx
const missing = getMissingRequirements(values);

<button aria-disabled={missing.length > 0} onClick={submit}>
  Place order
</button>
{missing.length > 0 && <p id="order-hint">{missing[0]}</p>}
```

### STATE-16.9 Edge cases and failure modes

<a id="state-16-9-edge-cases-and-failure-modes"></a>

- Disabled controls that never explain themselves are worse than enabled controls with validation.

- Some actions are disabled for permissions or external reasons; explain those too.

- Long forms may need a summary of all missing requirements.

- Disabled states can be missed by screen readers if implemented incorrectly.

### STATE-16.10 QA test matrix

<a id="state-16-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the control still visible and focusable?
- [ ] Does the hint name the missing requirement?
- [ ] Does the control enable immediately when satisfied?
- [ ] Is aria-disabled used correctly?
- [ ] Is there an alternative path for long forms?
- [ ] Are permission-based disables explained?

| Test | Pass criterion |
| --- | --- |
| Enable test | Filling the requirement activates the control immediately. |
| Explanation test | The hint names the missing item. |
| Focus test | The control is reachable and explained. |
| Alternative test | A save-draft path exists for long forms. |

### STATE-16.11 Metrics

<a id="state-16-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-12 | Abandonment on forms with disabled controls. |
| M-03 | Errors after enabling. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-16.12 Platform adaptations

<a id="state-16-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Inline hint above the control. |
| mobile | Hint near the control and scroll into view. |
| ai | Explain which input or permission is missing. |

### STATE-16.13 Cross-references

<a id="state-16-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-15"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-05 | Law | Postel's Law |
| LAW-16 | Law | Selective Attention |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-12 | Law | Zeigarnik Effect |

#### Related states

<a id="related-states-15"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-09 | UI state | Validation State |
| STATE-06 | UI state | Permission Denied |
| STATE-17 | UI state | Confirmation State |

#### Related production controls

<a id="related-production-controls-55"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-048 | Production control | Input Validation |
| PR-039 | Production control | Error Boundaries |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-055 | Production control | Session Expiry |
| PR-040 | Production control | Friendly Error Pages |

### STATE-16.14 Content design notes

<a id="state-16-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Disabled State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-16.15 Design review questions

<a id="state-16-15-design-review-questions"></a>

- Can a first-time user explain what disabled state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-16.16 Definition of done

<a id="state-16-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-16.17 Copy variants

<a id="state-16-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Place order |
| Guided | The user needs a next step. | Add a shipping address to continue. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-16.18 Visual states matrix

<a id="state-16-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-16.19 Analytics events

<a id="state-16-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-16_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-16_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-16_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-16_error | The state fails to render | error_code, component | Measure defects |
| state-16_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-16.20 Accessibility acceptance criteria

<a id="state-16-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-16.21 Localization notes

<a id="state-16-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-16.22 Common questions

<a id="state-16-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Disabled State, follow the visual specification in section STATE-16.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-17 - Confirmation State

<a id="state-17"></a>

| Field | Value |
| --- | --- |
| ID | STATE-17 |
| Group | Confirmation and completion |
| Purpose | Confirm deliberate human intent for high-impact actions. |
| Primary tags | destructive, safety, auth, trust |
| Order in volume | 17 of 45 |

> **Purpose**
>
> Confirm deliberate human intent for high-impact actions.

### STATE-17.1 When this state appears

<a id="state-17-1-when-this-state-appears"></a>

Revoking API keys, transferring team ownership, or deleting records.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-17.2 Anatomy

<a id="state-17-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Named subject | Explicitly names the item or person affected. |
| Immediate consequence | Explains what will be lost right away. |
| Clear action verbs | Uses specific labels instead of OK and Cancel. |

### STATE-17.3 What to show

<a id="state-17-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| The exact object of the action | Prevents the wrong item from being affected. |
| The immediate and irreversible consequence | Supports informed consent. |
| A safe cancel path | Allows users to back out without penalty. |

### STATE-17.4 What to avoid

<a id="state-17-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Using confirmation popups for harmless everyday clicks | Warning fatigue. | Reserve confirmation for irreversible actions. |
| Ambiguous button labels such as Yes and No | Users must translate to outcomes. | Use verb-plus-object labels. |
| Confusing confirmation with an error dialog | Users think something broke. | Keep the visual language distinct. |

### STATE-17.5 Copy deck

<a id="state-17-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Remove Sarah from the project? |
| Body | She will immediately lose access to all shared repositories. |
| Primary action | Remove member |
| Secondary action | Keep member |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-17.6 Visual specification

<a id="state-17-6-visual-specification"></a>

A modal with a lock or warning icon, a heading that names the subject, a one-sentence consequence, a destructive confirm, and a neutral cancel.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-17.7 Accessibility requirements

<a id="state-17-7-accessibility-requirements"></a>

- The dialog uses role=alertdialog.
- Focus moves to the dialog heading or the safe action.
- Escape cancels without side effects.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-17.8 Implementation notes

<a id="state-17-8-implementation-notes"></a>

1. Reserve confirmation for irreversible or high-impact actions.

2. Name the subject and the consequence.

3. Use specific button labels.

4. Support Escape and backdrop cancellation.

5. Audit the action after completion.

```tsx
<ConfirmDialog
  title="Remove Sarah from the project?"
  body="She will immediately lose access to all shared repositories."
  confirmLabel="Remove member"
  cancelLabel="Keep member"
  onConfirm={() => removeMember(memberId)}
/>
```

### STATE-17.9 Edge cases and failure modes

<a id="state-17-9-edge-cases-and-failure-modes"></a>

- Some actions are reversible and should use undo instead.

- Bulk actions need a count and a sample.

- Compliance may require explicit acknowledgment.

- Repeat confirmations for the same action can be remembered.

### STATE-17.10 QA test matrix

<a id="state-17-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is confirmation reserved for high-impact actions?
- [ ] Does the dialog name the subject?
- [ ] Is the consequence explicit?
- [ ] Are buttons verb-labeled?
- [ ] Does Escape cancel safely?
- [ ] Is the action audited?

| Test | Pass criterion |
| --- | --- |
| Subject test | The dialog names the correct item. |
| Consequence test | The impact is stated clearly. |
| Escape test | Escape dismisses without acting. |
| Audit test | The action is logged. |

### STATE-17.11 Metrics

<a id="state-17-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Accidental high-impact actions. |
| M-24 | Undo usage after confirmation. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-17.12 Platform adaptations

<a id="state-17-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Modal with focus trap. |
| mobile | Bottom sheet or full-screen dialog. |
| ai | Confirm before executing destructive commands. |

### STATE-17.13 Cross-references

<a id="state-17-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-16"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-09 | Law | Tesler's Law |
| LAW-32 | Law | Loss Aversion |
| LAW-01 | Law | Jakob's Law |
| LAW-05 | Law | Postel's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-07 | Law | Aesthetic-Usability Effect |

#### Related states

<a id="related-states-16"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-10 | UI state | Warning State |
| STATE-28 | UI state | Undo State |
| STATE-06 | UI state | Permission Denied |

#### Related production controls

<a id="related-production-controls-56"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-079 | Production control | Refunds |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-082 | Production control | Invoices |
| PR-013 | Production control | Soft Deletes |
| PR-084 | Production control | Account Deletion |

### STATE-17.14 Content design notes

<a id="state-17-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Confirmation State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-17.15 Design review questions

<a id="state-17-15-design-review-questions"></a>

- Can a first-time user explain what confirmation state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-17.16 Definition of done

<a id="state-17-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-17.17 Copy variants

<a id="state-17-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Remove Sarah from the project? |
| Guided | The user needs a next step. | She will immediately lose access to all shared repositories. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-17.18 Visual states matrix

<a id="state-17-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-17.19 Analytics events

<a id="state-17-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-17_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-17_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-17_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-17_error | The state fails to render | error_code, component | Measure defects |
| state-17_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-17.20 Accessibility acceptance criteria

<a id="state-17-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-17.21 Localization notes

<a id="state-17-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-17.22 Common questions

<a id="state-17-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Confirmation State, follow the visual specification in section STATE-17.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-18 - Timeout State

<a id="state-18"></a>

| Field | Value |
| --- | --- |
| ID | STATE-18 |
| Group | Failure and restriction |
| Purpose | Prevent duplicate charges and submissions when external servers take too long. |
| Primary tags | payments, error, safety, performance |
| Order in volume | 18 of 45 |

> **Purpose**
>
> Prevent duplicate charges and submissions when external servers take too long.

### STATE-18.1 When this state appears

<a id="state-18-1-when-this-state-appears"></a>

A payment gateway, bank webhook, or API call exceeds the response deadline.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-18.2 Anatomy

<a id="state-18-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Explicit timeout notice | Explains that the server exceeded the response deadline. |
| Duplicate caution | Warns users not to double-click or resubmit. |
| Status verification CTA | Offers a safe way to verify the transaction. |

### STATE-18.3 What to show

<a id="state-18-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear statement that the request timed out | Users understand the failure. |
| A warning against immediate resubmission | Prevents duplicate charges. |
| A safe verification action | Users can check whether the transaction succeeded. |

### STATE-18.4 What to avoid

<a id="state-18-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Letting spinners run indefinitely | Users assume the app is frozen. | Set explicit timeouts and show a clear state. |
| Allowing accidental double charges | Severe financial harm. | Use idempempotency keys and disable resubmission. |
| Crashing with unparsed connection errors | Users cannot recover. | Map network errors to a friendly state. |

### STATE-18.5 Copy deck

<a id="state-18-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Request timed out |
| Body | The payment provider took too long to respond. Do not pay again until you check the status. |
| Primary action | Check payment status |
| Secondary action | Contact support |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-18.6 Visual specification

<a id="state-18-6-visual-specification"></a>

A clock icon, a heading, a warning against resubmission, and a primary status-check action with the transaction reference nearby.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-18.7 Accessibility requirements

<a id="state-18-7-accessibility-requirements"></a>

- The timeout is announced with role=alert.
- The status-check action is keyboard reachable.
- The transaction reference is selectable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-18.8 Implementation notes

<a id="state-18-8-implementation-notes"></a>

1. Set explicit client and server timeouts.

2. Send an idempotency key with every payment request.

3. On timeout, query the transaction status before allowing retry.

4. Disable the pay button while checking status.

5. Display the transaction reference for support.

```ts
try {
  await withTimeout(pay(idempotencyKey), 15000);
  router.push('/success');
} catch (err) {
  if (isTimeout(err)) {
    const status = await checkPaymentStatus(paymentId);
    showTimeoutState({ status, reference: paymentId });
  }
}
```

### STATE-18.9 Edge cases and failure modes

<a id="state-18-9-edge-cases-and-failure-modes"></a>

- A timeout does not mean failure; the request may have succeeded.

- Some providers do not support status queries; use support escalation.

- Long timeouts may be preferable to false failures.

- Retry storms can worsen an outage.

### STATE-18.10 QA test matrix

<a id="state-18-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is there an explicit timeout?
- [ ] Does the UI prevent duplicate submission?
- [ ] Can the user verify the status?
- [ ] Is the transaction reference visible?
- [ ] Is the timeout announced?
- [ ] Is the payment CTA disabled during status checks?

| Test | Pass criterion |
| --- | --- |
| Duplicate test | A timeout never creates two charges. |
| Status test | The status check returns the real state. |
| Timeout test | The UI resolves within the configured window. |
| Reference test | The reference is visible and copyable. |

### STATE-18.11 Metrics

<a id="state-18-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Duplicate charge incidents. |
| M-13 | Recovery after timeout. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-18.12 Platform adaptations

<a id="state-18-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Timeout screen with status verification. |
| mobile | Native alert with status check. |
| ai | Explain that generation stopped and offer retry. |

### STATE-18.13 Cross-references

<a id="state-18-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-17"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-16 | Law | Selective Attention |
| LAW-32 | Law | Loss Aversion |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-02 | Law | Fitts's Law |
| LAW-09 | Law | Tesler's Law |

#### Related states

<a id="related-states-17"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-05 | UI state | Error State |
| STATE-29 | UI state | Too Many Requests |
| STATE-21 | UI state | Background Processing |

#### Related production controls

<a id="related-production-controls-57"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-039 | Production control | Error Boundaries |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-055 | Production control | Session Expiry |
| PR-048 | Production control | Input Validation |
| PR-040 | Production control | Friendly Error Pages |

### STATE-18.14 Content design notes

<a id="state-18-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Timeout State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-18.15 Design review questions

<a id="state-18-15-design-review-questions"></a>

- Can a first-time user explain what timeout state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-18.16 Definition of done

<a id="state-18-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-18.17 Copy variants

<a id="state-18-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Request timed out |
| Guided | The user needs a next step. | The payment provider took too long to respond. Do not pay again until you check the status. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-18.18 Visual states matrix

<a id="state-18-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-18.19 Analytics events

<a id="state-18-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-18_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-18_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-18_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-18_error | The state fails to render | error_code, component | Measure defects |
| state-18_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-18.20 Accessibility acceptance criteria

<a id="state-18-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-18.21 Localization notes

<a id="state-18-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-18.22 Common questions

<a id="state-18-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Timeout State, follow the visual specification in section STATE-18.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-19 - Conflict State

<a id="state-19"></a>

| Field | Value |
| --- | --- |
| ID | STATE-19 |
| Group | Loss prevention |
| Purpose | Protect concurrent edits when another person changes the same record. |
| Primary tags | concurrency, data, safety, recovery |
| Order in volume | 19 of 45 |

> **Purpose**
>
> Protect concurrent edits when another person changes the same record.

### STATE-19.1 When this state appears

<a id="state-19-1-when-this-state-appears"></a>

Two collaborators edit the same task, article, or record at the same time.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-19.2 Anatomy

<a id="state-19-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Who edited and when | Names the teammate and timestamp of the competing edit. |
| Side-by-side diff | Compares server and local versions. |
| Non-destructive options | Merge, overwrite, or save the local version as a copy. |

### STATE-19.3 What to show

<a id="state-19-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| The other editor and the time of the change | Users understand what happened. |
| A visual diff of the two versions | Users can see what differs. |
| A way to preserve both versions | No work is lost. |

### STATE-19.4 What to avoid

<a id="state-19-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Silently overwriting someone else's work | Last-write-wins destroys data. | Detect version conflicts and prompt. |
| Erasing the current user's drafted edits | Frustration and data loss. | Preserve the local draft. |
| A cryptic database concurrency error | Users cannot resolve it. | Translate to a human conflict state. |

### STATE-19.5 Copy deck

<a id="state-19-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Edit conflict detected |
| Body | Alex saved a new version 2 minutes ago while you were working. |
| Primary action | Review and merge |
| Secondary action | Save as copy |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-19.6 Visual specification

<a id="state-19-6-visual-specification"></a>

A modal with a conflict icon, the other editor's name and timestamp, a side-by-side diff, and three clear resolution actions.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-19.7 Accessibility requirements

<a id="state-19-7-accessibility-requirements"></a>

- The conflict is announced with role=alert.
- The diff is readable in text and keyboard navigable.
- All resolution actions are reachable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-19.8 Implementation notes

<a id="state-19-8-implementation-notes"></a>

1. Attach a version number to every write.

2. Reject writes with a stale version and return the server version.

3. Preserve the local draft before showing the conflict.

4. Offer merge, overwrite, and save-as-copy.

5. Log conflicts for product analysis.

```ts
async function saveRecord(record: Record) {
  const { version } = await api.get(record.id);
  if (version !== record.baseVersion) {
    setConflict({ serverVersion: version, local: record });
    return;
  }
  await api.put(record.id, { ...record, version });
}
```

### STATE-19.9 Edge cases and failure modes

<a id="state-19-9-edge-cases-and-failure-modes"></a>

- Some fields can be merged automatically; others need human judgment.

- Real-time collaboration may avoid conflicts by design.

- Offline edits can conflict on reconnection.

- Binary files may need version branches instead of merge.

### STATE-19.10 QA test matrix

<a id="state-19-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is a version number attached to writes?
- [ ] Are stale writes rejected?
- [ ] Does the conflict name the other editor?
- [ ] Is a diff shown?
- [ ] Can both versions be preserved?
- [ ] Is the conflict announced?

| Test | Pass criterion |
| --- | --- |
| Version test | Stale writes are rejected. |
| Preservation test | The local draft survives the conflict. |
| Merge test | Merging produces the intended combined result. |
| Copy test | Save-as-copy preserves both versions. |

### STATE-19.11 Metrics

<a id="state-19-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Conflict frequency. |
| M-13 | Resolution without data loss. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-19.12 Platform adaptations

<a id="state-19-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Split diff with merge actions. |
| mobile | Sequential comparison with clear choices. |
| ai | Explain that the context changed and ask how to proceed. |

### STATE-19.13 Cross-references

<a id="state-19-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-18"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-09 | Law | Tesler's Law |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-05 | Law | Postel's Law |
| LAW-25 | Law | Gestalt Uniform Connectedness |
| LAW-35 | Law | Hyrum's Law |
| LAW-37 | Law | Conway's Law |

#### Related states

<a id="related-states-18"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-14 | UI state | Unsaved Changes |
| STATE-11 | UI state | Offline State |
| STATE-33 | UI state | Multi-Step Form |

#### Related production controls

<a id="related-production-controls-58"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-013 | Production control | Soft Deletes |
| PR-004 | Production control | Migrations |
| PR-055 | Production control | Session Expiry |
| PR-084 | Production control | Account Deletion |
| PR-009 | Production control | Race Conditions |
| PR-010 | Production control | Row Locking |

### STATE-19.14 Content design notes

<a id="state-19-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Conflict State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-19.15 Design review questions

<a id="state-19-15-design-review-questions"></a>

- Can a first-time user explain what conflict state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-19.16 Definition of done

<a id="state-19-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-19.17 Copy variants

<a id="state-19-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Edit conflict detected |
| Guided | The user needs a next step. | Alex saved a new version 2 minutes ago while you were working. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-19.18 Visual states matrix

<a id="state-19-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-19.19 Analytics events

<a id="state-19-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-19_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-19_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-19_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-19_error | The state fails to render | error_code, component | Measure defects |
| state-19_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-19.20 Accessibility acceptance criteria

<a id="state-19-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-19.21 Localization notes

<a id="state-19-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-19.22 Common questions

<a id="state-19-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Conflict State, follow the visual specification in section STATE-19.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-20 - Upload / Download State

<a id="state-20"></a>

| Field | Value |
| --- | --- |
| ID | STATE-20 |
| Group | Waiting and processing |
| Purpose | Provide visibility and individual controls for multi-file transfers. |
| Primary tags | loading, performance, feedback, data |
| Order in volume | 20 of 45 |

> **Purpose**
>
> Provide visibility and individual controls for multi-file transfers.

### STATE-20.1 When this state appears

<a id="state-20-1-when-this-state-appears"></a>

Users upload gallery images, attach project files, or download archives.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-20.2 Anatomy

<a id="state-20-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Per-file progress | Individual progress bars and transfer speeds. |
| Instant thumbnail preview | Visual recognition of images and document types. |
| Itemized control | Ability to cancel or retry individual files. |

### STATE-20.3 What to show

<a id="state-20-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A row per file with name, size, and status | Users can see exactly what is happening. |
| Individual progress and speed | Users can judge which files are slow. |
| Cancel or retry per item | One bad file does not block the others. |

### STATE-20.4 What to avoid

<a id="state-20-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A single generic bar hiding individual failures | Users cannot diagnose the problem. | Show per-item status. |
| No option to abort a heavy transfer | Users feel trapped. | Provide cancel per file and for all. |
| Leaving users unaware of network speed | Users cannot judge whether to wait. | Show transfer speed where meaningful. |

### STATE-20.5 Copy deck

<a id="state-20-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Transferring 3 files |
| Body | hero-banner.png complete. product-demo.mp4 45% at 3.1 MB/s. |
| Primary action | Cancel all |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-20.6 Visual specification

<a id="state-20-6-visual-specification"></a>

A list of file rows with thumbnails, per-file progress bars, sizes, speeds, and individual cancel controls.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-20.7 Accessibility requirements

<a id="state-20-7-accessibility-requirements"></a>

- Each file row has a text status.
- Progress bars have accessible values.
- Per-file cancel controls have unique accessible names.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-20.8 Implementation notes

<a id="state-20-8-implementation-notes"></a>

1. Create a transfer queue with per-item state.

2. Track bytes and compute speed per item.

3. Render thumbnails for supported types.

4. Provide cancel per file and cancel all.

5. On completion, show a summary with failures and retry.

```ts
const [uploads, setUploads] = useState<UploadItem[]>([]);

function cancelOne(id: string) {
  setUploads((prev) => prev.map((u) => u.id === id ? { ...u, status: 'cancelled' } : u));
}
```

### STATE-20.9 Edge cases and failure modes

<a id="state-20-9-edge-cases-and-failure-modes"></a>

- Large files may need chunked or resumable uploads.

- Mobile background uploads require OS support.

- Duplicate files should be detected before upload.

- Network changes can stall individual transfers.

### STATE-20.10 QA test matrix

<a id="state-20-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is progress shown per file?
- [ ] Can individual files be cancelled?
- [ ] Are thumbnails shown for supported types?
- [ ] Is speed displayed?
- [ ] Can failed files be retried?
- [ ] Are statuses readable in text?

| Test | Pass criterion |
| --- | --- |
| Cancel test | Cancelling one file does not abort others. |
| Progress test | Each bar reflects real bytes. |
| Thumbnail test | Previews render for supported types. |
| Retry test | Failed files can be retried individually. |

### STATE-20.11 Metrics

<a id="state-20-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Recovery after failed uploads. |
| M-14 | Upload duration and stall rate. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-20.12 Platform adaptations

<a id="state-20-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Transfer manager panel. |
| mobile | Native upload UI with background support. |
| ai | Attachment progress with cancel. |

### STATE-20.13 Cross-references

<a id="state-20-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-19"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-35 | Law | Hyrum's Law |
| LAW-37 | Law | Conway's Law |

#### Related states

<a id="related-states-19"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-04 | UI state | Progress State |
| STATE-15 | UI state | Partial Success |
| STATE-44 | UI state | Storage Limit Reached |

#### Related production controls

<a id="related-production-controls-59"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-030 | Production control | Autoscaling |
| PR-096 | Production control | Streaming |
| PR-001 | Production control | Indexes |

### STATE-20.14 Content design notes

<a id="state-20-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Upload / Download State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-20.15 Design review questions

<a id="state-20-15-design-review-questions"></a>

- Can a first-time user explain what upload / download state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-20.16 Definition of done

<a id="state-20-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-20.17 Copy variants

<a id="state-20-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Transferring 3 files |
| Guided | The user needs a next step. | hero-banner.png complete. product-demo.mp4 45% at 3.1 MB/s. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-20.18 Visual states matrix

<a id="state-20-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-20.19 Analytics events

<a id="state-20-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-20_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-20_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-20_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-20_error | The state fails to render | error_code, component | Measure defects |
| state-20_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-20.20 Accessibility acceptance criteria

<a id="state-20-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-20.21 Localization notes

<a id="state-20-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-20.22 Common questions

<a id="state-20-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Upload / Download State, follow the visual specification in section STATE-20.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-21 - Background Processing

<a id="state-21"></a>

| Field | Value |
| --- | --- |
| ID | STATE-21 |
| Group | Waiting and processing |
| Purpose | Let users continue other work while heavy tasks run in the background. |
| Primary tags | loading, performance, feedback, ai |
| Order in volume | 21 of 45 |

> **Purpose**
>
> Let users continue other work while heavy tasks run in the background.

### STATE-21.1 When this state appears

<a id="state-21-1-when-this-state-appears"></a>

Generating monthly financial reports, exporting ZIPs, or transcoding video.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-21.2 Anatomy

<a id="state-21-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Reassurance to leave | Tells users they can safely close or navigate away. |
| Estimated duration | Shares expected processing time. |
| Delivery notification | Explains how results will be delivered. |

### STATE-21.3 What to show

<a id="state-21-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear statement that the task continues in the background | Users do not wait unnecessarily. |
| An estimated completion time | Users can plan. |
| A notification channel | Users know how they will find out. |

### STATE-21.4 What to avoid

<a id="state-21-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Forcing users to stare at a modal for five minutes | Wastes their time. | Move work to a queue and allow navigation. |
| Cancelling the job if the user switches tabs | Severe frustration. | Make jobs server-side and resumable. |
| Failing to notify users when the job finishes | Users check repeatedly. | Send an in-app or email notification. |

### STATE-21.5 Copy deck

<a id="state-21-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Generating report |
| Body | Processing 12,500 transactions. This takes about 2 minutes. We will notify you when it is ready. |
| Primary action | Continue browsing |
| Secondary action | View task status |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-21.6 Visual specification

<a id="state-21-6-visual-specification"></a>

A progress summary with an estimated duration, a 'continue browsing' action, and a persistent background task indicator.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-21.7 Accessibility requirements

<a id="state-21-7-accessibility-requirements"></a>

- The background task is announced without stealing focus.
- Completion notification is polite.
- The task status page is keyboard navigable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-21.8 Implementation notes

<a id="state-21-8-implementation-notes"></a>

1. Enqueue the job with an idempotency key.

2. Return a job ID immediately.

3. Show a persistent task indicator in the app shell.

4. Poll or subscribe to job status.

5. Notify on completion or failure.

6. Allow the user to cancel if feasible.

```ts
const job = await api.post('/reports', payload);
setActiveJobs((jobs) => [...jobs, { id: job.id, status: 'queued' }]);
router.push('/dashboard');

subscribe(job.id, (update) => {
  updateJob(update);
  if (update.status === 'complete') notify('Your report is ready');
});
```

### STATE-21.9 Edge cases and failure modes

<a id="state-21-9-edge-cases-and-failure-modes"></a>

- Jobs may outlive sessions; persist job state server-side.

- Long jobs need progress checkpoints and resume.

- Failures need a clear retry path.

- Notification permissions vary by platform.

### STATE-21.10 QA test matrix

<a id="state-21-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Can the user navigate away without cancelling?
- [ ] Is an estimate shown?
- [ ] Is completion notified?
- [ ] Does the job survive session changes?
- [ ] Can the job be cancelled?
- [ ] Is the status accessible?

| Test | Pass criterion |
| --- | --- |
| Navigation test | Switching tabs does not cancel the job. |
| Notification test | The user is notified on completion. |
| Failure test | A failed job shows a retry. |
| Persistence test | The job survives a session change. |

### STATE-21.11 Metrics

<a id="state-21-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Job completion and recovery. |
| M-14 | Job duration versus estimate. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-21.12 Platform adaptations

<a id="state-21-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Background job indicator and email notification. |
| mobile | OS background task with push notification. |
| ai | Long generations with status and resume. |

### STATE-21.13 Cross-references

<a id="state-21-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-20"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-35 | Law | Hyrum's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-09 | Law | Tesler's Law |

#### Related states

<a id="related-states-20"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-04 | UI state | Progress State |
| STATE-30 | UI state | Waiting in Queue |
| STATE-22 | UI state | Cancelled State |

#### Related production controls

<a id="related-production-controls-60"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-023 | Production control | Queues |
| PR-096 | Production control | Streaming |
| PR-020 | Production control | Timeouts |
| PR-024 | Production control | Background Jobs |
| PR-030 | Production control | Autoscaling |
| PR-092 | Production control | Token Costs |

### STATE-21.14 Content design notes

<a id="state-21-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Background Processing' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-21.15 Design review questions

<a id="state-21-15-design-review-questions"></a>

- Can a first-time user explain what background processing means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-21.16 Definition of done

<a id="state-21-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-21.17 Copy variants

<a id="state-21-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Generating report |
| Guided | The user needs a next step. | Processing 12,500 transactions. This takes about 2 minutes. We will notify you when it is ready. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-21.18 Visual states matrix

<a id="state-21-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-21.19 Analytics events

<a id="state-21-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-21_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-21_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-21_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-21_error | The state fails to render | error_code, component | Measure defects |
| state-21_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-21.20 Accessibility acceptance criteria

<a id="state-21-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-21.21 Localization notes

<a id="state-21-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-21.22 Common questions

<a id="state-21-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Background Processing, follow the visual specification in section STATE-21.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

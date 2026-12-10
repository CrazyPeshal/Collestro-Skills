# Volume 3 - UI State Encyclopedia (Part 7 of 7)

## STATE-43 - Idle Timeout Warning

<a id="state-43"></a>

| Field | Value |
| --- | --- |
| ID | STATE-43 |
| Group | Failure and restriction |
| Purpose | Warn users before an idle session expires so they can extend it without losing work. |
| Primary tags | auth, safety, forms, recovery |
| Order in volume | 43 of 45 |

> **Purpose**
>
> Warn users before an idle session expires so they can extend it without losing work.

### STATE-43.1 When this state appears

<a id="state-43-1-when-this-state-appears"></a>

A session is about to expire after a period of inactivity.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-43.2 Anatomy

<a id="state-43-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Time-remaining warning | States how long until the session ends. |
| Extend-session action | Keeps the user signed in without losing state. |
| Preserved draft | Protects work even if the session expires. |

### STATE-43.3 What to show

<a id="state-43-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear countdown or interval | Users know how much time remains. |
| A one-click extend action | Users can continue without re-authentication. |
| A statement that work is saved | Prevents anxiety. |

### STATE-43.4 What to avoid

<a id="state-43-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Expiring without warning | Users lose work mid-task. | Warn before expiry. |
| A modal that interrupts typing | Frustration. | Use a non-intrusive toast or banner. |
| Resetting the idle timer on unrelated activity | Security risk. | Track meaningful activity. |

### STATE-43.5 Copy deck

<a id="state-43-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Your session will expire soon |
| Body | You will be signed out in 2 minutes. Your work is saved on this device. |
| Primary action | Stay signed in |
| Secondary action | Sign out |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-43.6 Visual specification

<a id="state-43-6-visual-specification"></a>

A corner toast or banner with a clock icon, the remaining time, and a primary stay-signed-in action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-43.7 Accessibility requirements

<a id="state-43-7-accessibility-requirements"></a>

- The warning is announced once.
- The extend action is keyboard reachable.
- The warning does not steal focus while typing.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-43.8 Implementation notes

<a id="state-43-8-implementation-notes"></a>

1. Track meaningful activity and idle time.

2. Show a warning before the expiry threshold.

3. Extend the session on user action.

4. Persist drafts before expiry.

5. Handle expiry gracefully with re-authentication.

```ts
const idle = useIdleTimer({ timeout: 14 * 60 * 1000, onIdle: warn });

function warn() {
  showToast({
    title: 'Your session will expire soon',
    action: { label: 'Stay signed in', onClick: idle.reset },
  });
}
```

### STATE-43.9 Edge cases and failure modes

<a id="state-43-9-edge-cases-and-failure-modes"></a>

- Shared devices need shorter idle times.

- Security policies may require automatic logout without extension.

- Background tabs should still respect the timer.

- Some actions should not count as activity.

### STATE-43.10 QA test matrix

<a id="state-43-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the warning appear before expiry?
- [ ] Can the user extend the session?
- [ ] Is the draft preserved?
- [ ] Does the warning avoid stealing focus?
- [ ] Does meaningful activity reset the timer?
- [ ] Is expiry handled gracefully?

| Test | Pass criterion |
| --- | --- |
| Warning test | The warning appears before expiry. |
| Extend test | Extending resets the timer. |
| Preservation test | Drafts survive expiry. |
| Focus test | The warning does not disrupt typing. |

### STATE-43.11 Metrics

<a id="state-43-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Session recovery without data loss. |
| M-03 | Unintended logouts. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-43.12 Platform adaptations

<a id="state-43-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Idle timer with warning. |
| mobile | Background and foreground lifecycle handling. |
| ai | Long-generation session extension. |

### STATE-43.13 Cross-references

<a id="state-43-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-42"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-16 | Law | Selective Attention |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-05 | Law | Postel's Law |
| LAW-11 | Law | Goal-Gradient Effect |

#### Related states

<a id="related-states-42"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |
| STATE-29 | UI state | Too Many Requests |

#### Related production controls

<a id="related-production-controls-82"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-055 | Production control | Session Expiry |
| PR-048 | Production control | Input Validation |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-039 | Production control | Error Boundaries |
| PR-011 | Production control | Unique Constraints |

### STATE-43.14 Content design notes

<a id="state-43-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Idle Timeout Warning' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-43.15 Design review questions

<a id="state-43-15-design-review-questions"></a>

- Can a first-time user explain what idle timeout warning means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-43.16 Definition of done

<a id="state-43-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-43.17 Copy variants

<a id="state-43-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Your session will expire soon |
| Guided | The user needs a next step. | You will be signed out in 2 minutes. Your work is saved on this device. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-43.18 Visual states matrix

<a id="state-43-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-43.19 Analytics events

<a id="state-43-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-43_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-43_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-43_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-43_error | The state fails to render | error_code, component | Measure defects |
| state-43_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-43.20 Accessibility acceptance criteria

<a id="state-43-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-43.21 Localization notes

<a id="state-43-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-43.22 Common questions

<a id="state-43-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Idle Timeout Warning, follow the visual specification in section STATE-43.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-44 - Storage Limit Reached

<a id="state-44"></a>

| Field | Value |
| --- | --- |
| ID | STATE-44 |
| Group | Extended patterns |
| Purpose | Explain that a storage quota is full and help users free space or expand it. |
| Primary tags | data, error, payments, trust |
| Order in volume | 44 of 45 |

> **Purpose**
>
> Explain that a storage quota is full and help users free space or expand it.

### STATE-44.1 When this state appears

<a id="state-44-1-when-this-state-appears"></a>

A file, database, or device storage limit is reached.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-44.2 Anatomy

<a id="state-44-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Exact usage and limit | Shows consumed and available space. |
| Largest consumers | Helps users decide what to remove. |
| Upgrade or cleanup path | Provides a clear next action. |

### STATE-44.3 What to show

<a id="state-44-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A visual usage bar | Users see how close they are to the limit. |
| The largest files or records | Users can free space efficiently. |
| An upgrade action | Users can expand capacity. |

### STATE-44.4 What to avoid

<a id="state-44-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Failing uploads with no explanation | Users cannot fix the problem. | Show the limit and usage. |
| Silently deleting data to free space | Severe data loss. | Require explicit user action. |
| Hiding the largest consumers | Users cannot decide what to remove. | Show a breakdown. |

### STATE-44.5 Copy deck

<a id="state-44-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Storage almost full |
| Body | You have used 9.2 GB of 10 GB. Your largest folder is 'Videos' at 4.1 GB. |
| Primary action | Manage storage |
| Secondary action | Upgrade plan |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-44.6 Visual specification

<a id="state-44-6-visual-specification"></a>

A usage bar, a breakdown by category, and two clear actions.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-44.7 Accessibility requirements

<a id="state-44-7-accessibility-requirements"></a>

- Usage and limit are announced in text.
- Actions are keyboard reachable.
- The breakdown is a semantic list or table.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-44.8 Implementation notes

<a id="state-44-8-implementation-notes"></a>

1. Check available quota before upload.

2. Return a clear error with used and total values.

3. Show a storage management view.

4. Provide upgrade paths.

5. Never delete without explicit confirmation.

```ts
if (bytesUsed + file.size > quotaBytes) {
  return <StorageLimit used={bytesUsed} limit={quotaBytes} onManage={openStorageManager} onUpgrade={openPlans} />;
}
```

### STATE-44.9 Edge cases and failure modes

<a id="state-44-9-edge-cases-and-failure-modes"></a>

- Quotas may be per account, team, or device.

- Cached data may consume space invisibly.

- Large files may need compression or external storage.

- Enterprise plans may have custom quotas.

### STATE-44.10 QA test matrix

<a id="state-44-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the usage shown accurately?
- [ ] Are the largest consumers listed?
- [ ] Is there a manage action?
- [ ] Is there an upgrade action?
- [ ] Is deletion ever automatic?
- [ ] Is the error announced?

| Test | Pass criterion |
| --- | --- |
| Upload test | A full quota shows a clear message. |
| Breakdown test | Largest consumers are accurate. |
| Cleanup test | Deleting frees the expected space. |
| Upgrade test | Upgrading increases the quota immediately. |

### STATE-44.11 Metrics

<a id="state-44-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Recovery after quota errors. |
| M-04 | Upgrade conversion from storage screens. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-44.12 Platform adaptations

<a id="state-44-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Storage settings page. |
| mobile | OS storage and in-app quota. |
| ai | Context or token limit message. |

### STATE-44.13 Cross-references

<a id="state-44-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-43"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-04 | Law | Miller's Law |
| LAW-16 | Law | Selective Attention |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-32 | Law | Loss Aversion |
| LAW-05 | Law | Postel's Law |
| LAW-01 | Law | Jakob's Law |

#### Related states

<a id="related-states-43"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-20 | UI state | Upload / Download State |
| STATE-16 | UI state | Disabled State |

#### Related production controls

<a id="related-production-controls-83"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-083 | Production control | Usage Limits |
| PR-038 | Production control | Health Checks |
| PR-092 | Production control | Token Costs |
| PR-097 | Production control | Provider Rate Limits |
| PR-040 | Production control | Friendly Error Pages |
| PR-039 | Production control | Error Boundaries |

### STATE-44.14 Content design notes

<a id="state-44-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Storage Limit Reached' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-44.15 Design review questions

<a id="state-44-15-design-review-questions"></a>

- Can a first-time user explain what storage limit reached means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-44.16 Definition of done

<a id="state-44-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-44.17 Copy variants

<a id="state-44-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Storage almost full |
| Guided | The user needs a next step. | You have used 9.2 GB of 10 GB. Your largest folder is 'Videos' at 4.1 GB. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-44.18 Visual states matrix

<a id="state-44-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-44.19 Analytics events

<a id="state-44-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-44_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-44_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-44_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-44_error | The state fails to render | error_code, component | Measure defects |
| state-44_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-44.20 Accessibility acceptance criteria

<a id="state-44-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-44.21 Localization notes

<a id="state-44-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-44.22 Common questions

<a id="state-44-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Storage Limit Reached, follow the visual specification in section STATE-44.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-45 - Background Refresh (Pull-to-Refresh)

<a id="state-45"></a>

| Field | Value |
| --- | --- |
| ID | STATE-45 |
| Group | Waiting and processing |
| Purpose | Refresh content without blocking the user or discarding their current context. |
| Primary tags | loading, offline, performance, mobile |
| Order in volume | 45 of 45 |

> **Purpose**
>
> Refresh content without blocking the user or discarding their current context.

### STATE-45.1 When this state appears

<a id="state-45-1-when-this-state-appears"></a>

A user pulls down on a list or returns to a screen after a period away.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-45.2 Anatomy

<a id="state-45-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Pull gesture indicator | Shows the refresh threshold and progress. |
| Preserved content | Existing content remains visible during refresh. |
| Freshness confirmation | Confirms when new data arrived. |

### STATE-45.3 What to show

<a id="state-45-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A native-feeling pull gesture | Users understand the interaction. |
| Content that stays visible | No blank screen during refresh. |
| A brief completion confirmation | Users know the refresh worked. |

### STATE-45.4 What to avoid

<a id="state-45-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Replacing content with a full-screen loader | Users lose context. | Refresh in place. |
| Refreshing so often that the list jumps | Disorienting. | Throttle and preserve position. |
| No indication that refresh occurred | Users cannot tell whether it worked. | Show a timestamp or brief toast. |

### STATE-45.5 Copy deck

<a id="state-45-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Pull to refresh |
| Body | Release to refresh. Last updated 2 minutes ago. |
| Primary action |  |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-45.6 Visual specification

<a id="state-45-6-visual-specification"></a>

A pull indicator, a spinner at the top, stable content below, and a timestamp update.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-45.7 Accessibility requirements

<a id="state-45-7-accessibility-requirements"></a>

- Pull-to-refresh has a keyboard or button alternative.
- Refresh completion is announced.
- Scroll position is preserved.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-45.8 Implementation notes

<a id="state-45-8-implementation-notes"></a>

1. Detect the pull gesture and threshold.

2. Fetch new data without clearing existing content.

3. Update the list in place and preserve scroll position.

4. Show a brief completion indicator.

5. Provide an accessible refresh button.

```ts
const onRefresh = async () => {
  setRefreshing(true);
  try {
    await queryClient.invalidateQueries(['feed']);
    setLastRefreshed(Date.now());
  } finally {
    setRefreshing(false);
  }
};
```

### STATE-45.9 Edge cases and failure modes

<a id="state-45-9-edge-cases-and-failure-modes"></a>

- Pull-to-refresh can conflict with vertical scrolling in web views.

- Some content should not auto-refresh while the user is reading.

- Background refresh may consume data and battery.

- Offline refresh should show a clear failure.

### STATE-45.10 QA test matrix

<a id="state-45-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does content remain visible during refresh?
- [ ] Is scroll position preserved?
- [ ] Is there an accessible alternative?
- [ ] Does a failed refresh show a message?
- [ ] Is the refresh timestamp updated?
- [ ] Does the gesture conflict with scrolling?

| Test | Pass criterion |
| --- | --- |
| Pull test | The gesture triggers a refresh. |
| Position test | Scroll position is preserved. |
| Offline test | A failed refresh shows a message. |
| Accessibility test | A refresh button exists. |

### STATE-45.11 Metrics

<a id="state-45-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Refresh success rate. |
| M-06 | Return usage after refresh. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-45.12 Platform adaptations

<a id="state-45-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Refresh button and stale indicator. |
| mobile | Native pull-to-refresh. |
| ai | Regenerate and refresh controls. |

### STATE-45.13 Cross-references

<a id="state-45-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-44"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-02 | Law | Fitts's Law |
| LAW-21 | Law | Gestalt Closure |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-13 | Law | Parkinson's Law |

#### Related states

<a id="related-states-44"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-02 | UI state | Loading State |
| STATE-31 | UI state | Old Data State |
| STATE-32 | UI state | Sync State |

#### Related production controls

<a id="related-production-controls-84"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-030 | Production control | Autoscaling |
| PR-096 | Production control | Streaming |
| PR-032 | Production control | Image Optimization |

### STATE-45.14 Content design notes

<a id="state-45-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Background Refresh (Pull-to-Refresh)' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-45.15 Design review questions

<a id="state-45-15-design-review-questions"></a>

- Can a first-time user explain what background refresh (pull-to-refresh) means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-45.16 Definition of done

<a id="state-45-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-45.17 Copy variants

<a id="state-45-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Pull to refresh |
| Guided | The user needs a next step. | Release to refresh. Last updated 2 minutes ago. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-45.18 Visual states matrix

<a id="state-45-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-45.19 Analytics events

<a id="state-45-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-45_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-45_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-45_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-45_error | The state fails to render | error_code, component | Measure defects |
| state-45_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-45.20 Accessibility acceptance criteria

<a id="state-45-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-45.21 Localization notes

<a id="state-45-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-45.22 Common questions

<a id="state-45-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Background Refresh (Pull-to-Refresh), follow the visual specification in section STATE-45.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

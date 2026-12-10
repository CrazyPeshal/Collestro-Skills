# Volume 3 - UI State Encyclopedia (Part 5 of 7)

## STATE-29 - Too Many Requests

<a id="state-29"></a>

| Field | Value |
| --- | --- |
| ID | STATE-29 |
| Group | Failure and restriction |
| Purpose | Enforce rate limits with a visible countdown so users know exactly when they can retry. |
| Primary tags | auth, error, safety, performance |
| Order in volume | 29 of 45 |

> **Purpose**
>
> Enforce rate limits with a visible countdown so users know exactly when they can retry.

### STATE-29.1 When this state appears

<a id="state-29-1-when-this-state-appears"></a>

Repeated failed login attempts, OTP spam, or API rate limiting.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-29.2 Anatomy

<a id="state-29-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Transparent reason | Explains that rate limiting is a security measure. |
| Live countdown timer | Displays exact seconds remaining. |
| Auto-unlocking CTA | Re-enables the control when the timer reaches zero. |

### STATE-29.3 What to show

<a id="state-29-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear explanation of why the limit exists | Users understand it is protective, not punitive. |
| A precise countdown | Users know when they can retry. |
| An alternative route such as email login | Users are not locked out permanently. |

### STATE-29.4 What to avoid

<a id="state-29-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Silent lockouts | Users click repeatedly without knowing why. | Explain the limit and the remaining time. |
| Permanent lockouts with no reset path | Users are stranded. | Provide an alternative verification route. |
| Vague errors such as 'System error occurred' | Users cannot act. | State the rate limit and the wait. |

### STATE-29.5 Copy deck

<a id="state-29-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Too many attempts |
| Body | You entered an incorrect code five times. For security, please wait before trying again. |
| Primary action | Retry in 45s |
| Secondary action | Email me a login link |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-29.6 Visual specification

<a id="state-29-6-visual-specification"></a>

A red clock icon, a heading, a one-sentence explanation, a disabled retry button with a live countdown, and an alternative route.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-29.7 Accessibility requirements

<a id="state-29-7-accessibility-requirements"></a>

- The countdown is announced at intervals, not every second.
- The disabled state explains when it will enable.
- The alternative route is keyboard reachable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-29.8 Implementation notes

<a id="state-29-8-implementation-notes"></a>

1. Return a 429 with a Retry-After header.

2. Parse the header and start a client-side countdown.

3. Disable retry until the timer expires.

4. Re-enable automatically without a page reload.

5. Offer an alternative route for locked users.

```ts
const retryAt = Number(response.headers.get('Retry-After')) * 1000 + Date.now();
const [remaining, setRemaining] = useState(Math.ceil((retryAt - Date.now()) / 1000));

useEffect(() => {
  const timer = setInterval(() => setRemaining(Math.max(0, Math.ceil((retryAt - Date.now()) / 1000))), 1000);
  return () => clearInterval(timer);
}, []);
```

### STATE-29.9 Edge cases and failure modes

<a id="state-29-9-edge-cases-and-failure-modes"></a>

- Server time and client time can drift; use server-provided retry timestamps.

- Rate limits may be per account, IP, or endpoint.

- Long lockouts need support escalation.

- Repeated lockouts may indicate an attack or a usability failure.

### STATE-29.10 QA test matrix

<a id="state-29-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the reason explained?
- [ ] Is the countdown precise?
- [ ] Does the button unlock automatically?
- [ ] Is Retry-After respected?
- [ ] Is there an alternative route?
- [ ] Is the countdown announced appropriately?

| Test | Pass criterion |
| --- | --- |
| Unlock test | The button enables automatically at zero. |
| Header test | Retry-After is respected. |
| Alternative test | An alternative route works. |
| Announcement test | The countdown is not announced every second. |

### STATE-29.11 Metrics

<a id="state-29-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Lockout frequency. |
| M-13 | Recovery after lockout. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-29.12 Platform adaptations

<a id="state-29-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Inline countdown with a disabled button. |
| mobile | Native countdown with alternative auth. |
| ai | Backoff message with a retry estimate. |

### STATE-29.13 Cross-references

<a id="state-29-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-28"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-16 | Law | Selective Attention |
| LAW-02 | Law | Fitts's Law |
| LAW-09 | Law | Tesler's Law |
| LAW-32 | Law | Loss Aversion |
| LAW-36 | Law | Chesterton's Fence |

#### Related states

<a id="related-states-28"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-18 | UI state | Timeout State |
| STATE-30 | UI state | Waiting in Queue |
| STATE-12 | UI state | Reconnecting State |

#### Related production controls

<a id="related-production-controls-68"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-055 | Production control | Session Expiry |
| PR-039 | Production control | Error Boundaries |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-048 | Production control | Input Validation |
| PR-011 | Production control | Unique Constraints |

### STATE-29.14 Content design notes

<a id="state-29-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Too Many Requests' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-29.15 Design review questions

<a id="state-29-15-design-review-questions"></a>

- Can a first-time user explain what too many requests means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-29.16 Definition of done

<a id="state-29-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-29.17 Copy variants

<a id="state-29-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Too many attempts |
| Guided | The user needs a next step. | You entered an incorrect code five times. For security, please wait before trying again. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-29.18 Visual states matrix

<a id="state-29-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-29.19 Analytics events

<a id="state-29-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-29_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-29_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-29_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-29_error | The state fails to render | error_code, component | Measure defects |
| state-29_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-29.20 Accessibility acceptance criteria

<a id="state-29-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-29.21 Localization notes

<a id="state-29-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-29.22 Common questions

<a id="state-29-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Too Many Requests, follow the visual specification in section STATE-29.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-30 - Waiting in Queue

<a id="state-30"></a>

| Field | Value |
| --- | --- |
| ID | STATE-30 |
| Group | Waiting and processing |
| Purpose | Show real queue positions and estimated wait times during traffic peaks. |
| Primary tags | loading, performance, ai, trust |
| Order in volume | 30 of 45 |

> **Purpose**
>
> Show real queue positions and estimated wait times during traffic peaks.

### STATE-30.1 When this state appears

<a id="state-30-1-when-this-state-appears"></a>

High-demand flash drops, AI generation queues, or ticket checkouts.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-30.2 Anatomy

<a id="state-30-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Real queue position | Displays the current spot in line. |
| Realistic wait estimate | Calculates wait from active throughput. |
| Reassurance to stay | Advises users to keep their browser tab open. |

### STATE-30.3 What to show

<a id="state-30-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A real queue position | Users know where they stand. |
| A realistic wait estimate | Users can decide whether to wait. |
| A way to keep their place | Users are not penalized for refreshing. |

### STATE-30.4 What to avoid

<a id="state-30-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Fake spinning circles that pretend processing is instant | Dishonest and frustrating. | Show real queue state. |
| Losing a user's place on refresh | Severe frustration. | Persist the queue token in session storage. |
| Jumping queue numbers randomly backward | Users lose trust in the system. | Make positions monotonic and honest. |

### STATE-30.5 Copy deck

<a id="state-30-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | You are in line |
| Body | Position 14 of 80. Estimated wait: about 45 seconds. |
| Primary action | Keep my place in line |
| Secondary action | Leave queue |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-30.6 Visual specification

<a id="state-30-6-visual-specification"></a>

A queue icon, a large position number, a wait estimate, and a clear stay or leave action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-30.7 Accessibility requirements

<a id="state-30-7-accessibility-requirements"></a>

- Position and wait are announced on change, not every second.
- The stay and leave actions are keyboard reachable.
- The queue status page is refresh-safe.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-30.8 Implementation notes

<a id="state-30-8-implementation-notes"></a>

1. Issue a queue token stored in session storage.

2. Subscribe to queue updates over WebSocket or polling.

3. Compute an honest estimate from throughput.

4. Persist position across reloads.

5. Provide a clear leave action.

```ts
sessionStorage.setItem('queueToken', token);
socket.emit('queue:join', { token });
socket.on('queue:update', ({ position, eta }) => {
  setQueue({ position, eta });
});
```

### STATE-30.9 Edge cases and failure modes

<a id="state-30-9-edge-cases-and-failure-modes"></a>

- Queue times can grow faster than estimates; update honestly.

- Abandoned tokens should expire.

- Some queues are priority-based; disclose the policy.

- Mobile backgrounding can drop the connection.

### STATE-30.10 QA test matrix

<a id="state-30-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the position real?
- [ ] Is the wait estimate honest?
- [ ] Does position survive refresh?
- [ ] Is there a leave action?
- [ ] Does the position ever move backward?
- [ ] Are updates announced appropriately?

| Test | Pass criterion |
| --- | --- |
| Refresh test | Position survives a reload. |
| Estimate test | The estimate is within a reasonable tolerance. |
| Leave test | Leaving removes the token. |
| Monotonic test | The position never moves backward. |

### STATE-30.11 Metrics

<a id="state-30-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-14 | Wait time and abandonment. |
| M-13 | Completion after queueing. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-30.12 Platform adaptations

<a id="state-30-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Queue page with live position. |
| mobile | Native queue state with push notification. |
| ai | Queue position and token streaming when ready. |

### STATE-30.13 Cross-references

<a id="state-30-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-29"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-09 | Law | Tesler's Law |
| LAW-35 | Law | Hyrum's Law |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-01 | Law | Jakob's Law |

#### Related states

<a id="related-states-29"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-21 | UI state | Background Processing |
| STATE-41 | UI state | Streaming Partial Output |

#### Related production controls

<a id="related-production-controls-69"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-023 | Production control | Queues |
| PR-096 | Production control | Streaming |
| PR-020 | Production control | Timeouts |
| PR-024 | Production control | Background Jobs |
| PR-030 | Production control | Autoscaling |
| PR-099 | Production control | Hallucination Checks |

### STATE-30.14 Content design notes

<a id="state-30-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Waiting in Queue' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-30.15 Design review questions

<a id="state-30-15-design-review-questions"></a>

- Can a first-time user explain what waiting in queue means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-30.16 Definition of done

<a id="state-30-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-30.17 Copy variants

<a id="state-30-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | You are in line |
| Guided | The user needs a next step. | Position 14 of 80. Estimated wait: about 45 seconds. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-30.18 Visual states matrix

<a id="state-30-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-30.19 Analytics events

<a id="state-30-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-30_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-30_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-30_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-30_error | The state fails to render | error_code, component | Measure defects |
| state-30_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-30.20 Accessibility acceptance criteria

<a id="state-30-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-30.21 Localization notes

<a id="state-30-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-30.22 Common questions

<a id="state-30-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Waiting in Queue, follow the visual specification in section STATE-30.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-31 - Old Data State

<a id="state-31"></a>

| Field | Value |
| --- | --- |
| ID | STATE-31 |
| Group | Data freshness and connectivity |
| Purpose | Indicate when displayed metrics are cached and offer an easy refresh. |
| Primary tags | data, sync, trust, offline |
| Order in volume | 31 of 45 |

> **Purpose**
>
> Indicate when displayed metrics are cached and offer an easy refresh.

### STATE-31.1 When this state appears

<a id="state-31-1-when-this-state-appears"></a>

Cached analytics dashboards, financial rates, or offline read copies.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-31.2 Anatomy

<a id="state-31-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Plain cache timestamp | States exactly when data was last retrieved. |
| Manual refresh button | An obvious action to pull fresh data. |
| Critical data warning | Highlights stale data if it affects decisions. |

### STATE-31.3 What to show

<a id="state-31-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A visible last-updated timestamp | Users know how fresh the data is. |
| A one-tap refresh | Users can get current data when needed. |
| A warning when staleness matters | Prevents decisions based on old numbers. |

### STATE-31.4 What to avoid

<a id="state-31-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Presenting stale metrics as real-time truth | Users make wrong decisions. | Label cached data clearly. |
| Hiding timestamps in deep settings | Users cannot find freshness information. | Show it next to the data. |
| Disabling refresh when users need fresh data | Users are stuck with stale values. | Keep refresh available. |

### STATE-31.5 Copy deck

<a id="state-31-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Revenue stats |
| Body | Cached 25 minutes ago. Tap refresh to fetch real-time numbers. |
| Primary action | Refresh numbers now |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-31.6 Visual specification

<a id="state-31-6-visual-specification"></a>

A subtle amber 'cached 25 minutes ago' badge above the metric, a refresh icon, and a clear refresh action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-31.7 Accessibility requirements

<a id="state-31-7-accessibility-requirements"></a>

- The timestamp is readable in text.
- Refresh is keyboard reachable.
- A refresh is announced when it completes.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-31.8 Implementation notes

<a id="state-31-8-implementation-notes"></a>

1. Record the fetch timestamp for every cached response.

2. Display it next to the data.

3. Add a manual refresh that bypasses the cache.

4. Show a stronger warning for stale financial data.

5. Update the timestamp on refresh.

```tsx
const { data, updatedAt, refetch } = useQuery({
  queryKey: ['revenue'],
  staleTime: 5 * 60 * 1000,
});

return <MetricCard value={data.total} updatedAt={updatedAt} onRefresh={refetch} />;
```

### STATE-31.9 Edge cases and failure modes

<a id="state-31-9-edge-cases-and-failure-modes"></a>

- Some data is inherently delayed; label the delay rather than the cache.

- Real-time feeds should show live indicators instead of timestamps.

- Offline copies may be much older; show the actual age.

- Refresh can be expensive; rate-limit it.

### STATE-31.10 QA test matrix

<a id="state-31-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the timestamp visible?
- [ ] Is refresh available?
- [ ] Does refresh update the timestamp?
- [ ] Is stale financial data highlighted?
- [ ] Is the age accurate offline?
- [ ] Is refresh rate-limited?

| Test | Pass criterion |
| --- | --- |
| Refresh test | Refreshing updates both data and timestamp. |
| Age test | The displayed age is accurate. |
| Warning test | Stale financial data is highlighted. |
| Offline test | Cached data is readable offline. |

### STATE-31.11 Metrics

<a id="state-31-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Recovery after stale-data refresh. |
| M-25 | Questions about data freshness. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-31.12 Platform adaptations

<a id="state-31-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Inline timestamp and refresh. |
| mobile | Pull-to-refresh with a timestamp. |
| ai | Show the retrieval date of cited sources. |

### STATE-31.13 Cross-references

<a id="state-31-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-30"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-05 | Law | Postel's Law |
| LAW-01 | Law | Jakob's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-09 | Law | Tesler's Law |

#### Related states

<a id="related-states-30"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-11 | UI state | Offline State |
| STATE-32 | UI state | Sync State |
| STATE-45 | UI state | Background Refresh (Pull-to-Refresh) |

#### Related production controls

<a id="related-production-controls-70"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-016 | Production control | Caching |
| PR-017 | Production control | Cache Invalidation |
| PR-031 | Production control | CDN |
| PR-036 | Production control | Uptime Monitoring |
| PR-001 | Production control | Indexes |
| PR-002 | Production control | N+1 Queries |

### STATE-31.14 Content design notes

<a id="state-31-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Old Data State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-31.15 Design review questions

<a id="state-31-15-design-review-questions"></a>

- Can a first-time user explain what old data state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-31.16 Definition of done

<a id="state-31-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-31.17 Copy variants

<a id="state-31-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Revenue stats |
| Guided | The user needs a next step. | Cached 25 minutes ago. Tap refresh to fetch real-time numbers. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-31.18 Visual states matrix

<a id="state-31-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-31.19 Analytics events

<a id="state-31-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-31_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-31_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-31_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-31_error | The state fails to render | error_code, component | Measure defects |
| state-31_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-31.20 Accessibility acceptance criteria

<a id="state-31-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-31.21 Localization notes

<a id="state-31-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-31.22 Common questions

<a id="state-31-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Old Data State, follow the visual specification in section STATE-31.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-32 - Sync State

<a id="state-32"></a>

| Field | Value |
| --- | --- |
| ID | STATE-32 |
| Group | Data freshness and connectivity |
| Purpose | Make cloud synchronization transparent, continuous, and reliable. |
| Primary tags | sync, offline, data, safety |
| Order in volume | 32 of 45 |

> **Purpose**
>
> Make cloud synchronization transparent, continuous, and reliable.

### STATE-32.1 When this state appears

<a id="state-32-1-when-this-state-appears"></a>

Note-taking apps, collaborative boards, and auto-saving cloud documents.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-32.2 Anatomy

<a id="state-32-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Continuous status icon | A cloud icon showing syncing, synced, or error. |
| Cloud versus local distinction | Distinguishes local save from remote sync. |
| Direct retry button | Allows immediate re-sync if sync drops. |

### STATE-32.3 What to show

<a id="state-32-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A persistent sync indicator | Users always know whether their work is safe. |
| A clear distinction between local and cloud save | Users understand what 'saved' means. |
| A retry action on failure | Users can recover without losing work. |

### STATE-32.4 What to avoid

<a id="state-32-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Claiming 'Saved' when local edits have not reached the server | Users lose work on device failure. | Distinguish local from cloud state. |
| Blocking typing while sync takes place | Interrupts flow. | Sync in the background. |
| Silently discarding edits when sync fails | Data loss. | Preserve local edits and retry. |

### STATE-32.5 Copy deck

<a id="state-32-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Cloud sync |
| Body | Syncing 2 edits. All changes are stored on this device until they reach the cloud. |
| Primary action | Sync now |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-32.6 Visual specification

<a id="state-32-6-visual-specification"></a>

A cloud icon with three states, a one-line status, and a retry action on error.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-32.7 Accessibility requirements

<a id="state-32-7-accessibility-requirements"></a>

- Sync status changes are announced politely.
- The retry action is keyboard reachable.
- Status is conveyed with text and icon, not color alone.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-32.8 Implementation notes

<a id="state-32-8-implementation-notes"></a>

1. Write to a local database first.

2. Queue changes for sync with monotonically increasing version.

3. Expose sync status as a state machine.

4. Retry with backoff and preserve local edits.

5. Detect and resolve conflicts.

```ts
type SyncStatus = 'syncing' | 'synced' | 'error';

async function sync() {
  setStatus('syncing');
  try {
    await flushQueue();
    setStatus('synced');
  } catch {
    setStatus('error');
  }
}
```

### STATE-32.9 Edge cases and failure modes

<a id="state-32-9-edge-cases-and-failure-modes"></a>

- Sync can fail for long periods; show the age of unsynced edits.

- Large attachments may sync separately.

- Account switches require clearing local state.

- Battery and network constraints may delay sync.

### STATE-32.10 QA test matrix

<a id="state-32-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is local save distinguished from cloud sync?
- [ ] Can users keep typing during sync?
- [ ] Are edits preserved on failure?
- [ ] Is sync status announced?
- [ ] Can users retry manually?
- [ ] Are conflicts handled?

| Test | Pass criterion |
| --- | --- |
| Offline edit test | Edits persist and sync later. |
| Status test | The icon matches actual sync state. |
| Conflict test | Conflicts are surfaced and resolvable. |
| Account switch test | Local data is cleared appropriately. |

### STATE-32.11 Metrics

<a id="state-32-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Sync recovery rate. |
| M-03 | Data-loss incidents. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-32.12 Platform adaptations

<a id="state-32-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Cloud icon with status. |
| mobile | Sync banner and background sync. |
| ai | Show whether the conversation is saved. |

### STATE-32.13 Cross-references

<a id="state-32-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-31"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-05 | Law | Postel's Law |
| LAW-25 | Law | Gestalt Uniform Connectedness |
| LAW-35 | Law | Hyrum's Law |
| LAW-37 | Law | Conway's Law |
| LAW-02 | Law | Fitts's Law |

#### Related states

<a id="related-states-31"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-11 | UI state | Offline State |
| STATE-12 | UI state | Reconnecting State |
| STATE-19 | UI state | Conflict State |

#### Related production controls

<a id="related-production-controls-71"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-017 | Production control | Cache Invalidation |
| PR-016 | Production control | Caching |
| PR-031 | Production control | CDN |
| PR-036 | Production control | Uptime Monitoring |
| PR-005 | Production control | Migration Rollbacks |
| PR-006 | Production control | Backups |

### STATE-32.14 Content design notes

<a id="state-32-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Sync State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-32.15 Design review questions

<a id="state-32-15-design-review-questions"></a>

- Can a first-time user explain what sync state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-32.16 Definition of done

<a id="state-32-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-32.17 Copy variants

<a id="state-32-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Cloud sync |
| Guided | The user needs a next step. | Syncing 2 edits. All changes are stored on this device until they reach the cloud. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-32.18 Visual states matrix

<a id="state-32-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-32.19 Analytics events

<a id="state-32-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-32_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-32_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-32_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-32_error | The state fails to render | error_code, component | Measure defects |
| state-32_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-32.20 Accessibility acceptance criteria

<a id="state-32-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-32.21 Localization notes

<a id="state-32-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-32.22 Common questions

<a id="state-32-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Sync State, follow the visual specification in section STATE-32.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-33 - Multi-Step Form

<a id="state-33"></a>

| Field | Value |
| --- | --- |
| ID | STATE-33 |
| Group | Mutation in progress |
| Purpose | Show clear progress and preserve entered data across every step. |
| Primary tags | forms, motivation, recovery, onboarding |
| Order in volume | 33 of 45 |

> **Purpose**
>
> Show clear progress and preserve entered data across every step.

### STATE-33.1 When this state appears

<a id="state-33-1-when-this-state-appears"></a>

Long workflows such as loan applications, onboarding, or checkout wizards.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-33.2 Anatomy

<a id="state-33-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Numbered progress indicator | Shows the current step, total steps, and upcoming stages. |
| Safe Back button | Allows revisiting earlier steps without wiping answers. |
| Per-step auto-save | Confirms each completed step is stored immediately. |

### STATE-33.3 What to show

<a id="state-33-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A visible step indicator | Users know where they are and what remains. |
| A back path that preserves answers | Users can correct mistakes without losing work. |
| An autosave indicator | Users trust that they can leave and return. |

### STATE-33.4 What to avoid

<a id="state-33-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Resetting previous answers when the user taps Back | Data loss and frustration. | Persist state across steps. |
| Hiding how many steps remain | Users cannot judge the effort. | Show the total and current step. |
| Forcing completion in one sitting | Users abandon. | Auto-save and allow resumption. |

### STATE-33.5 Copy deck

<a id="state-33-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Step 2 of 4 |
| Body | Business details. Your progress is saved automatically. |
| Primary action | Save and continue to step 3 |
| Secondary action | Back to step 1 |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-33.6 Visual specification

<a id="state-33-6-visual-specification"></a>

A numbered stepper, a save indicator, one primary continue action, and a low-emphasis back action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-33.7 Accessibility requirements

<a id="state-33-7-accessibility-requirements"></a>

- The stepper uses an ordered list or aria-current.
- Progress is announced when steps change.
- Back and continue are keyboard reachable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-33.8 Implementation notes

<a id="state-33-8-implementation-notes"></a>

1. Model the form as a state machine with validation per step.

2. Persist values after every change.

3. Allow forward and backward navigation.

4. Validate before advancing and show inline errors.

5. Submit only at the final step.

```ts
const [step, setStep] = useState(0);
const [values, setValues] = useState(initialValues);

useEffect(() => {
  localStorage.setItem('application', JSON.stringify(values));
}, [values]);
```

### STATE-33.9 Edge cases and failure modes

<a id="state-33-9-edge-cases-and-failure-modes"></a>

- Some steps are optional and should be skippable.

- Conditional steps change the total; update the indicator.

- Returning users should resume at the last incomplete step.

- Long forms may need a review step before submission.

### STATE-33.10 QA test matrix

<a id="state-33-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does back preserve all values?
- [ ] Is progress saved per step?
- [ ] Is the step count visible?
- [ ] Can users resume later?
- [ ] Are optional steps handled?
- [ ] Is the stepper accessible?

| Test | Pass criterion |
| --- | --- |
| Back test | Going back preserves all values. |
| Resume test | A returning user resumes at the right step. |
| Conditional test | Optional steps update the indicator. |
| Validation test | Errors block advancing only for the current step. |

### STATE-33.11 Metrics

<a id="state-33-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-12 | Step-level abandonment. |
| M-01 | Completion rate. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-33.12 Platform adaptations

<a id="state-33-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Stepper with per-step URLs. |
| mobile | Full-screen steps with progress. |
| ai | Multi-turn clarification with saved context. |

### STATE-33.13 Cross-references

<a id="state-33-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-32"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-06 | Law | Peak-End Rule |
| LAW-15 | Law | Paradox of the Active User |
| LAW-18 | Law | Flow |
| LAW-03 | Law | Hick's Law |

#### Related states

<a id="related-states-32"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-14 | UI state | Unsaved Changes |
| STATE-13 | UI state | Session Expired |

#### Related production controls

<a id="related-production-controls-72"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-008 | Production control | Transactions |
| PR-022 | Production control | Idempotency |
| PR-027 | Production control | Webhooks |
| PR-034 | Production control | Error Tracking |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |

### STATE-33.14 Content design notes

<a id="state-33-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Multi-Step Form' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-33.15 Design review questions

<a id="state-33-15-design-review-questions"></a>

- Can a first-time user explain what multi-step form means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-33.16 Definition of done

<a id="state-33-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-33.17 Copy variants

<a id="state-33-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Step 2 of 4 |
| Guided | The user needs a next step. | Business details. Your progress is saved automatically. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-33.18 Visual states matrix

<a id="state-33-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-33.19 Analytics events

<a id="state-33-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-33_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-33_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-33_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-33_error | The state fails to render | error_code, component | Measure defects |
| state-33_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-33.20 Accessibility acceptance criteria

<a id="state-33-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-33.21 Localization notes

<a id="state-33-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-33.22 Common questions

<a id="state-33-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Multi-Step Form, follow the visual specification in section STATE-33.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-34 - Accessibility State

<a id="state-34"></a>

| Field | Value |
| --- | --- |
| ID | STATE-34 |
| Group | Policy and lifecycle |
| Purpose | Ensure clean readability, strong contrast, and full keyboard control. |
| Primary tags | accessibility, content, desktop, mobile |
| Order in volume | 34 of 45 |

> **Purpose**
>
> Ensure clean readability, strong contrast, and full keyboard control.

### STATE-34.1 When this state appears

<a id="state-34-1-when-this-state-appears"></a>

Meeting WCAG accessibility standards for screen readers, keyboard, and contrast.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-34.2 Anatomy

<a id="state-34-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| High contrast colors | At least a 4.5:1 text-to-background ratio for AA. |
| Large tap targets | At least 44 x 44 pt or 48 x 48 dp. |
| Descriptive screen reader labels | Full accessible names for every control. |

### STATE-34.3 What to show

<a id="state-34-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| Readable contrast in all themes | Users with low vision can read. |
| Adequate target sizes | Users with motor impairments can operate controls. |
| Descriptive labels for icon-only controls | Screen reader users understand the action. |

### STATE-34.4 What to avoid

<a id="state-34-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Light gray text on white | Fails contrast and strains reading. | Use at least 4.5:1 for body text. |
| Icon-only buttons with no accessible name | Screen readers announce nothing useful. | Add aria-label or visually hidden text. |
| Trapping keyboard focus inside popups | Users cannot escape. | Use a proper focus trap with Escape. |

### STATE-34.5 Copy deck

<a id="state-34-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Accessibility checks |
| Body | Contrast 4.8:1, touch target 48 px, all controls labeled. |
| Primary action | Accessible button |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-34.6 Visual specification

<a id="state-34-6-visual-specification"></a>

A contrast checker, a large touch target, and a visible focus ring.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-34.7 Accessibility requirements

<a id="state-34-7-accessibility-requirements"></a>

- All content is readable at 200% zoom.
- All functionality is keyboard operable.
- Focus is visible and logical.
- Status is conveyed without color alone.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-34.8 Implementation notes

<a id="state-34-8-implementation-notes"></a>

1. Use semantic HTML and native controls where possible.

2. Associate labels with inputs.

3. Add accessible names to icon buttons.

4. Ensure 4.5:1 contrast for text.

5. Test with a screen reader and keyboard only.

```tsx
<button aria-label="Delete project" className="icon-button">
  <TrashIcon aria-hidden="true" />
</button>
```

### STATE-34.9 Edge cases and failure modes

<a id="state-34-9-edge-cases-and-failure-modes"></a>

- Some custom widgets require ARIA patterns; prefer native controls.

- Third-party components may not be accessible.

- Localization can change contrast and label length.

- Cognitive accessibility requires plain language and predictable behavior.

### STATE-34.10 QA test matrix

<a id="state-34-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is contrast at least 4.5:1?
- [ ] Are targets at least 44 x 44?
- [ ] Do icon buttons have accessible names?
- [ ] Is all functionality keyboard operable?
- [ ] Does content reflow at 200% zoom?
- [ ] Was a screen reader test performed?

| Test | Pass criterion |
| --- | --- |
| Keyboard test | All functionality works without a mouse. |
| Screen reader test | Every control is announced meaningfully. |
| Zoom test | Content reflows at 200% zoom. |
| Contrast test | Text meets 4.5:1. |

### STATE-34.11 Metrics

<a id="state-34-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-21 | WCAG conformance. |
| M-01 | Task completion for assistive tech users. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-34.12 Platform adaptations

<a id="state-34-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Semantic HTML and ARIA. |
| mobile | Native accessibility APIs. |
| ai | Described output and accessible controls. |

### STATE-34.13 Cross-references

<a id="state-34-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-33"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-02 | Law | Fitts's Law |
| LAW-24 | Law | Gestalt Figure/Ground |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-20 | Law | Gestalt Similarity |
| LAW-22 | Law | Gestalt Continuity |
| LAW-23 | Law | Gestalt Common Region |

#### Related states

<a id="related-states-33"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-09 | UI state | Validation State |

#### Related production controls

<a id="related-production-controls-73"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-035 | Production control | Structured Logs |
| PR-041 | Production control | Status Page |
| PR-061 | Production control | Dependency Updates |
| PR-075 | Production control | SSL Renewal |
| PR-089 | Production control | Accessibility |
| PR-032 | Production control | Image Optimization |

### STATE-34.14 Content design notes

<a id="state-34-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Accessibility State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-34.15 Design review questions

<a id="state-34-15-design-review-questions"></a>

- Can a first-time user explain what accessibility state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-34.16 Definition of done

<a id="state-34-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-34.17 Copy variants

<a id="state-34-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Accessibility checks |
| Guided | The user needs a next step. | Contrast 4.8:1, touch target 48 px, all controls labeled. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-34.18 Visual states matrix

<a id="state-34-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-34.19 Analytics events

<a id="state-34-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-34_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-34_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-34_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-34_error | The state fails to render | error_code, component | Measure defects |
| state-34_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-34.20 Accessibility acceptance criteria

<a id="state-34-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-34.21 Localization notes

<a id="state-34-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-34.22 Common questions

<a id="state-34-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Accessibility State, follow the visual specification in section STATE-34.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-35 - Update Required

<a id="state-35"></a>

| Field | Value |
| --- | --- |
| ID | STATE-35 |
| Group | Policy and lifecycle |
| Purpose | Guide users smoothly to the app store for mandatory version upgrades. |
| Primary tags | mobile, safety, trust, process |
| Order in volume | 35 of 45 |

> **Purpose**
>
> Guide users smoothly to the app store for mandatory version upgrades.

### STATE-35.1 When this state appears

<a id="state-35-1-when-this-state-appears"></a>

Breaking API deprecations, database schema changes, or critical security patches.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-35.2 Anatomy

<a id="state-35-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Transparent upgrade reason | Explains why the update is required. |
| Direct app store link | One tap opens the store page. |
| Version and release highlights | Shows the version number and improvements. |

### STATE-35.3 What to show

<a id="state-35-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A specific reason for the requirement | Users understand why they must update. |
| A direct link to the store | Removes navigation friction. |
| Release highlights | Users see the value of updating. |

### STATE-35.4 What to avoid

<a id="state-35-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Letting the app crash without an update explanation | Users blame the app. | Show a clear update gate. |
| Trapping users on a broken screen with no store link | Users cannot recover. | Provide the direct link. |
| Treating optional updates as mandatory | User resentment. | Differentiate optional from required. |

### STATE-35.5 Copy deck

<a id="state-35-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Update required |
| Body | Version 2.4 contains critical security updates. Please update to keep using the app. |
| Primary action | Update on App Store |
| Secondary action | Read release notes |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-35.6 Visual specification

<a id="state-35-6-visual-specification"></a>

A lock or update icon, a specific reason, a version number, a store button, and a release-notes link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-35.7 Accessibility requirements

<a id="state-35-7-accessibility-requirements"></a>

- The update gate is announced.
- The store link is keyboard reachable.
- The reason is readable in plain language.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-35.8 Implementation notes

<a id="state-35-8-implementation-notes"></a>

1. Check the minimum supported version from the server.

2. Show a blocking screen with a reason and store link.

3. Keep the gate non-bypassable for unsupported clients.

4. Provide release notes.

5. Monitor update adoption.

```ts
if (serverMinVersion > appVersion) {
  return (
    <UpdateGate
      reason="Version 2.4 contains critical security updates."
      storeUrl={platform === 'ios' ? appStoreUrl : playStoreUrl}
    />
  );
}
```

### STATE-35.9 Edge cases and failure modes

<a id="state-35-9-edge-cases-and-failure-modes"></a>

- Enterprise-managed devices may not allow immediate updates.

- Some users cannot update immediately; provide a grace period where safe.

- Store review delays can leave users stuck; communicate timelines.

- Web apps should show a browser-support message instead.

### STATE-35.10 QA test matrix

<a id="state-35-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the reason specific?
- [ ] Does the store link open directly?
- [ ] Is the version shown?
- [ ] Are release notes available?
- [ ] Is the gate announced?
- [ ] Is there a grace period where appropriate?

| Test | Pass criterion |
| --- | --- |
| Store link test | The link opens the correct store page. |
| Reason test | The explanation is specific. |
| Grace test | A grace period is applied where safe. |
| Accessibility test | The gate is usable. |

### STATE-35.11 Metrics

<a id="state-35-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-06 | Update adoption. |
| M-03 | Crashes from unsupported clients. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-35.12 Platform adaptations

<a id="state-35-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Browser support banner. |
| mobile | Native update gate. |
| ai | Client version requirement message. |

### STATE-35.13 Cross-references

<a id="state-35-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-34"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-02 | Law | Fitts's Law |
| LAW-21 | Law | Gestalt Closure |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-40 | Law | Mere Exposure Effect |
| LAW-09 | Law | Tesler's Law |

#### Related states

<a id="related-states-34"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-23 | UI state | Maintenance State |

#### Related production controls

<a id="related-production-controls-74"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-041 | Production control | Status Page |
| PR-061 | Production control | Dependency Updates |
| PR-075 | Production control | SSL Renewal |
| PR-035 | Production control | Structured Logs |
| PR-033 | Production control | Bundle Size |
| PR-032 | Production control | Image Optimization |

### STATE-35.14 Content design notes

<a id="state-35-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Update Required' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-35.15 Design review questions

<a id="state-35-15-design-review-questions"></a>

- Can a first-time user explain what update required means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-35.16 Definition of done

<a id="state-35-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-35.17 Copy variants

<a id="state-35-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Update required |
| Guided | The user needs a next step. | Version 2.4 contains critical security updates. Please update to keep using the app. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-35.18 Visual states matrix

<a id="state-35-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-35.19 Analytics events

<a id="state-35-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-35_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-35_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-35_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-35_error | The state fails to render | error_code, component | Measure defects |
| state-35_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-35.20 Accessibility acceptance criteria

<a id="state-35-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-35.21 Localization notes

<a id="state-35-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-35.22 Common questions

<a id="state-35-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Update Required, follow the visual specification in section STATE-35.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

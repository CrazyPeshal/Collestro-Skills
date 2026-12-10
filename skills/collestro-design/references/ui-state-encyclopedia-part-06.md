# Volume 3 - UI State Encyclopedia (Part 6 of 7)

## STATE-36 - Deferred Deep Link

<a id="state-36"></a>

| Field | Value |
| --- | --- |
| ID | STATE-36 |
| Group | Extended patterns |
| Purpose | Deliver a user to the content they opened before login or onboarding, without losing intent. |
| Primary tags | auth, onboarding, navigation, recovery |
| Order in volume | 36 of 45 |

> **Purpose**
>
> Deliver a user to the content they opened before login or onboarding, without losing intent.

### STATE-36.1 When this state appears

<a id="state-36-1-when-this-state-appears"></a>

A user taps a shared link to a private record while signed out or on a new device.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-36.2 Anatomy

<a id="state-36-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Intent capture | Stores the destination before authentication. |
| Minimal interruption | Asks only for what is required to proceed. |
| Seamless resume | Redirects to the original destination after authentication. |

### STATE-36.3 What to show

<a id="state-36-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A sign-in prompt that names the destination | Users understand why they are signing in. |
| The original URL preserved | Users arrive where they intended. |
| A fallback if the destination no longer exists | Users are not stranded. |

### STATE-36.4 What to avoid

<a id="state-36-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Redirecting to the home page after login | Users lose their intent and must navigate again. | Preserve and restore the destination. |
| Asking for unnecessary profile information before showing content | Friction before value. | Ask only for what access requires. |
| Dropping the destination on session expiry | Users restart the journey. | Persist it across re-authentication. |

### STATE-36.5 Copy deck

<a id="state-36-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Sign in to continue |
| Body | Sign in to view the shared project 'Launch Plan'. |
| Primary action | Sign in |
| Secondary action | Create account |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-36.6 Visual specification

<a id="state-36-6-visual-specification"></a>

A sign-in card naming the destination, with the original path preserved and restored after authentication.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-36.7 Accessibility requirements

<a id="state-36-7-accessibility-requirements"></a>

- The prompt explains what will happen after sign-in.
- Focus moves to the sign-in form.
- The destination is restored without a flash of the wrong page.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-36.8 Implementation notes

<a id="state-36-8-implementation-notes"></a>

1. Capture the full destination URL before redirecting to auth.

2. Store it in session storage or a signed parameter.

3. After auth, validate the destination and redirect.

4. If the destination is gone, show a clear fallback.

5. Avoid open redirects by validating the URL.

```ts
const destination = router.asPath;
sessionStorage.setItem('postAuthRedirect', destination);
router.push(`/login?next=${encodeURIComponent(destination)}`);

// after login
const next = sessionStorage.getItem('postAuthRedirect');
router.replace(isSafeRedirect(next) ? next : '/dashboard');
```

### STATE-36.9 Edge cases and failure modes

<a id="state-36-9-edge-cases-and-failure-modes"></a>

- Magic links and OAuth callbacks need careful state handling.

- Some destinations require onboarding steps first.

- Expired invitations need a distinct state.

- Deep links into native apps need universal links.

### STATE-36.10 QA test matrix

<a id="state-36-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the destination captured before auth?
- [ ] Does login return to the original page?
- [ ] Is the redirect validated against open redirects?
- [ ] Is there a fallback if the destination is gone?
- [ ] Is the prompt specific?
- [ ] Does onboarding preserve the destination?

| Test | Pass criterion |
| --- | --- |
| Resume test | After login, the user lands on the original record. |
| Expiry test | An expired link shows a clear state. |
| Security test | Open redirects are blocked. |
| Onboarding test | Necessary onboarding is completed without losing the destination. |

### STATE-36.11 Metrics

<a id="state-36-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-01 | Post-login completion of the intended task. |
| M-04 | Conversion from shared links. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-36.12 Platform adaptations

<a id="state-36-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Return URL with validation. |
| mobile | Universal links with deferred deep linking. |
| ai | Restore the conversation context after sign-in. |

### STATE-36.13 Cross-references

<a id="state-36-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-35"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-15 | Law | Paradox of the Active User |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-18 | Law | Flow |
| LAW-01 | Law | Jakob's Law |

#### Related states

<a id="related-states-35"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-13 | UI state | Session Expired |
| STATE-24 | UI state | First-Time User |
| STATE-06 | UI state | Permission Denied |

#### Related production controls

<a id="related-production-controls-75"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-038 | Production control | Health Checks |
| PR-083 | Production control | Usage Limits |
| PR-092 | Production control | Token Costs |
| PR-097 | Production control | Provider Rate Limits |
| PR-011 | Production control | Unique Constraints |
| PR-051 | Production control | CSRF |

### STATE-36.14 Content design notes

<a id="state-36-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Deferred Deep Link' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-36.15 Design review questions

<a id="state-36-15-design-review-questions"></a>

- Can a first-time user explain what deferred deep link means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-36.16 Definition of done

<a id="state-36-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-36.17 Copy variants

<a id="state-36-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Sign in to continue |
| Guided | The user needs a next step. | Sign in to view the shared project 'Launch Plan'. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-36.18 Visual states matrix

<a id="state-36-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-36.19 Analytics events

<a id="state-36-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-36_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-36_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-36_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-36_error | The state fails to render | error_code, component | Measure defects |
| state-36_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-36.20 Accessibility acceptance criteria

<a id="state-36-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-36.21 Localization notes

<a id="state-36-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-36.22 Common questions

<a id="state-36-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Deferred Deep Link, follow the visual specification in section STATE-36.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-37 - OS Permission Primer

<a id="state-37"></a>

| Field | Value |
| --- | --- |
| ID | STATE-37 |
| Group | Extended patterns |
| Purpose | Explain why an operating system permission is needed before the system prompt appears. |
| Primary tags | mobile, auth, onboarding, trust |
| Order in volume | 37 of 45 |

> **Purpose**
>
> Explain why an operating system permission is needed before the system prompt appears.

### STATE-37.1 When this state appears

<a id="state-37-1-when-this-state-appears"></a>

The app needs camera, location, contacts, notifications, or microphone access.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-37.2 Anatomy

<a id="state-37-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Value explanation | Explains the benefit before the system prompt. |
| Contextual timing | Asks at the moment of use, not at launch. |
| Recovery path | Helps users enable the permission later if they deny it. |

### STATE-37.3 What to show

<a id="state-37-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear statement of what the permission enables | Users can make an informed choice. |
| The request at the moment of need | Context improves acceptance. |
| A path to settings after denial | Users can recover without reinstalling. |

### STATE-37.4 What to avoid

<a id="state-37-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Requesting all permissions at first launch | Users deny everything and never return. | Ask in context. |
| Explaining nothing before the system prompt | Users deny out of caution. | Show a primer first. |
| Dead-ending after denial | Users cannot recover. | Link to settings with instructions. |

### STATE-37.5 Copy deck

<a id="state-37-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Allow camera access |
| Body | We use the camera to scan receipts. Photos are processed on your device and never uploaded without your action. |
| Primary action | Allow camera |
| Secondary action | Not now |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-37.6 Visual specification

<a id="state-37-6-visual-specification"></a>

A primer card with an icon, a one-sentence benefit, a primary allow action, and a secondary not-now action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-37.7 Accessibility requirements

<a id="state-37-7-accessibility-requirements"></a>

- The primer explains the permission in plain language.
- The allow and decline actions are keyboard reachable.
- The system prompt is not triggered without a user action.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-37.8 Implementation notes

<a id="state-37-8-implementation-notes"></a>

1. Show a custom primer before the system prompt.

2. Trigger the system request only after the user taps allow.

3. Handle denied and restricted states.

4. Link to OS settings for recovery.

5. Re-ask only when the user initiates the feature.

```ts
const { status, request } = useCameraPermission();

if (status === 'undetermined') {
  return <PermissionPrimer onAllow={() => request()} onDecline={close} />;
}

if (status === 'denied') {
  return <PermissionDeniedSettingsLink onOpenSettings={openSettings} />;
}
```

### STATE-37.9 Edge cases and failure modes

<a id="state-37-9-edge-cases-and-failure-modes"></a>

- Some permissions cannot be re-prompted after denial.

- Enterprise policies may block permissions.

- Location accuracy settings need separate explanation.

- Permission fatigue reduces acceptance.

### STATE-37.10 QA test matrix

<a id="state-37-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does a primer appear before the system prompt?
- [ ] Is the request triggered by a user action?
- [ ] Is the benefit specific?
- [ ] Does denial show a recovery path?
- [ ] Does the settings link work?
- [ ] Is the permission requested in context?

| Test | Pass criterion |
| --- | --- |
| Primer test | The explanation appears before the system prompt. |
| Timing test | The request appears at the moment of use. |
| Denial test | A denial shows a recovery path. |
| Settings test | The settings link opens the correct panel. |

### STATE-37.11 Metrics

<a id="state-37-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-05 | Activation after permission grant. |
| M-03 | Feature failures due to denied permissions. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-37.12 Platform adaptations

<a id="state-37-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Browser permission API with primer. |
| mobile | OS permission flow. |
| ai | Microphone permission for voice input. |

### STATE-37.13 Cross-references

<a id="state-37-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-36"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-02 | Law | Fitts's Law |
| LAW-21 | Law | Gestalt Closure |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-11 | Law | Goal-Gradient Effect |

#### Related states

<a id="related-states-36"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-24 | UI state | First-Time User |
| STATE-35 | UI state | Update Required |

#### Related production controls

<a id="related-production-controls-76"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-038 | Production control | Health Checks |
| PR-083 | Production control | Usage Limits |
| PR-092 | Production control | Token Costs |
| PR-097 | Production control | Provider Rate Limits |
| PR-032 | Production control | Image Optimization |
| PR-033 | Production control | Bundle Size |

### STATE-37.14 Content design notes

<a id="state-37-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'OS Permission Primer' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-37.15 Design review questions

<a id="state-37-15-design-review-questions"></a>

- Can a first-time user explain what os permission primer means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-37.16 Definition of done

<a id="state-37-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-37.17 Copy variants

<a id="state-37-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Allow camera access |
| Guided | The user needs a next step. | We use the camera to scan receipts. Photos are processed on your device and never uploaded without your action. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-37.18 Visual states matrix

<a id="state-37-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-37.19 Analytics events

<a id="state-37-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-37_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-37_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-37_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-37_error | The state fails to render | error_code, component | Measure defects |
| state-37_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-37.20 Accessibility acceptance criteria

<a id="state-37-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-37.21 Localization notes

<a id="state-37-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-37.22 Common questions

<a id="state-37-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For OS Permission Primer, follow the visual specification in section STATE-37.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-38 - Quota / Credit Exhausted

<a id="state-38"></a>

| Field | Value |
| --- | --- |
| ID | STATE-38 |
| Group | Extended patterns |
| Purpose | Explain that a usage limit has been reached and provide a clear path forward. |
| Primary tags | payments, growth, trust, ai |
| Order in volume | 38 of 45 |

> **Purpose**
>
> Explain that a usage limit has been reached and provide a clear path forward.

### STATE-38.1 When this state appears

<a id="state-38-1-when-this-state-appears"></a>

A free plan limit, API quota, credit balance, or seat limit is exhausted.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-38.2 Anatomy

<a id="state-38-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Exact usage and limit | Shows what was consumed and what remains. |
| Reset or upgrade path | Tells users when access returns or how to increase it. |
| Preserved access to existing data | Users do not lose what they already created. |

### STATE-38.3 What to show

<a id="state-38-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A specific usage summary | Users understand the limit. |
| A clear next step | Users know how to regain access. |
| Read-only access to existing work | Data is not held hostage. |

### STATE-38.4 What to avoid

<a id="state-38-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Blocking users without explanation | Users do not know why. | Show the limit and the path. |
| Deleting data when a quota is exceeded | Severe trust damage. | Preserve data and restrict new usage. |
| Hiding the reset date | Users cannot plan. | Show when access returns. |

### STATE-38.5 Copy deck

<a id="state-38-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Monthly limit reached |
| Body | You have used 1,000 of 1,000 AI credits this month. Your existing projects are safe and read-only. |
| Primary action | Upgrade plan |
| Secondary action | Wait until January 1 |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-38.6 Visual specification

<a id="state-38-6-visual-specification"></a>

A usage bar, the exact numbers, a reset date, and an upgrade action with a secondary wait option.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-38.7 Accessibility requirements

<a id="state-38-7-accessibility-requirements"></a>

- The limit and usage are announced.
- Both actions are keyboard reachable.
- The reset date is readable in text.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-38.8 Implementation notes

<a id="state-38-8-implementation-notes"></a>

1. Track usage against the plan limit.

2. Return a 402 or 429 with a machine-readable reason.

3. Show a quota screen with exact usage.

4. Provide upgrade and reset paths.

5. Keep existing data accessible read-only.

```ts
if (usage.creditsUsed >= plan.creditsLimit) {
  return (
    <QuotaExhausted
      used={usage.creditsUsed}
      limit={plan.creditsLimit}
      resetAt={usage.resetAt}
      onUpgrade={() => router.push('/upgrade')}
    />
  );
}
```

### STATE-38.9 Edge cases and failure modes

<a id="state-38-9-edge-cases-and-failure-modes"></a>

- Hard limits can break workflows; consider soft warnings before the cap.

- Annual and monthly quotas need different copy.

- Team seats may be managed by an administrator.

- Usage can be delayed in reporting; label the delay.

### STATE-38.10 QA test matrix

<a id="state-38-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the exact usage shown?
- [ ] Is the reset date shown?
- [ ] Is existing data preserved?
- [ ] Is the upgrade path clear?
- [ ] Is the limit enforced server-side?
- [ ] Are both actions accessible?

| Test | Pass criterion |
| --- | --- |
| Limit test | The limit is enforced accurately. |
| Data test | Existing data remains accessible. |
| Reset test | The reset date is correct. |
| Upgrade test | Upgrading restores access immediately. |

### STATE-38.11 Metrics

<a id="state-38-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-04 | Upgrade conversion from quota screens. |
| M-07 | Churn after hitting a limit. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-38.12 Platform adaptations

<a id="state-38-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Quota screen with usage details. |
| mobile | Native paywall with restore purchases. |
| ai | Credit limit message with upgrade path. |

### STATE-38.13 Cross-references

<a id="state-38-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-37"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-14 | Law | Pareto Principle |
| LAW-33 | Law | Social Proof |
| LAW-34 | Law | Goodhart's Law |
| LAW-09 | Law | Tesler's Law |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-32 | Law | Loss Aversion |

#### Related states

<a id="related-states-37"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-31 | UI state | Old Data State |
| STATE-39 | UI state | Read-Only Mode |
| STATE-29 | UI state | Too Many Requests |

#### Related production controls

<a id="related-production-controls-77"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-083 | Production control | Usage Limits |
| PR-092 | Production control | Token Costs |
| PR-097 | Production control | Provider Rate Limits |
| PR-038 | Production control | Health Checks |
| PR-078 | Production control | Failed Payments |
| PR-088 | Production control | Analytics |

### STATE-38.14 Content design notes

<a id="state-38-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Quota / Credit Exhausted' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-38.15 Design review questions

<a id="state-38-15-design-review-questions"></a>

- Can a first-time user explain what quota / credit exhausted means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-38.16 Definition of done

<a id="state-38-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-38.17 Copy variants

<a id="state-38-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Monthly limit reached |
| Guided | The user needs a next step. | You have used 1,000 of 1,000 AI credits this month. Your existing projects are safe and read-only. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-38.18 Visual states matrix

<a id="state-38-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-38.19 Analytics events

<a id="state-38-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-38_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-38_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-38_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-38_error | The state fails to render | error_code, component | Measure defects |
| state-38_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-38.20 Accessibility acceptance criteria

<a id="state-38-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-38.21 Localization notes

<a id="state-38-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-38.22 Common questions

<a id="state-38-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Quota / Credit Exhausted, follow the visual specification in section STATE-38.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-39 - Read-Only Mode

<a id="state-39"></a>

| Field | Value |
| --- | --- |
| ID | STATE-39 |
| Group | Data freshness and connectivity |
| Purpose | Preserve access to data while disabling mutations that cannot be safely performed. |
| Primary tags | payments, data, trust, safety |
| Order in volume | 39 of 45 |

> **Purpose**
>
> Preserve access to data while disabling mutations that cannot be safely performed.

### STATE-39.1 When this state appears

<a id="state-39-1-when-this-state-appears"></a>

A subscription lapse, expired trial, account suspension, or migration window.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-39.2 Anatomy

<a id="state-39-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Clear mode indicator | A persistent banner explaining why editing is disabled. |
| Preserved read access | Users can still view and export their data. |
| Path to restore access | A clear action to renew, upgrade, or resolve the issue. |

### STATE-39.3 What to show

<a id="state-39-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A visible read-only banner | Users understand why they cannot edit. |
| Export capability | Users can retrieve their data. |
| A restore action | Users can regain full access. |

### STATE-39.4 What to avoid

<a id="state-39-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Hiding why editing is disabled | Users think the app is broken. | Explain the reason. |
| Blocking export during read-only mode | Users feel trapped. | Keep export available. |
| Silently discarding attempted edits | Data loss. | Block with an explanation and preserve drafts. |

### STATE-39.5 Copy deck

<a id="state-39-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Read-only mode |
| Body | Your subscription has ended. You can view and export all data, but editing is disabled until you renew. |
| Primary action | Renew subscription |
| Secondary action | Export data |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-39.6 Visual specification

<a id="state-39-6-visual-specification"></a>

A persistent banner with a lock icon, a clear reason, a renew action, and an export link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-39.7 Accessibility requirements

<a id="state-39-7-accessibility-requirements"></a>

- The read-only mode is announced.
- Disabled controls explain why they are unavailable.
- Export and renew are keyboard reachable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-39.8 Implementation notes

<a id="state-39-8-implementation-notes"></a>

1. Compute a read-only flag from account state.

2. Disable mutation controls with explanations.

3. Keep read and export endpoints available.

4. Provide a clear restore action.

5. Preserve drafts locally.

```ts
const readOnly = account.status !== 'active';

return (
  <>
    {readOnly && <ReadOnlyBanner reason="Your subscription has ended" onRenew={renew} />}
    <Editor readOnly={readOnly} value={document} />
  </>
);
```

### STATE-39.9 Edge cases and failure modes

<a id="state-39-9-edge-cases-and-failure-modes"></a>

- Team members may have different read-only states.

- Some integrations may continue writing; decide and document.

- Migration windows may be brief; show a timer.

- Legal holds may require read-only for compliance.

### STATE-39.10 QA test matrix

<a id="state-39-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the reason for read-only mode visible?
- [ ] Is all data still viewable?
- [ ] Does export work?
- [ ] Are mutations blocked with explanations?
- [ ] Is there a restore path?
- [ ] Is the banner announced?

| Test | Pass criterion |
| --- | --- |
| Read test | All data remains viewable. |
| Edit test | Mutations are blocked with an explanation. |
| Export test | Export works. |
| Restore test | Renewing restores editing immediately. |

### STATE-39.11 Metrics

<a id="state-39-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-07 | Churn after read-only mode. |
| M-13 | Restoration after renewal. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-39.12 Platform adaptations

<a id="state-39-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Banner and disabled controls. |
| mobile | Persistent banner with paywall. |
| ai | Prompt and response limits with upgrade path. |

### STATE-39.13 Cross-references

<a id="state-39-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-38"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-32 | Law | Loss Aversion |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-05 | Law | Postel's Law |
| LAW-09 | Law | Tesler's Law |
| LAW-01 | Law | Jakob's Law |
| LAW-06 | Law | Peak-End Rule |

#### Related states

<a id="related-states-38"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-16 | UI state | Disabled State |

#### Related production controls

<a id="related-production-controls-78"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-017 | Production control | Cache Invalidation |
| PR-016 | Production control | Caching |
| PR-031 | Production control | CDN |
| PR-036 | Production control | Uptime Monitoring |
| PR-008 | Production control | Transactions |
| PR-009 | Production control | Race Conditions |

### STATE-39.14 Content design notes

<a id="state-39-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Read-Only Mode' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-39.15 Design review questions

<a id="state-39-15-design-review-questions"></a>

- Can a first-time user explain what read-only mode means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-39.16 Definition of done

<a id="state-39-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-39.17 Copy variants

<a id="state-39-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Read-only mode |
| Guided | The user needs a next step. | Your subscription has ended. You can view and export all data, but editing is disabled until you renew. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-39.18 Visual states matrix

<a id="state-39-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-39.19 Analytics events

<a id="state-39-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-39_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-39_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-39_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-39_error | The state fails to render | error_code, component | Measure defects |
| state-39_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-39.20 Accessibility acceptance criteria

<a id="state-39-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-39.21 Localization notes

<a id="state-39-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-39.22 Common questions

<a id="state-39-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Read-Only Mode, follow the visual specification in section STATE-39.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-40 - Deprecation & Sunset Notice

<a id="state-40"></a>

| Field | Value |
| --- | --- |
| ID | STATE-40 |
| Group | Policy and lifecycle |
| Purpose | Communicate the end of a feature or API with enough lead time and a migration path. |
| Primary tags | process, ai, trust, content |
| Order in volume | 40 of 45 |

> **Purpose**
>
> Communicate the end of a feature or API with enough lead time and a migration path.

### STATE-40.1 When this state appears

<a id="state-40-1-when-this-state-appears"></a>

A feature is being retired, an API version is deprecated, or a plan is discontinued.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-40.2 Anatomy

<a id="state-40-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Clear timeline | States when the change takes effect. |
| Reason and impact | Explains why and what will stop working. |
| Migration path | Provides an alternative or upgrade steps. |

### STATE-40.3 What to show

<a id="state-40-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A specific deprecation date | Users can plan. |
| The affected features and versions | Users know what to change. |
| A migration guide or replacement | Users are not stranded. |

### STATE-40.4 What to avoid

<a id="state-40-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Removing a feature without notice | Breaks user workflows. | Provide advance notice. |
| Vague 'we are improving things' language | Users cannot plan. | State exactly what changes and when. |
| No migration path | Users are forced to leave. | Provide an alternative and support. |

### STATE-40.5 Copy deck

<a id="state-40-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | API v1 is being retired |
| Body | API v1 will stop working on March 31, 2026. Migrate to v2 using the guide below. |
| Primary action | Read migration guide |
| Secondary action | Contact support |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-40.6 Visual specification

<a id="state-40-6-visual-specification"></a>

A notice banner or email with a timeline, impact, and a primary migration action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-40.7 Accessibility requirements

<a id="state-40-7-accessibility-requirements"></a>

- The notice is announced and readable.
- Dates are available in text and machine-readable formats.
- The migration link is keyboard reachable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-40.8 Implementation notes

<a id="state-40-8-implementation-notes"></a>

1. Publish a deprecation policy with minimum notice periods.

2. Notify affected users through in-app, email, and docs.

3. Provide a migration guide and tooling.

4. Monitor adoption of the replacement.

5. Provide extended support for enterprise customers.

```yaml
deprecation:
  api_version: v1
  sunset_date: 2026-03-31
  replacement: v2
  migration_guide: https://docs.example.com/migrate-v2
  contact: api-support@example.com
```

### STATE-40.9 Edge cases and failure modes

<a id="state-40-9-edge-cases-and-failure-modes"></a>

- Security fixes may require immediate removal.

- Regulated customers may need longer timelines.

- Some users never see notifications; use multiple channels.

- Deprecation can damage trust if handled abruptly.

### STATE-40.10 QA test matrix

<a id="state-40-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the sunset date specific?
- [ ] Is the impact explained?
- [ ] Is there a migration guide?
- [ ] Were users notified through multiple channels?
- [ ] Is there an escalation path?
- [ ] Is the notice accessible?

| Test | Pass criterion |
| --- | --- |
| Notice test | Affected users received the notice. |
| Migration test | The guide is complete and works. |
| Date test | The date is unambiguous. |
| Support test | Support can handle migration questions. |

### STATE-40.11 Metrics

<a id="state-40-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-06 | Retention through deprecation. |
| M-25 | Migration support tickets. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-40.12 Platform adaptations

<a id="state-40-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | In-app banner and docs. |
| mobile | In-app notice and store release notes. |
| ai | Model deprecation notice with migration guidance. |

### STATE-40.13 Cross-references

<a id="state-40-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-39"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-35 | Law | Hyrum's Law |
| LAW-40 | Law | Mere Exposure Effect |
| LAW-09 | Law | Tesler's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-31 | Law | Anchoring and Adjustment |

#### Related states

<a id="related-states-39"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-35 | UI state | Update Required |
| STATE-23 | UI state | Maintenance State |

#### Related production controls

<a id="related-production-controls-79"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-041 | Production control | Status Page |
| PR-061 | Production control | Dependency Updates |
| PR-075 | Production control | SSL Renewal |
| PR-035 | Production control | Structured Logs |
| PR-072 | Production control | Changelogs |
| PR-099 | Production control | Hallucination Checks |

### STATE-40.14 Content design notes

<a id="state-40-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Deprecation & Sunset Notice' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-40.15 Design review questions

<a id="state-40-15-design-review-questions"></a>

- Can a first-time user explain what deprecation & sunset notice means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-40.16 Definition of done

<a id="state-40-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-40.17 Copy variants

<a id="state-40-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | API v1 is being retired |
| Guided | The user needs a next step. | API v1 will stop working on March 31, 2026. Migrate to v2 using the guide below. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-40.18 Visual states matrix

<a id="state-40-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-40.19 Analytics events

<a id="state-40-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-40_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-40_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-40_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-40_error | The state fails to render | error_code, component | Measure defects |
| state-40_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-40.20 Accessibility acceptance criteria

<a id="state-40-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-40.21 Localization notes

<a id="state-40-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-40.22 Common questions

<a id="state-40-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Deprecation & Sunset Notice, follow the visual specification in section STATE-40.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-41 - Streaming Partial Output

<a id="state-41"></a>

| Field | Value |
| --- | --- |
| ID | STATE-41 |
| Group | Waiting and processing |
| Purpose | Show AI or long-form output as it arrives so users can start reading and stop generation. |
| Primary tags | ai, loading, feedback, accessibility |
| Order in volume | 41 of 45 |

> **Purpose**
>
> Show AI or long-form output as it arrives so users can start reading and stop generation.

### STATE-41.1 When this state appears

<a id="state-41-1-when-this-state-appears"></a>

A language model, transcription, or long report is produced incrementally.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-41.2 Anatomy

<a id="state-41-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Streaming text | Tokens appear as they are generated. |
| Stop control | Users can halt generation at any point. |
| Status indicator | Shows that generation is in progress and when it completes. |

### STATE-41.3 What to show

<a id="state-41-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| Output as it arrives | Users can begin reading immediately. |
| A visible stop control | Users can halt runaway or unwanted output. |
| A clear completion state | Users know when the response is finished. |

### STATE-41.4 What to avoid

<a id="state-41-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A blank page while the model thinks | Users assume it is broken. | Stream or show progress. |
| No way to stop generation | Users watch unwanted output. | Provide a stop button. |
| Ambiguous completion | Users do not know whether the answer is complete. | Show a clear finished state. |

### STATE-41.5 Copy deck

<a id="state-41-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Generating response |
| Body | Streaming. Tap stop to halt generation. |
| Primary action | Stop |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-41.6 Visual specification

<a id="state-41-6-visual-specification"></a>

Text appearing progressively with a blinking cursor, a stop button replacing the send button, and a subtle completion indicator.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-41.7 Accessibility requirements

<a id="state-41-7-accessibility-requirements"></a>

- Streaming updates are announced in a throttled, polite manner.
- The stop control is keyboard reachable.
- Completion is announced.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-41.8 Implementation notes

<a id="state-41-8-implementation-notes"></a>

1. Use server-sent events or a streaming API.

2. Append chunks to the displayed text.

3. Provide a stop control that aborts the stream.

4. Show a completion state.

5. Handle disconnects with a clear error and retry.

```ts
const response = await fetch('/api/chat', { method: 'POST', body });
const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  appendText(decoder.decode(value));
}
```

### STATE-41.9 Edge cases and failure modes

<a id="state-41-9-edge-cases-and-failure-modes"></a>

- Screen readers can be overwhelmed by rapid updates; throttle announcements.

- Streaming can pause mid-token; show a waiting state.

- Partial output may be unsafe to act on; label it as incomplete.

- Mobile backgrounding can drop the stream.

### STATE-41.10 QA test matrix

<a id="state-41-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does output stream as it arrives?
- [ ] Is there a stop control?
- [ ] Is completion clearly indicated?
- [ ] Are updates throttled for screen readers?
- [ ] Is there a retry on disconnect?
- [ ] Is partial output labeled as incomplete?

| Test | Pass criterion |
| --- | --- |
| Stream test | First token arrives quickly. |
| Stop test | Stop halts immediately. |
| Completion test | The finished state is clear. |
| Disconnect test | A dropped stream shows a retry. |

### STATE-41.11 Metrics

<a id="state-41-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-14 | Time to first token. |
| M-13 | Recovery after stream failure. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-41.12 Platform adaptations

<a id="state-41-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Streaming text with stop. |
| mobile | Native streaming view. |
| ai | Token streaming and stop control. |

### STATE-41.13 Cross-references

<a id="state-41-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-40"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-02 | Law | Fitts's Law |
| LAW-24 | Law | Gestalt Figure/Ground |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |

#### Related states

<a id="related-states-40"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-02 | UI state | Loading State |
| STATE-21 | UI state | Background Processing |
| STATE-30 | UI state | Waiting in Queue |

#### Related production controls

<a id="related-production-controls-80"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-096 | Production control | Streaming |
| PR-023 | Production control | Queues |
| PR-020 | Production control | Timeouts |
| PR-024 | Production control | Background Jobs |
| PR-030 | Production control | Autoscaling |
| PR-089 | Production control | Accessibility |

### STATE-41.14 Content design notes

<a id="state-41-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Streaming Partial Output' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-41.15 Design review questions

<a id="state-41-15-design-review-questions"></a>

- Can a first-time user explain what streaming partial output means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-41.16 Definition of done

<a id="state-41-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-41.17 Copy variants

<a id="state-41-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Generating response |
| Guided | The user needs a next step. | Streaming. Tap stop to halt generation. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-41.18 Visual states matrix

<a id="state-41-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-41.19 Analytics events

<a id="state-41-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-41_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-41_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-41_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-41_error | The state fails to render | error_code, component | Measure defects |
| state-41_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-41.20 Accessibility acceptance criteria

<a id="state-41-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-41.21 Localization notes

<a id="state-41-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-41.22 Common questions

<a id="state-41-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Streaming Partial Output, follow the visual specification in section STATE-41.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-42 - Infinite Scroll End

<a id="state-42"></a>

| Field | Value |
| --- | --- |
| ID | STATE-42 |
| Group | Extended patterns |
| Purpose | Mark the end of an infinite list clearly so users know there is no more content. |
| Primary tags | navigation, accessibility, performance, content |
| Order in volume | 42 of 45 |

> **Purpose**
>
> Mark the end of an infinite list clearly so users know there is no more content.

### STATE-42.1 When this state appears

<a id="state-42-1-when-this-state-appears"></a>

A user reaches the end of a paginated or infinite feed.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-42.2 Anatomy

<a id="state-42-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| End-of-list message | States that all content has been shown. |
| Optional load-more fallback | Provides an explicit alternative to infinite scrolling. |
| Preserved position | Users do not lose their place. |

### STATE-42.3 What to show

<a id="state-42-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear end marker | Users know they have reached the end. |
| A way to return to the top | Users can restart browsing. |
| A final item count where useful | Confirms completeness. |

### STATE-42.4 What to avoid

<a id="state-42-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| An endless spinner at the end of the list | Users wait for content that does not exist. | Show an end state. |
| Jumping the scroll position on load | Users lose their place. | Preserve position. |
| Hiding the end of the list | Users keep scrolling. | Render an explicit end message. |

### STATE-42.5 Copy deck

<a id="state-42-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | You are all caught up |
| Body | You have reached the end of the results. |
| Primary action | Back to top |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-42.6 Visual specification

<a id="state-42-6-visual-specification"></a>

A subtle divider, a short end message, and an optional back-to-top action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-42.7 Accessibility requirements

<a id="state-42-7-accessibility-requirements"></a>

- The end of the list is announced.
- Back to top is keyboard reachable.
- Infinite scrolling does not trap keyboard users.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-42.8 Implementation notes

<a id="state-42-8-implementation-notes"></a>

1. Detect when the last page is reached.

2. Render an explicit end marker.

3. Provide a back-to-top action.

4. Preserve scroll position on back navigation.

5. Consider a load-more button for accessibility.

```tsx
if (isEndOfList) {
  return <EndOfList message="You have reached the end of the results." onBackToTop={scrollToTop} />;
}
```

### STATE-42.9 Edge cases and failure modes

<a id="state-42-9-edge-cases-and-failure-modes"></a>

- Infinite scroll can harm accessibility and find-in-page.

- Some feeds are truly endless and should not show an end state.

- Sorting or filtering resets the list.

- Mobile memory limits require windowing.

### STATE-42.10 QA test matrix

<a id="state-42-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is there an explicit end marker?
- [ ] Does the spinner stop?
- [ ] Is back navigation position preserved?
- [ ] Is there a back-to-top action?
- [ ] Is the end announced?
- [ ] Is infinite scrolling optional?

| Test | Pass criterion |
| --- | --- |
| End test | The end marker appears after the last page. |
| Position test | Back navigation restores position. |
| Keyboard test | Users can navigate without infinite loading. |
| Filter test | Changing filters resets the end state. |

### STATE-42.11 Metrics

<a id="state-42-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-01 | Task completion on long lists. |
| M-21 | Accessibility conformance. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-42.12 Platform adaptations

<a id="state-42-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | End marker with back to top. |
| mobile | Native list end state. |
| ai | End of conversation summary. |

### STATE-42.13 Cross-references

<a id="state-42-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-41"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-04 | Law | Miller's Law |
| LAW-24 | Law | Gestalt Figure/Ground |
| LAW-02 | Law | Fitts's Law |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-08 | Law | Von Restorff Effect |
| LAW-15 | Law | Paradox of the Active User |

#### Related states

<a id="related-states-41"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-08 | UI state | No Results State |
| STATE-45 | UI state | Background Refresh (Pull-to-Refresh) |
| STATE-34 | UI state | Accessibility State |

#### Related production controls

<a id="related-production-controls-81"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-092 | Production control | Token Costs |
| PR-097 | Production control | Provider Rate Limits |
| PR-038 | Production control | Health Checks |
| PR-083 | Production control | Usage Limits |
| PR-089 | Production control | Accessibility |
| PR-096 | Production control | Streaming |

### STATE-42.14 Content design notes

<a id="state-42-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Infinite Scroll End' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-42.15 Design review questions

<a id="state-42-15-design-review-questions"></a>

- Can a first-time user explain what infinite scroll end means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-42.16 Definition of done

<a id="state-42-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-42.17 Copy variants

<a id="state-42-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | You are all caught up |
| Guided | The user needs a next step. | You have reached the end of the results. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-42.18 Visual states matrix

<a id="state-42-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-42.19 Analytics events

<a id="state-42-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-42_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-42_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-42_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-42_error | The state fails to render | error_code, component | Measure defects |
| state-42_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-42.20 Accessibility acceptance criteria

<a id="state-42-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-42.21 Localization notes

<a id="state-42-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-42.22 Common questions

<a id="state-42-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Infinite Scroll End, follow the visual specification in section STATE-42.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

# Volume 3 - UI State Encyclopedia (Part 4 of 7)

## STATE-22 - Cancelled State

<a id="state-22"></a>

| Field | Value |
| --- | --- |
| ID | STATE-22 |
| Group | Policy and lifecycle |
| Purpose | Confirm that a process was aborted cleanly and temporary state was cleaned up. |
| Primary tags | feedback, recovery, safety, destructive |
| Order in volume | 22 of 45 |

> **Purpose**
>
> Confirm that a process was aborted cleanly and temporary state was cleaned up.

### STATE-22.1 When this state appears

<a id="state-22-1-when-this-state-appears"></a>

The user cancels a file upload, stops an export, or declines a checkout.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-22.2 Anatomy

<a id="state-22-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Explicit cancellation notice | Confirms the cancellation completed cleanly. |
| Zero side-effects assurance | Assures that no partial changes were saved. |
| Restart CTA | One-tap button to restart if the cancellation was accidental. |

### STATE-22.3 What to show

<a id="state-22-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear statement that the action was cancelled | Users know the outcome. |
| Confirmation that nothing partial was committed | Prevents anxiety about hidden state. |
| A restart action | Users can recover from an accidental cancel. |

### STATE-22.4 What to avoid

<a id="state-22-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Leaving users unsure whether changes were partially committed | Anxiety and support load. | State the cleanup explicitly. |
| Leaving orphaned temporary files | Storage waste and data confusion. | Clean up on cancellation. |
| Treating voluntary cancellation like a crash | Users feel blamed. | Use neutral, reassuring language. |

### STATE-22.5 Copy deck

<a id="state-22-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Export cancelled |
| Body | The export was stopped and no temporary files were created. |
| Primary action | Start export again |
| Secondary action | Go back |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-22.6 Visual specification

<a id="state-22-6-visual-specification"></a>

A neutral icon, a short confirmation, a zero-side-effects statement, and a primary restart action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-22.7 Accessibility requirements

<a id="state-22-7-accessibility-requirements"></a>

- The cancellation is announced politely.
- The restart action is keyboard reachable.
- No error semantics are used for a voluntary cancel.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-22.8 Implementation notes

<a id="state-22-8-implementation-notes"></a>

1. Abort the request and release resources.

2. Clean up temporary files and sockets.

3. Record the cancellation for analytics.

4. Offer a restart with a clean initial state.

5. Avoid error styling for a user-initiated cancellation.

```ts
abortController.abort();
await cleanupTempFiles(jobId);
setStatus({ cancelled: true, cleaned: true });
```

### STATE-22.9 Edge cases and failure modes

<a id="state-22-9-edge-cases-and-failure-modes"></a>

- Some operations cannot be cancelled cleanly; explain what will happen.

- Cancellation during a payment may require status verification.

- Batch cancellation may partially complete.

- Restarting should not duplicate side effects.

### STATE-22.10 QA test matrix

<a id="state-22-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the message confirm a clean cancellation?
- [ ] Are temporary files removed?
- [ ] Is restart available?
- [ ] Does restart use clean defaults?
- [ ] Is the tone neutral?
- [ ] Are sockets released?

| Test | Pass criterion |
| --- | --- |
| Cleanup test | No temporary files remain. |
| Restart test | Restarting initializes clean defaults. |
| Side-effect test | No partial record was committed. |
| Tone test | The message does not blame the user. |

### STATE-22.11 Metrics

<a id="state-22-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Successful restart after cancellation. |
| M-03 | Side effects after cancellation. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-22.12 Platform adaptations

<a id="state-22-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Inline cancellation confirmation. |
| mobile | Native cancellation with restart. |
| ai | Stop generation and confirm nothing was saved. |

### STATE-22.13 Cross-references

<a id="state-22-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-21"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-09 | Law | Tesler's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-10 | Law | Doherty Threshold |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-26 | Law | Gestalt Common Fate |

#### Related states

<a id="related-states-21"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-10 | UI state | Warning State |
| STATE-21 | UI state | Background Processing |
| STATE-28 | UI state | Undo State |

#### Related production controls

<a id="related-production-controls-61"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-035 | Production control | Structured Logs |
| PR-041 | Production control | Status Page |
| PR-061 | Production control | Dependency Updates |
| PR-075 | Production control | SSL Renewal |
| PR-013 | Production control | Soft Deletes |
| PR-084 | Production control | Account Deletion |

### STATE-22.14 Content design notes

<a id="state-22-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Cancelled State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-22.15 Design review questions

<a id="state-22-15-design-review-questions"></a>

- Can a first-time user explain what cancelled state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-22.16 Definition of done

<a id="state-22-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-22.17 Copy variants

<a id="state-22-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Export cancelled |
| Guided | The user needs a next step. | The export was stopped and no temporary files were created. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-22.18 Visual states matrix

<a id="state-22-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-22.19 Analytics events

<a id="state-22-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-22_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-22_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-22_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-22_error | The state fails to render | error_code, component | Measure defects |
| state-22_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-22.20 Accessibility acceptance criteria

<a id="state-22-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-22.21 Localization notes

<a id="state-22-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-22.22 Common questions

<a id="state-22-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Cancelled State, follow the visual specification in section STATE-22.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-23 - Maintenance State

<a id="state-23"></a>

| Field | Value |
| --- | --- |
| ID | STATE-23 |
| Group | Policy and lifecycle |
| Purpose | Communicate planned downtime clearly with an expected completion time. |
| Primary tags | offline, performance, trust, process |
| Order in volume | 23 of 45 |

> **Purpose**
>
> Communicate planned downtime clearly with an expected completion time.

### STATE-23.1 When this state appears

<a id="state-23-1-when-this-state-appears"></a>

Scheduled database migrations, server maintenance, or system upgrades.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-23.2 Anatomy

<a id="state-23-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Friendly, calm explanation | Explains that downtime is scheduled improvement, not a crash. |
| Estimated completion time | Shows a specific return time in UTC and local time. |
| Status page link | Direct button to a live status page. |

### STATE-23.3 What to show

<a id="state-23-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear statement that this is planned maintenance | Users do not fear a breach or outage. |
| A specific expected return time | Users can plan. |
| A link to live status | Users can verify independently. |

### STATE-23.4 What to avoid

<a id="state-23-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Serving a generic 500 error page during planned maintenance | Users think something broke. | Serve a purpose-built maintenance page. |
| Leaving users wondering whether the app was shut down | Anxiety and churn. | Explain that service will return. |
| Hosting the status page on the same server as the app | The status page fails when needed most. | Host status independently. |

### STATE-23.5 Copy deck

<a id="state-23-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Scheduled maintenance |
| Body | We are upgrading our database infrastructure. Expected return: 4:30 PM UTC (10:00 PM NPT). |
| Primary action | Check system status |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-23.6 Visual specification

<a id="state-23-6-visual-specification"></a>

A calm page with a wrench icon, a heading, an expected return time in two time zones, and a status link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-23.7 Accessibility requirements

<a id="state-23-7-accessibility-requirements"></a>

- The maintenance notice is announced on load.
- The status link is keyboard reachable.
- The page has a lang attribute and readable contrast.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-23.8 Implementation notes

<a id="state-23-8-implementation-notes"></a>

1. Serve the maintenance page from the CDN edge.

2. Include a start time and expected end time in UTC and local.

3. Link to an independently hosted status page.

4. Return a 503 with a Retry-After header.

5. Notify subscribed users in advance.

```nginx
error_page 503 /maintenance.html;

location = /maintenance.html {
  internal;
  root /usr/share/nginx/html;
}

location / {
  if (-f /var/www/maintenance.flag) { return 503; }
  try_files $uri $uri/ /index.html;
}
```

### STATE-23.9 Edge cases and failure modes

<a id="state-23-9-edge-cases-and-failure-modes"></a>

- Maintenance can run long; update the estimate.

- Some users may be mid-transaction; preserve their session.

- API clients need a machine-readable maintenance response.

- Mobile apps may show a cached state instead of a web page.

### STATE-23.10 QA test matrix

<a id="state-23-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the page served from the edge?
- [ ] Is the return time shown in two time zones?
- [ ] Is the status page independently hosted?
- [ ] Is a 503 returned with Retry-After?
- [ ] Are users notified in advance?
- [ ] Does the page avoid error styling?

| Test | Pass criterion |
| --- | --- |
| Edge cache test | The maintenance page loads even if the origin is down. |
| Header test | 503 and Retry-After are returned. |
| Status link test | The status page loads independently. |
| Time test | Both time zones are correct. |

### STATE-23.11 Metrics

<a id="state-23-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-16 | Availability excluding planned windows. |
| M-25 | Support contacts during maintenance. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-23.12 Platform adaptations

<a id="state-23-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | CDN-served maintenance page. |
| mobile | In-app maintenance banner or cached state. |
| ai | Explain that the service is temporarily unavailable. |

### STATE-23.13 Cross-references

<a id="state-23-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-22"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-40 | Law | Mere Exposure Effect |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-13 | Law | Parkinson's Law |
| LAW-14 | Law | Pareto Principle |
| LAW-18 | Law | Flow |

#### Related states

<a id="related-states-22"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-05 | UI state | Error State |
| STATE-11 | UI state | Offline State |
| STATE-41 | UI state | Streaming Partial Output |

#### Related production controls

<a id="related-production-controls-62"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-041 | Production control | Status Page |
| PR-061 | Production control | Dependency Updates |
| PR-075 | Production control | SSL Renewal |
| PR-035 | Production control | Structured Logs |
| PR-071 | Production control | Versioning |
| PR-072 | Production control | Changelogs |

### STATE-23.14 Content design notes

<a id="state-23-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Maintenance State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-23.15 Design review questions

<a id="state-23-15-design-review-questions"></a>

- Can a first-time user explain what maintenance state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-23.16 Definition of done

<a id="state-23-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-23.17 Copy variants

<a id="state-23-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Scheduled maintenance |
| Guided | The user needs a next step. | We are upgrading our database infrastructure. Expected return: 4:30 PM UTC (10:00 PM NPT). |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-23.18 Visual states matrix

<a id="state-23-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-23.19 Analytics events

<a id="state-23-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-23_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-23_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-23_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-23_error | The state fails to render | error_code, component | Measure defects |
| state-23_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-23.20 Accessibility acceptance criteria

<a id="state-23-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-23.21 Localization notes

<a id="state-23-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-23.22 Common questions

<a id="state-23-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Maintenance State, follow the visual specification in section STATE-23.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-24 - First-Time User

<a id="state-24"></a>

| Field | Value |
| --- | --- |
| ID | STATE-24 |
| Group | Absence and beginning |
| Purpose | Welcome brand-new users with an actionable activation path. |
| Primary tags | onboarding, motivation, content, growth |
| Order in volume | 24 of 45 |

> **Purpose**
>
> Welcome brand-new users with an actionable activation path.

### STATE-24.1 When this state appears

<a id="state-24-1-when-this-state-appears"></a>

A user signs up and enters the dashboard for the very first time.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-24.2 Anatomy

<a id="state-24-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Warm personalized greeting | Welcomes the user by name with an encouraging tone. |
| Short three-step checklist | Clear, bite-sized tasks toward the first value moment. |
| Single prominent CTA | Focuses attention on step one without overwhelm. |

### STATE-24.3 What to show

<a id="state-24-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A personalized greeting | Signals that the account is set up and valued. |
| A short checklist with visible progress | Users know exactly what to do first. |
| A skip option | Experienced users can explore freely. |

### STATE-24.4 What to avoid

<a id="state-24-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Dumping new users onto an empty, confusing screen | Users do not know what to do. | Provide a guided first task. |
| Bombarding users with ten sequential tooltips | Overwhelm and abandonment. | Use one checklist and contextual hints. |
| Hiding the skip button | Experienced users feel trapped. | Provide a visible skip. |

### STATE-24.5 Copy deck

<a id="state-24-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Welcome, Vikas |
| Body | Complete these three steps to set up your workspace. |
| Primary action | Create workspace |
| Secondary action | Skip for now |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-24.6 Visual specification

<a id="state-24-6-visual-specification"></a>

A greeting card with a three-step checklist, the first step highlighted, a primary action for that step, and a low-emphasis skip link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-24.7 Accessibility requirements

<a id="state-24-7-accessibility-requirements"></a>

- The checklist is a semantic list with visible progress.
- The primary action and skip are keyboard reachable.
- Progress is announced without flooding.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-24.8 Implementation notes

<a id="state-24-8-implementation-notes"></a>

1. Detect first sign-in and render a checklist.

2. Define three steps that lead to the first value moment.

3. Highlight only the current step.

4. Persist progress across sessions.

5. Provide a skip and remember the choice.

```tsx
const steps = [
  { id: 'workspace', label: 'Create workspace', done: !!workspace },
  { id: 'invite', label: 'Invite one teammate', done: teamCount > 1 },
  { id: 'task', label: 'Create your first task', done: taskCount > 0 },
];

return <OnboardingChecklist steps={steps} onSkip={markOnboardingComplete} />;
```

### STATE-24.9 Edge cases and failure modes

<a id="state-24-9-edge-cases-and-failure-modes"></a>

- Users invited by teammates may not need workspace creation.

- Returning users should not see onboarding again.

- Mobile may need a full-screen first-run flow.

- Some products need compliance steps before first use.

### STATE-24.10 QA test matrix

<a id="state-24-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the greeting personalized?
- [ ] Are there exactly three steps?
- [ ] Is only the current step highlighted?
- [ ] Does progress persist?
- [ ] Is skip visible?
- [ ] Does the flow lead to the first value moment?

| Test | Pass criterion |
| --- | --- |
| Activation test | Users complete the first value moment. |
| Skip test | Skip is visible and works. |
| Progress test | Completed steps persist. |
| Mobile test | The flow works on small screens. |

### STATE-24.11 Metrics

<a id="state-24-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-05 | Activation rate. |
| M-06 | Retention after onboarding. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-24.12 Platform adaptations

<a id="state-24-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Checklist card in the dashboard. |
| mobile | Full-screen first-run sequence. |
| ai | Suggested prompts to demonstrate value. |

### STATE-24.13 Cross-references

<a id="state-24-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-23"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-15 | Law | Paradox of the Active User |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-33 | Law | Social Proof |
| LAW-14 | Law | Pareto Principle |
| LAW-34 | Law | Goodhart's Law |

#### Related states

<a id="related-states-23"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-25 | UI state | Completion State |
| STATE-33 | UI state | Multi-Step Form |

#### Related production controls

<a id="related-production-controls-63"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-090 | Production control | SEO Basics |
| PR-088 | Production control | Analytics |
| PR-014 | Production control | Pagination |
| PR-070 | Production control | Seed Data |
| PR-078 | Production control | Failed Payments |
| PR-015 | Production control | Timezones |

### STATE-24.14 Content design notes

<a id="state-24-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'First-Time User' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-24.15 Design review questions

<a id="state-24-15-design-review-questions"></a>

- Can a first-time user explain what first-time user means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-24.16 Definition of done

<a id="state-24-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-24.17 Copy variants

<a id="state-24-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Welcome, Vikas |
| Guided | The user needs a next step. | Complete these three steps to set up your workspace. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-24.18 Visual states matrix

<a id="state-24-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-24.19 Analytics events

<a id="state-24-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-24_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-24_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-24_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-24_error | The state fails to render | error_code, component | Measure defects |
| state-24_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-24.20 Accessibility acceptance criteria

<a id="state-24-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-24.21 Localization notes

<a id="state-24-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-24.22 Common questions

<a id="state-24-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For First-Time User, follow the visual specification in section STATE-24.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-25 - Completion State

<a id="state-25"></a>

| Field | Value |
| --- | --- |
| ID | STATE-25 |
| Group | Confirmation and completion |
| Purpose | Celebrate milestones and bridge users smoothly into the main workflow. |
| Primary tags | onboarding, motivation, feedback, trust |
| Order in volume | 25 of 45 |

> **Purpose**
>
> Celebrate milestones and bridge users smoothly into the main workflow.

### STATE-25.1 When this state appears

<a id="state-25-1-when-this-state-appears"></a>

All onboarding steps are finished, KYC is approved, or setup is complete.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-25.2 Anatomy

<a id="state-25-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Celebratory visual | A completion badge or subtle celebration graphic. |
| Summary of achievements | Confirms the key milestones achieved. |
| Launchpad button | A prominent button opening the main workspace. |

### STATE-25.3 What to show

<a id="state-25-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear statement of completion | Users know the setup is finished. |
| A summary of what was achieved | Users feel a sense of progress. |
| A direct path into the product | Users do not ask 'now what?'. |

### STATE-25.4 What to avoid

<a id="state-25-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| An anti-climactic ending that leaves users asking what to do next | Users stall at the finish line. | Provide a launchpad action. |
| Trapping users inside completed setup wizards | Frustration. | Exit to the main workspace. |
| Heavy animations that freeze older devices | The celebration becomes a failure. | Keep animations lightweight and optional. |

### STATE-25.5 Copy deck

<a id="state-25-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | All five steps complete |
| Body | Your workspace is fully configured and ready to invite clients. |
| Primary action | Go to dashboard |
| Secondary action | Invite teammates |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-25.6 Visual specification

<a id="state-25-6-visual-specification"></a>

A celebratory badge, a summary of completed milestones, and a prominent primary action into the main workspace.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-25.7 Accessibility requirements

<a id="state-25-7-accessibility-requirements"></a>

- Completion is announced politely.
- Celebratory animation respects reduced motion.
- Focus moves to the launchpad action.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-25.8 Implementation notes

<a id="state-25-8-implementation-notes"></a>

1. Verify all required steps are complete server-side.

2. Render a summary of achievements.

3. Provide a primary launchpad action.

4. Ensure the wizard does not reappear.

5. Keep animation lightweight and optional.

```tsx
if (setupComplete) {
  return (
    <CompletionScreen
      title="All five steps complete"
      achievements={achievements}
      primary={{ label: "Go to dashboard", href: "/dashboard" }}
    />
  );
}
```

### STATE-25.9 Edge cases and failure modes

<a id="state-25-9-edge-cases-and-failure-modes"></a>

- Some completions are intermediate and should return to the main flow quietly.

- Celebration may be inappropriate for serious contexts.

- Users may want to review settings before entering.

- Mobile may need a full-screen completion.

### STATE-25.10 QA test matrix

<a id="state-25-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is completion verified server-side?
- [ ] Is there a summary of achievements?
- [ ] Is there a launchpad action?
- [ ] Does the wizard stay dismissed?
- [ ] Does animation respect reduced motion?
- [ ] Is the tone appropriate for the context?

| Test | Pass criterion |
| --- | --- |
| Launch test | The primary action opens the dashboard. |
| Reappearance test | The wizard does not return. |
| Animation test | It runs on low-end devices and respects reduced motion. |
| Summary test | Achievements match reality. |

### STATE-25.11 Metrics

<a id="state-25-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-05 | Activation completion. |
| M-06 | Retention after completion. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-25.12 Platform adaptations

<a id="state-25-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Completion screen with launchpad. |
| mobile | Full-screen celebration with a primary action. |
| ai | Summarize the completed work and offer the next task. |

### STATE-25.13 Cross-references

<a id="state-25-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-24"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-06 | Law | Peak-End Rule |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-15 | Law | Paradox of the Active User |
| LAW-18 | Law | Flow |
| LAW-10 | Law | Doherty Threshold |

#### Related states

<a id="related-states-24"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-07 | UI state | Success State |
| STATE-24 | UI state | First-Time User |

#### Related production controls

<a id="related-production-controls-64"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-079 | Production control | Refunds |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-082 | Production control | Invoices |
| PR-040 | Production control | Friendly Error Pages |
| PR-041 | Production control | Status Page |

### STATE-25.14 Content design notes

<a id="state-25-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Completion State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-25.15 Design review questions

<a id="state-25-15-design-review-questions"></a>

- Can a first-time user explain what completion state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-25.16 Definition of done

<a id="state-25-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-25.17 Copy variants

<a id="state-25-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | All five steps complete |
| Guided | The user needs a next step. | Your workspace is fully configured and ready to invite clients. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-25.18 Visual states matrix

<a id="state-25-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-25.19 Analytics events

<a id="state-25-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-25_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-25_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-25_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-25_error | The state fails to render | error_code, component | Measure defects |
| state-25_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-25.20 Accessibility acceptance criteria

<a id="state-25-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-25.21 Localization notes

<a id="state-25-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-25.22 Common questions

<a id="state-25-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Completion State, follow the visual specification in section STATE-25.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-26 - Hover / Focus / Pressed

<a id="state-26"></a>

| Field | Value |
| --- | --- |
| ID | STATE-26 |
| Group | Interaction feedback |
| Purpose | Provide immediate tactile visual feedback across all input methods. |
| Primary tags | accessibility, feedback, desktop, mobile |
| Order in volume | 26 of 45 |

> **Purpose**
>
> Provide immediate tactile visual feedback across all input methods.

### STATE-26.1 When this state appears

<a id="state-26-1-when-this-state-appears"></a>

Users hover with a mouse, tap with a finger, or navigate with a keyboard.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-26.2 Anatomy

<a id="state-26-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Distinct hover state | Slight elevation and color darkening on hover. |
| Immediate tap feedback | Depressed scale or active shade on touch down. |
| Accessible focus ring | A high-contrast 2-3 px outline for keyboard users. |

### STATE-26.3 What to show

<a id="state-26-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A visible hover state for pointer users | Confirms interactivity before clicking. |
| Immediate pressed feedback | Confirms the tap registered. |
| A high-contrast focus ring | Keyboard users can see where they are. |

### STATE-26.4 What to avoid

<a id="state-26-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Using outline: none without a replacement | Keyboard users lose their place. | Provide an accessible focus style. |
| Zero visual response on touch | Users think the tap failed. | Add an active state. |
| Hover effects that stick on mobile | Confusing and sticky. | Use media queries to disable hover-only effects. |

### STATE-26.5 Copy deck

<a id="state-26-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title |  |
| Body |  |
| Primary action | Continue |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-26.6 Visual specification

<a id="state-26-6-visual-specification"></a>

Default, hover, pressed, and focus states that differ in elevation, shade, and outline while preserving shape.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-26.7 Accessibility requirements

<a id="state-26-7-accessibility-requirements"></a>

- Focus is always visible.
- Focus is not removed without a replacement.
- Active states do not rely on color alone.
- Motion respects reduced-motion settings.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-26.8 Implementation notes

<a id="state-26-8-implementation-notes"></a>

1. Define all four states for every interactive component.

2. Use :focus-visible for keyboard focus.

3. Add :active feedback for touch and mouse.

4. Wrap hover-only effects in a hover media query.

5. Test with keyboard, touch, and assistive tech.

```css
.button { background: var(--accent); }
.button:hover { background: var(--accent-strong); }
.button:active { transform: scale(0.98); }
.button:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }

@media (hover: none) {
  .button:hover { background: var(--accent); }
}
```

### STATE-26.9 Edge cases and failure modes

<a id="state-26-9-edge-cases-and-failure-modes"></a>

- Touch devices can emulate hover; disable it.

- High-contrast mode may override custom focus styles.

- Dark mode needs its own hover and focus contrast.

- Dense controls need distinct but not dramatic states.

### STATE-26.10 QA test matrix

<a id="state-26-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Are all four states defined?
- [ ] Is focus visible?
- [ ] Does touch show pressed feedback?
- [ ] Do hover styles disable on touch?
- [ ] Does focus survive high-contrast mode?
- [ ] Does motion respect reduced motion?

| Test | Pass criterion |
| --- | --- |
| Keyboard test | Tab shows a visible focus ring. |
| Touch test | Taps show immediate feedback. |
| Hover test | Hover is distinct and does not stick. |
| High-contrast test | Focus remains visible. |

### STATE-26.11 Metrics

<a id="state-26-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-21 | Accessibility conformance. |
| M-03 | Mis-taps and lost focus. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-26.12 Platform adaptations

<a id="state-26-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Focus-visible and hover states. |
| mobile | Pressed and ripple feedback. |
| ai | Button states for send and stop. |

### STATE-26.13 Cross-references

<a id="state-26-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-25"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-02 | Law | Fitts's Law |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-24 | Law | Gestalt Figure/Ground |
| LAW-19 | Law | Gestalt Proximity |
| LAW-20 | Law | Gestalt Similarity |
| LAW-22 | Law | Gestalt Continuity |

#### Related states

<a id="related-states-25"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-27 | UI state | Instant Update & Undo (Optimistic UI) |
| STATE-28 | UI state | Undo State |

#### Related production controls

<a id="related-production-controls-65"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-033 | Production control | Bundle Size |
| PR-029 | Production control | Debouncing |
| PR-035 | Production control | Structured Logs |
| PR-039 | Production control | Error Boundaries |
| PR-089 | Production control | Accessibility |
| PR-096 | Production control | Streaming |

### STATE-26.14 Content design notes

<a id="state-26-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Hover / Focus / Pressed' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-26.15 Design review questions

<a id="state-26-15-design-review-questions"></a>

- Can a first-time user explain what hover / focus / pressed means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-26.16 Definition of done

<a id="state-26-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-26.17 Copy variants

<a id="state-26-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. |  |
| Guided | The user needs a next step. |  |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-26.18 Visual states matrix

<a id="state-26-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-26.19 Analytics events

<a id="state-26-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-26_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-26_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-26_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-26_error | The state fails to render | error_code, component | Measure defects |
| state-26_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-26.20 Accessibility acceptance criteria

<a id="state-26-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-26.21 Localization notes

<a id="state-26-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-26.22 Common questions

<a id="state-26-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Hover / Focus / Pressed, follow the visual specification in section STATE-26.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-27 - Instant Update & Undo (Optimistic UI)

<a id="state-27"></a>

| Field | Value |
| --- | --- |
| ID | STATE-27 |
| Group | Mutation in progress |
| Purpose | Update the UI immediately and roll back gracefully if the server fails. |
| Primary tags | feedback, performance, recovery, safety |
| Order in volume | 27 of 45 |

> **Purpose**
>
> Update the UI immediately and roll back gracefully if the server fails.

### STATE-27.1 When this state appears

<a id="state-27-1-when-this-state-appears"></a>

Liking a post, checking a task, or toggling a setting.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-27.2 Anatomy

<a id="state-27-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Instant state toggle | The checkbox marks instantly without waiting for the network. |
| Quick undo prompt | A snackbar with an immediate undo action. |
| Graceful rollback | Reverts and alerts the user if the server rejects the change. |

### STATE-27.3 What to show

<a id="state-27-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| Immediate visual change | The app feels responsive. |
| A short undo window | Users can correct accidental taps. |
| A clear failure message with rollback | Users know the change did not persist. |

### STATE-27.4 What to avoid

<a id="state-27-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Freezing the UI for 500 ms on every toggle | The app feels slow. | Apply the optimistic update immediately. |
| Failing silently without rollback | Users believe the change persisted. | Revert and show an error. |
| Forgetting an undo option | Accidental taps become permanent. | Provide a 5-10 second undo window. |

### STATE-27.5 Copy deck

<a id="state-27-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Task completed |
| Body |  |
| Primary action | Undo |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-27.6 Visual specification

<a id="state-27-6-visual-specification"></a>

An immediately updated control, a snackbar at the bottom with the action name and an undo button.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-27.7 Accessibility requirements

<a id="state-27-7-accessibility-requirements"></a>

- The optimistic change is announced.
- Undo is keyboard reachable and time-limited with an accessible timer message.
- Rollback is announced as an error.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-27.8 Implementation notes

<a id="state-27-8-implementation-notes"></a>

1. Store the previous state before applying the update.

2. Apply the optimistic change immediately.

3. Send the request with an idempotency key.

4. On failure, restore the previous state and show an error.

5. Show a snackbar with undo for a limited window.

6. Disable undo after the server confirms.

```ts
const previous = items;
setItems(update(items, id));

try {
  await api.patch(`/items/${id}`, { done: true });
} catch {
  setItems(previous);
  showError('Could not update the task. Change reverted.');
}
```

### STATE-27.9 Edge cases and failure modes

<a id="state-27-9-edge-cases-and-failure-modes"></a>

- Optimistic updates are unsafe for irreversible or high-value actions.

- Concurrent edits can conflict with optimistic state.

- Offline optimistic updates need a queue.

- The undo window may conflict with server confirmation.

### STATE-27.10 QA test matrix

<a id="state-27-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the UI update immediately?
- [ ] Is the previous state stored?
- [ ] Does failure roll back?
- [ ] Is the rollback announced?
- [ ] Is undo available?
- [ ] Is the request idempotent?

| Test | Pass criterion |
| --- | --- |
| Rollback test | A 500 response reverts the checkbox. |
| Undo test | Undo restores the previous state. |
| Announcement test | Screen readers announce the change and the undo. |
| Idempotency test | Retries do not duplicate the action. |

### STATE-27.11 Metrics

<a id="state-27-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Recovery after failed optimistic updates. |
| M-24 | Undo usage. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-27.12 Platform adaptations

<a id="state-27-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Snackbar with undo. |
| mobile | Bottom snackbar with timed undo. |
| ai | Instant toggle with rollback on failure. |

### STATE-27.13 Cross-references

<a id="state-27-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-26"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-02 | Law | Fitts's Law |

#### Related states

<a id="related-states-26"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-03 | UI state | Saving State |
| STATE-28 | UI state | Undo State |
| STATE-19 | UI state | Conflict State |

#### Related production controls

<a id="related-production-controls-66"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-008 | Production control | Transactions |
| PR-022 | Production control | Idempotency |
| PR-027 | Production control | Webhooks |
| PR-034 | Production control | Error Tracking |
| PR-013 | Production control | Soft Deletes |
| PR-040 | Production control | Friendly Error Pages |

### STATE-27.14 Content design notes

<a id="state-27-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Instant Update & Undo (Optimistic UI)' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-27.15 Design review questions

<a id="state-27-15-design-review-questions"></a>

- Can a first-time user explain what instant update & undo (optimistic ui) means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-27.16 Definition of done

<a id="state-27-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-27.17 Copy variants

<a id="state-27-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Task completed |
| Guided | The user needs a next step. |  |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-27.18 Visual states matrix

<a id="state-27-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-27.19 Analytics events

<a id="state-27-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-27_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-27_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-27_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-27_error | The state fails to render | error_code, component | Measure defects |
| state-27_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-27.20 Accessibility acceptance criteria

<a id="state-27-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-27.21 Localization notes

<a id="state-27-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-27.22 Common questions

<a id="state-27-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Instant Update & Undo (Optimistic UI), follow the visual specification in section STATE-27.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-28 - Undo State

<a id="state-28"></a>

| Field | Value |
| --- | --- |
| ID | STATE-28 |
| Group | Interaction feedback |
| Purpose | Let users reverse destructive actions within a timed window. |
| Primary tags | destructive, recovery, safety, feedback |
| Order in volume | 28 of 45 |

> **Purpose**
>
> Let users reverse destructive actions within a timed window.

### STATE-28.1 When this state appears

<a id="state-28-1-when-this-state-appears"></a>

Moving an email to trash, deleting a task, or removing an item.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-28.2 Anatomy

<a id="state-28-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Instant action toast | Confirms which item was moved or archived. |
| Prominent undo trigger | A high-contrast undo button in the snackbar. |
| Visible timer | Gives users six to ten seconds before permanent commit. |

### STATE-28.3 What to show

<a id="state-28-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear statement of what happened | Users know which item was affected. |
| A prominent undo action | Users can reverse the action without searching. |
| A visible countdown | Users know how long they have. |

### STATE-28.4 What to avoid

<a id="state-28-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Interrupting routine deletions with confirmation popups | Unnecessary friction. | Use undo instead for reversible actions. |
| Hiding undo behind other layers | Users cannot find it. | Keep the snackbar above other content. |
| Auto-dismissing after only one second | Users cannot react. | Allow six to ten seconds. |

### STATE-28.5 Copy deck

<a id="state-28-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Client Proposal moved to Trash |
| Body |  |
| Primary action | Undo |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-28.6 Visual specification

<a id="state-28-6-visual-specification"></a>

A dark snackbar at the bottom with the action description, an undo button, and a countdown.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-28.7 Accessibility requirements

<a id="state-28-7-accessibility-requirements"></a>

- The toast is announced with role=status.
- Undo remains keyboard reachable for the full window.
- The countdown is communicated politely.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-28.8 Implementation notes

<a id="state-28-8-implementation-notes"></a>

1. Delay the destructive commit for the undo window.

2. Show a snackbar with a specific action description.

3. Provide an undo action that restores state.

4. Disable undo after the window expires.

5. Persist the pending deletion across short navigations.

```ts
function moveTrash(message: Message) {
  setMessages((prev) => prev.filter((m) => m.id !== message.id));
  const undo = setTimeout(() => commitTrash(message.id), 8000);
  showSnackbar({
    message: `${message.subject} moved to Trash`,
    action: { label: 'Undo', onClick: () => { clearTimeout(undo); restore(message); } },
  });
}
```

### STATE-28.9 Edge cases and failure modes

<a id="state-28-9-edge-cases-and-failure-modes"></a>

- Some actions cannot be undone; use confirmation instead.

- Multiple rapid deletions need a stacked undo or batch undo.

- The undo window should survive a quick page transition.

- Server-side soft delete is required for true undo.

### STATE-28.10 QA test matrix

<a id="state-28-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the toast name the affected item?
- [ ] Is undo prominent?
- [ ] Does the window last at least six seconds?
- [ ] Does undo restore in place?
- [ ] Are multiple actions undoable?
- [ ] Is the snackbar announced?

| Test | Pass criterion |
| --- | --- |
| Undo test | Undo restores the item in place. |
| Timer test | The window lasts six to ten seconds. |
| Stacking test | Multiple actions can each be undone. |
| Persistence test | The window survives a short navigation. |

### STATE-28.11 Metrics

<a id="state-28-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-24 | Undo usage. |
| M-03 | Unintended deletions. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-28.12 Platform adaptations

<a id="state-28-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Bottom snackbar. |
| mobile | Bottom sheet with a countdown. |
| ai | Undo the last generated change. |

### STATE-28.13 Cross-references

<a id="state-28-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-27"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-09 | Law | Tesler's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-10 | Law | Doherty Threshold |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-26 | Law | Gestalt Common Fate |

#### Related states

<a id="related-states-27"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-10 | UI state | Warning State |
| STATE-17 | UI state | Confirmation State |
| STATE-27 | UI state | Instant Update & Undo (Optimistic UI) |

#### Related production controls

<a id="related-production-controls-67"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-029 | Production control | Debouncing |
| PR-033 | Production control | Bundle Size |
| PR-035 | Production control | Structured Logs |
| PR-039 | Production control | Error Boundaries |
| PR-013 | Production control | Soft Deletes |
| PR-084 | Production control | Account Deletion |

### STATE-28.14 Content design notes

<a id="state-28-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Undo State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-28.15 Design review questions

<a id="state-28-15-design-review-questions"></a>

- Can a first-time user explain what undo state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-28.16 Definition of done

<a id="state-28-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-28.17 Copy variants

<a id="state-28-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Client Proposal moved to Trash |
| Guided | The user needs a next step. |  |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-28.18 Visual states matrix

<a id="state-28-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-28.19 Analytics events

<a id="state-28-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-28_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-28_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-28_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-28_error | The state fails to render | error_code, component | Measure defects |
| state-28_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-28.20 Accessibility acceptance criteria

<a id="state-28-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-28.21 Localization notes

<a id="state-28-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-28.22 Common questions

<a id="state-28-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Undo State, follow the visual specification in section STATE-28.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

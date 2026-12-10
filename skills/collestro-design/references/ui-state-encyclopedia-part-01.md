# Volume 3 - UI State Encyclopedia (Part 1 of 7)

# Volume 3 - UI state encyclopedia

<a id="volume-3-ui-state-encyclopedia"></a>

This volume contains forty-five interface states. Each entry defines the trigger condition, the anatomy, the copy, the visual specification, the accessibility requirements, the implementation notes, the edge cases, the QA matrix, the metrics, and the platform adaptations. The states are the building blocks of a resilient interface; a product is only as good as its worst state.

The states are grouped by the situation the user is in: absence, waiting, mutation, failure, confirmation, connectivity, loss prevention, interaction feedback, policy, and extended patterns. When designing a new screen, enumerate the states that can occur and design each one before writing code.

| Group | States |
| --- | --- |
| Absence and beginning | STATE-01, STATE-08, STATE-24 |
| Waiting and processing | STATE-02, STATE-04, STATE-20, STATE-21, STATE-30, STATE-41, STATE-45 |
| Mutation in progress | STATE-03, STATE-27, STATE-33 |
| Failure and restriction | STATE-05, STATE-06, STATE-16, STATE-18, STATE-29, STATE-43 |
| Confirmation and completion | STATE-07, STATE-10, STATE-17, STATE-25, STATE-15 |
| Data freshness and connectivity | STATE-11, STATE-12, STATE-31, STATE-32, STATE-39 |
| Loss prevention | STATE-13, STATE-14, STATE-19 |
| Interaction feedback | STATE-26, STATE-28 |
| Policy and lifecycle | STATE-23, STATE-34, STATE-35, STATE-40 |
| Extended patterns | STATE-36, STATE-37, STATE-38, STATE-42, STATE-44 |

## STATE-01 - Empty State

<a id="state-01"></a>

| Field | Value |
| --- | --- |
| ID | STATE-01 |
| Group | Absence and beginning |
| Purpose | Show what to do when no content exists yet, and make the first action obvious. |
| Primary tags | onboarding, navigation, content |
| Order in volume | 1 of 45 |

> **Purpose**
>
> Show what to do when no content exists yet, and make the first action obvious.

### STATE-01.1 When this state appears

<a id="state-01-1-when-this-state-appears"></a>

A new user opens a page before adding their first item, or a list has finished loading with zero records.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-01.2 Anatomy

<a id="state-01-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Clear message | States what is missing in plain language, without blame. |
| Simple reason | Explains what the page is for and why content would be useful. |
| One next step | Provides a single primary action that creates the first item. |

### STATE-01.3 What to show

<a id="state-01-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A short, specific heading | Users need to know the page is intentionally empty, not broken. |
| One sentence of orientation | Explains the value of adding content without a tutorial. |
| A labeled primary action | Creates the first record or imports existing data. |

### STATE-01.4 What to avoid

<a id="state-01-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A blank screen | Users assume the app failed or is still loading. | Render a designed empty state after loading completes. |
| A generic 'Click here' button | Users cannot predict the outcome. | Use a verb plus object, such as 'Create project'. |
| Showing an error for a new account | An empty account is normal, not a failure. | Reserve errors for unexpected failures. |

### STATE-01.5 Copy deck

<a id="state-01-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | No projects yet |
| Body | Keep your work in one place. Start with your first project. |
| Primary action | Create project |
| Secondary action | Import from a file |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-01.6 Visual specification

<a id="state-01-6-visual-specification"></a>

Centered illustration or icon above the heading, generous whitespace, one filled primary button, and a low-emphasis secondary action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-01.7 Accessibility requirements

<a id="state-01-7-accessibility-requirements"></a>

- The empty state is announced as a region with a descriptive name, not as a dead end.
- The primary action is reachable by keyboard and has an accessible name.
- Illustrations are decorative and hidden from assistive technology.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-01.8 Implementation notes

<a id="state-01-8-implementation-notes"></a>

1. Wait for the loading query to settle before deciding whether the state is empty.

2. Branch on three conditions: loading, error, and empty-with-no-items.

3. Render a single primary action wired to the create path.

4. Track an empty-state impression event and the primary action click.

5. Ensure the state is not shown after an error.

```tsx
if (isLoading) return <Skeleton rows={3} />;
if (error) return <ErrorState onRetry={refetch} />;
if (items.length === 0) return <EmptyState title="No projects yet" body="Keep your work in one place." action={{ label: "Create project", onClick: openCreate }} />;
return <ProjectList items={items} />;
```

### STATE-01.9 Edge cases and failure modes

<a id="state-01-9-edge-cases-and-failure-modes"></a>

- A filter can produce zero results even when records exist; that is a no-results state, not an empty state.

- An empty state after a deletion should offer undo rather than a permanent empty page.

- New users and returning users may need different empty states.

- Permission-limited users may see an empty state that is actually an authorization issue.

### STATE-01.10 QA test matrix

<a id="state-01-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the empty state appear only after loading finishes?
- [ ] Is the primary action labeled with a verb and object?
- [ ] Does the illustration have an empty alt attribute?
- [ ] Is the state reachable by keyboard?
- [ ] Does an API failure ever render as empty?
- [ ] Is the first-item creation event tracked?

| Test | Pass criterion |
| --- | --- |
| New-account test | The empty state appears only after loading completes. |
| Action test | The primary action opens the create form. |
| Error test | An API failure shows an error state, not an empty state. |
| Filter test | Zero matches show the no-results state. |

### STATE-01.11 Metrics

<a id="state-01-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-01 | First-item creation rate from the empty state. |
| M-06 | Activation after first creation. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-01.12 Platform adaptations

<a id="state-01-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Centered empty state with a primary button and optional import. |
| mobile | Full-width illustration and a bottom-anchored primary action. |
| ai | Suggested prompts replace a blank conversation. |

### STATE-01.13 Cross-references

<a id="state-01-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-15 | Law | Paradox of the Active User |
| LAW-08 | Law | Von Restorff Effect |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-18 | Law | Flow |

#### Related states

<a id="related-states"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-08 | UI state | No Results State |
| STATE-05 | UI state | Error State |
| STATE-24 | UI state | First-Time User |

#### Related production controls

<a id="related-production-controls-40"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-090 | Production control | SEO Basics |
| PR-070 | Production control | Seed Data |
| PR-088 | Production control | Analytics |
| PR-029 | Production control | Debouncing |
| PR-015 | Production control | Timezones |

### STATE-01.14 Content design notes

<a id="state-01-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Empty State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-01.15 Design review questions

<a id="state-01-15-design-review-questions"></a>

- Can a first-time user explain what empty state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-01.16 Definition of done

<a id="state-01-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-01.17 Copy variants

<a id="state-01-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | No projects yet |
| Guided | The user needs a next step. | Keep your work in one place. Start with your first project. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-01.18 Visual states matrix

<a id="state-01-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-01.19 Analytics events

<a id="state-01-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-01_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-01_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-01_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-01_error | The state fails to render | error_code, component | Measure defects |
| state-01_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-01.20 Accessibility acceptance criteria

<a id="state-01-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-01.21 Localization notes

<a id="state-01-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-01.22 Common questions

<a id="state-01-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Empty State, follow the visual specification in section STATE-01.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-02 - Loading State

<a id="state-02"></a>

| Field | Value |
| --- | --- |
| ID | STATE-02 |
| Group | Waiting and processing |
| Purpose | Show that content is on its way without freezing the screen or causing layout shifts. |
| Primary tags | loading, performance, feedback |
| Order in volume | 2 of 45 |

> **Purpose**
>
> Show that content is on its way without freezing the screen or causing layout shifts.

### STATE-02.1 When this state appears

<a id="state-02-1-when-this-state-appears"></a>

The app is fetching data from the server, calculating results, or waiting for a slow dependency.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-02.2 Anatomy

<a id="state-02-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Skeleton placeholders | Mirror the shape of incoming cards and text. |
| Gentle shimmer | Signals active progress rather than a frozen UI. |
| Immediate layout hints | Prevents layout shifts when data arrives. |

### STATE-02.3 What to show

<a id="state-02-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A skeleton that matches the final layout | Users understand what is coming and where it will appear. |
| A shimmer or progress indication | Distinguishes loading from a broken screen. |
| Preserved navigation and context | Users can still orient themselves while waiting. |

### STATE-02.4 What to avoid

<a id="state-02-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A blank white screen | Users cannot tell whether the app is loading or broken. | Render a skeleton immediately. |
| An unlabelled infinite spinner | It conveys waiting without information. | Use a skeleton or a determinate indicator. |
| Blocking the entire screen for a small list | Users are prevented from doing anything else. | Use inline loading for local content. |

### STATE-02.5 Copy deck

<a id="state-02-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Loading projects |
| Body | Your work will appear here in a moment. |
| Primary action |  |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-02.6 Visual specification

<a id="state-02-6-visual-specification"></a>

Gray placeholder blocks at the exact size of the incoming content, a subtle shimmer, and no full-screen overlay unless the task is truly blocking.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-02.7 Accessibility requirements

<a id="state-02-7-accessibility-requirements"></a>

- A loading indicator is announced with aria-busy on the region.
- The page title or status region communicates that content is loading.
- Skeletons are hidden from assistive technology to avoid noise.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-02.8 Implementation notes

<a id="state-02-8-implementation-notes"></a>

1. Render the skeleton in the same container and with the same dimensions as the final content.

2. Add a minimum display time of about 300 ms to prevent flicker.

3. Add aria-busy to the loading region and remove it on completion.

4. Preserve scroll position when content arrives.

5. Track loading duration and abandon rate.

```tsx
const { data, isLoading, error } = useQuery(['projects'], getProjects);

return (
  <section aria-busy={isLoading}>
    {isLoading && <ProjectSkeleton rows={3} />}
    {error && <ErrorState onRetry={refetch} />}
    {data && <ProjectList items={data} />}
  </section>
);
```

### STATE-02.9 Edge cases and failure modes

<a id="state-02-9-edge-cases-and-failure-modes"></a>

- Fast networks can cause a flash of skeleton; enforce a minimum display time.

- Slow networks need progress or streaming rather than an indefinite skeleton.

- Partial data can be shown progressively instead of waiting for everything.

- Background refresh should not replace usable content with a skeleton.

### STATE-02.10 QA test matrix

<a id="state-02-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the skeleton match the final layout?
- [ ] Is loading announced to assistive technology?
- [ ] Does content shift when data arrives?
- [ ] Is there a minimum display time to avoid flicker?
- [ ] Does a long load eventually show progress or an error?
- [ ] Is existing content preserved during refresh?

| Test | Pass criterion |
| --- | --- |
| Throttled network test | Skeleton appears immediately and no layout shift occurs. |
| Screen reader test | Loading is announced without flooding the user. |
| Slow response test | No indefinite skeleton after 10 seconds. |
| Refetch test | Existing content remains visible during background refresh. |

### STATE-02.11 Metrics

<a id="state-02-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-14 | p95 time to first content. |
| M-06 | Abandonment during long loads. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-02.12 Platform adaptations

<a id="state-02-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Skeleton rows and cards with stable dimensions. |
| mobile | Native skeleton styles and preserved scroll. |
| ai | Streaming text replaces a spinner. |

### STATE-02.13 Cross-references

<a id="state-02-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-1"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-13 | Law | Parkinson's Law |

#### Related states

<a id="related-states-1"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-04 | UI state | Progress State |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-45 | UI state | Background Refresh (Pull-to-Refresh) |

#### Related production controls

<a id="related-production-controls-41"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-030 | Production control | Autoscaling |
| PR-096 | Production control | Streaming |
| PR-001 | Production control | Indexes |

### STATE-02.14 Content design notes

<a id="state-02-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Loading State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-02.15 Design review questions

<a id="state-02-15-design-review-questions"></a>

- Can a first-time user explain what loading state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-02.16 Definition of done

<a id="state-02-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-02.17 Copy variants

<a id="state-02-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Loading projects |
| Guided | The user needs a next step. | Your work will appear here in a moment. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-02.18 Visual states matrix

<a id="state-02-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-02.19 Analytics events

<a id="state-02-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-02_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-02_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-02_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-02_error | The state fails to render | error_code, component | Measure defects |
| state-02_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-02.20 Accessibility acceptance criteria

<a id="state-02-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-02.21 Localization notes

<a id="state-02-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-02.22 Common questions

<a id="state-02-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Loading State, follow the visual specification in section STATE-02.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-03 - Saving State

<a id="state-03"></a>

| Field | Value |
| --- | --- |
| ID | STATE-03 |
| Group | Mutation in progress |
| Purpose | Confirm that a save request is in flight and prevent duplicate submissions. |
| Primary tags | feedback, forms, safety, performance |
| Order in volume | 3 of 45 |

> **Purpose**
>
> Confirm that a save request is in flight and prevent duplicate submissions.

### STATE-03.1 When this state appears

<a id="state-03-1-when-this-state-appears"></a>

The user taps Save or Update and the server is persisting changes.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-03.2 Anatomy

<a id="state-03-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| In-button spinner | Replaces the button label with a saving indicator. |
| Disabled interaction | Prevents duplicate submissions while the request is pending. |
| Reassuring status | Tells the user that their edits are being stored. |

### STATE-03.3 What to show

<a id="state-03-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A visible in-progress indicator | Confirms that the action was received. |
| A disabled or otherwise protected control | Prevents double submission. |
| Preserved form values | Ensures no input is lost while saving. |

### STATE-03.4 What to avoid

<a id="state-03-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Allowing rapid repeated taps | Creates duplicate records or charges. | Disable the control while pending. |
| Leaving the button unchanged | Users think the tap failed and tap again. | Show an in-button spinner immediately. |
| Closing the form before the server confirms | Users lose work if the save fails. | Keep the form open until confirmation. |

### STATE-03.5 Copy deck

<a id="state-03-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Saving changes |
| Body | Your edits are being stored. |
| Primary action | Saving... |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-03.6 Visual specification

<a id="state-03-6-visual-specification"></a>

A primary button with a small spinner and the label 'Saving...', reduced opacity, and no layout shift between states.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-03.7 Accessibility requirements

<a id="state-03-7-accessibility-requirements"></a>

- The button announces busy state without stealing focus.
- The save result is announced through a polite live region.
- Keyboard focus remains on the control that triggered the save.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-03.8 Implementation notes

<a id="state-03-8-implementation-notes"></a>

1. Set a pending flag at the start of the mutation.

2. Disable the submit control and swap the label to 'Saving...'.

3. Send the request with an idempotency key.

4. On success, show a confirmation and update local state.

5. On failure, re-enable the control and show an inline error with retry.

6. Preserve the draft in local storage during the request.

```ts
async function saveProfile(values: Profile) {
  if (saving) return;
  setSaving(true);
  try {
    await api.patch('/profile', values, { idempotencyKey: crypto.randomUUID() });
    setStatus('saved');
  } catch (err) {
    setStatus('error');
    setError(err);
  } finally {
    setSaving(false);
  }
}
```

### STATE-03.9 Edge cases and failure modes

<a id="state-03-9-edge-cases-and-failure-modes"></a>

- Network loss mid-save requires reconciliation on reconnect.

- Slow servers need a longer timeout before showing failure.

- Optimistic saves can show success before confirmation only if rollback is reliable.

- Multiple rapid edits need request de-duplication.

### STATE-03.10 QA test matrix

<a id="state-03-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the button show an in-progress state?
- [ ] Are duplicate submissions prevented server-side as well as client-side?
- [ ] Is form data preserved on failure?
- [ ] Is the result announced to screen readers?
- [ ] Does a slow save eventually resolve?
- [ ] Is the control re-enabled on failure?

| Test | Pass criterion |
| --- | --- |
| Rapid tap test | Five taps produce one request. |
| Failure test | The button re-enables with an error and no data is lost. |
| Timeout test | A slow response eventually resolves or fails clearly. |
| Double-submit test | An idempotency key prevents duplicates. |

### STATE-03.11 Metrics

<a id="state-03-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Duplicate submission rate. |
| M-13 | Recovery rate after failed saves. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-03.12 Platform adaptations

<a id="state-03-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Inline button state with preserved form values. |
| mobile | In-button spinner and disabled interaction. |
| ai | Streaming save status or an explicit saved indicator. |

### STATE-03.13 Cross-references

<a id="state-03-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-2"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-16 | Law | Selective Attention |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-05 | Law | Postel's Law |

#### Related states

<a id="related-states-2"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-09 | UI state | Validation State |
| STATE-14 | UI state | Unsaved Changes |
| STATE-27 | UI state | Instant Update & Undo (Optimistic UI) |
| STATE-32 | UI state | Sync State |

#### Related production controls

<a id="related-production-controls-42"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-008 | Production control | Transactions |
| PR-022 | Production control | Idempotency |
| PR-027 | Production control | Webhooks |
| PR-034 | Production control | Error Tracking |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |

### STATE-03.14 Content design notes

<a id="state-03-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Saving State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-03.15 Design review questions

<a id="state-03-15-design-review-questions"></a>

- Can a first-time user explain what saving state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-03.16 Definition of done

<a id="state-03-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-03.17 Copy variants

<a id="state-03-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Saving changes |
| Guided | The user needs a next step. | Your edits are being stored. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-03.18 Visual states matrix

<a id="state-03-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-03.19 Analytics events

<a id="state-03-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-03_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-03_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-03_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-03_error | The state fails to render | error_code, component | Measure defects |
| state-03_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-03.20 Accessibility acceptance criteria

<a id="state-03-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-03.21 Localization notes

<a id="state-03-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-03.22 Common questions

<a id="state-03-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Saving State, follow the visual specification in section STATE-03.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-04 - Progress State

<a id="state-04"></a>

| Field | Value |
| --- | --- |
| ID | STATE-04 |
| Group | Waiting and processing |
| Purpose | Show real numerical progress for operations that take time. |
| Primary tags | loading, performance, feedback, safety |
| Order in volume | 4 of 45 |

> **Purpose**
>
> Show real numerical progress for operations that take time.

### STATE-04.1 When this state appears

<a id="state-04-1-when-this-state-appears"></a>

The user uploads large files, exports databases, imports records, or runs a long calculation.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-04.2 Anatomy

<a id="state-04-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Exact progress bar | Displays a real percentage and transferred bytes. |
| File name and size | Confirms which item is currently transferring. |
| Clear cancel option | Allows users to stop the process. |

### STATE-04.3 What to show

<a id="state-04-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A determinate bar with a percentage | Users can judge how long they will wait. |
| A human-readable remaining estimate | Helps users decide whether to wait or leave. |
| A cancel control that is always available | Prevents trapped users. |

### STATE-04.4 What to avoid

<a id="state-04-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A fake timer that stalls at 99% | Trust collapses when the estimate lies. | Use real bytes or an honest indeterminate state. |
| Hiding how much time or data remains | Users cannot plan. | Show transferred and total units. |
| A transfer that cannot be paused or cancelled | Users feel trapped. | Provide cancel and pause where feasible. |

### STATE-04.5 Copy deck

<a id="state-04-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Uploading report_2026.pdf |
| Body | 14.2 MB of 21.8 MB - 65% complete. About 40 seconds remaining. |
| Primary action | Cancel upload |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-04.6 Visual specification

<a id="state-04-6-visual-specification"></a>

A wide bar with a clear track, a percentage label, the file name, transferred and total size, and a secondary cancel button.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-04.7 Accessibility requirements

<a id="state-04-7-accessibility-requirements"></a>

- Progress is exposed with role=progressbar and aria-valuenow.
- Updates are throttled to avoid overwhelming screen readers.
- The cancel control remains keyboard reachable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-04.8 Implementation notes

<a id="state-04-8-implementation-notes"></a>

1. Track bytes transferred on the upload request.

2. Compute percent complete and remaining bytes.

3. Update the UI at most every 200 ms to avoid rendering thrash.

4. Show an estimated time remaining after enough samples.

5. Keep the cancel control active during the transfer.

6. On completion, show a success state with a next action.

```ts
xhr.upload.onprogress = (event) => {
  if (!event.lengthComputable) return setIndeterminate(true);
  const percent = Math.round((event.loaded / event.total) * 100);
  setProgress(percent);
  setRemainingBytes(event.total - event.loaded);
};
```

### STATE-04.9 Edge cases and failure modes

<a id="state-04-9-edge-cases-and-failure-modes"></a>

- Server-side processing after upload completes can leave the bar at 100% while the user waits; label that phase explicitly.

- Network throttling can make progress stall; show a 'stalled' state rather than a frozen bar.

- Large file uploads may need resumable chunks.

- Mobile background uploads require OS-level handling.

### STATE-04.10 QA test matrix

<a id="state-04-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the bar reflect real transferred bytes?
- [ ] Is there a cancel control during the transfer?
- [ ] Does the UI distinguish transfer from server processing?
- [ ] Is progress announced without flooding assistive tech?
- [ ] Does a stalled transfer show a distinct state?
- [ ] Is completion followed by a clear next action?

| Test | Pass criterion |
| --- | --- |
| Byte accuracy test | The bar matches actual transferred bytes. |
| Cancel test | Cancelling stops the transfer and cleans up. |
| Stall test | A stalled transfer shows a distinct state. |
| Estimate test | Remaining time is within a reasonable tolerance. |

### STATE-04.11 Metrics

<a id="state-04-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-14 | Duration and abandon rate of long operations. |
| M-13 | Recovery rate after interrupted transfers. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-04.12 Platform adaptations

<a id="state-04-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Determinate bar with byte counts and cancel. |
| mobile | Native progress with background task support. |
| ai | Token or step progress for long generations. |

### STATE-04.13 Cross-references

<a id="state-04-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-3"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-06 | Law | Peak-End Rule |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-02 | Law | Fitts's Law |
| LAW-09 | Law | Tesler's Law |

#### Related states

<a id="related-states-3"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-20 | UI state | Upload / Download State |
| STATE-21 | UI state | Background Processing |

#### Related production controls

<a id="related-production-controls-43"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-030 | Production control | Autoscaling |
| PR-096 | Production control | Streaming |
| PR-017 | Production control | Cache Invalidation |

### STATE-04.14 Content design notes

<a id="state-04-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Progress State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-04.15 Design review questions

<a id="state-04-15-design-review-questions"></a>

- Can a first-time user explain what progress state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-04.16 Definition of done

<a id="state-04-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-04.17 Copy variants

<a id="state-04-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Uploading report_2026.pdf |
| Guided | The user needs a next step. | 14.2 MB of 21.8 MB - 65% complete. About 40 seconds remaining. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-04.18 Visual states matrix

<a id="state-04-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-04.19 Analytics events

<a id="state-04-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-04_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-04_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-04_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-04_error | The state fails to render | error_code, component | Measure defects |
| state-04_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-04.20 Accessibility acceptance criteria

<a id="state-04-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-04.21 Localization notes

<a id="state-04-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-04.22 Common questions

<a id="state-04-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Progress State, follow the visual specification in section STATE-04.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-05 - Error State

<a id="state-05"></a>

| Field | Value |
| --- | --- |
| ID | STATE-05 |
| Group | Failure and restriction |
| Purpose | Explain what went wrong in plain words and offer an instant recovery path. |
| Primary tags | error, recovery, trust, safety |
| Order in volume | 5 of 45 |

> **Purpose**
>
> Explain what went wrong in plain words and offer an instant recovery path.

### STATE-05.1 When this state appears

<a id="state-05-1-when-this-state-appears"></a>

A server crash, bad API response, or connection failure occurs.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-05.2 Anatomy

<a id="state-05-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Friendly explanation | Uses plain language instead of HTTP codes. |
| Actionable retry CTA | One prominent action to try again. |
| Help or support link | An escalation path if the issue persists. |

### STATE-05.3 What to show

<a id="state-05-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| What happened in plain language | Users need to understand the failure without technical knowledge. |
| Whether their data is safe | Preserves trust and reduces panic. |
| One clear recovery action | Retry, restore connection, or contact support. |

### STATE-05.4 What to avoid

<a id="state-05-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Technical jargon such as 'Internal Server Error 500' | Users cannot act on it. | Translate to a human explanation and keep the code in a details section. |
| Blaming the user for a backend failure | Users feel accused and abandon. | Own the failure and offer a path. |
| A dead-end screen with no retry | Users are trapped. | Always provide a next action. |

### STATE-05.5 Copy deck

<a id="state-05-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Could not load data |
| Body | We had trouble connecting to the server. Your saved work is safe. |
| Primary action | Try again |
| Secondary action | Contact support |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-05.6 Visual specification

<a id="state-05-6-visual-specification"></a>

A calm icon, a short heading, one explanatory sentence, a primary retry button, and a low-emphasis support link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-05.7 Accessibility requirements

<a id="state-05-7-accessibility-requirements"></a>

- The error is announced through role=alert without repeated announcements.
- The retry control receives focus when appropriate.
- Color is not the only indicator of failure.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-05.8 Implementation notes

<a id="state-05-8-implementation-notes"></a>

1. Catch the error at the boundary and map it to a user-facing category.

2. Log the full error with a correlation ID for support.

3. Render the user-facing message and a retry action.

4. Preserve user input and scroll position.

5. Offer a support route with the correlation ID.

```tsx
if (error) {
  return (
    <ErrorState
      title="Could not load data"
      body="We had trouble connecting to the server. Your saved work is safe."
      onRetry={refetch}
      supportId={error.correlationId}
    />
  );
}
```

### STATE-05.9 Edge cases and failure modes

<a id="state-05-9-edge-cases-and-failure-modes"></a>

- Partial failures may allow some content to render.

- Validation errors belong inline, not on a full error page.

- Maintenance windows need a distinct state, not a generic error.

- Offline errors should route to the offline state.

### STATE-05.10 QA test matrix

<a id="state-05-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the message free of jargon?
- [ ] Does it preserve user data?
- [ ] Is there exactly one primary recovery action?
- [ ] Is a correlation ID available for support?
- [ ] Is the error announced politely to screen readers?
- [ ] Does the screen avoid blame?

| Test | Pass criterion |
| --- | --- |
| Recovery test | Reconnecting and tapping retry loads the data. |
| Preservation test | User input survives the failure. |
| Message test | Users can explain what happened and what to do. |
| Escalation test | Support receives a usable correlation ID. |

### STATE-05.11 Metrics

<a id="state-05-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Recovery rate after errors. |
| M-03 | Error rate by category. |
| M-25 | Support contacts after errors. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-05.12 Platform adaptations

<a id="state-05-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Full-page error with retry and support link. |
| mobile | Native error view with retry. |
| ai | Inline error in the conversation with regenerate. |

### STATE-05.13 Cross-references

<a id="state-05-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-4"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-16 | Law | Selective Attention |
| LAW-05 | Law | Postel's Law |
| LAW-09 | Law | Tesler's Law |
| LAW-32 | Law | Loss Aversion |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-01 | Law | Jakob's Law |

#### Related states

<a id="related-states-4"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-11 | UI state | Offline State |
| STATE-23 | UI state | Maintenance State |

#### Related production controls

<a id="related-production-controls-44"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-039 | Production control | Error Boundaries |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-055 | Production control | Session Expiry |
| PR-048 | Production control | Input Validation |
| PR-040 | Production control | Friendly Error Pages |

### STATE-05.14 Content design notes

<a id="state-05-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Error State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-05.15 Design review questions

<a id="state-05-15-design-review-questions"></a>

- Can a first-time user explain what error state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-05.16 Definition of done

<a id="state-05-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-05.17 Copy variants

<a id="state-05-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Could not load data |
| Guided | The user needs a next step. | We had trouble connecting to the server. Your saved work is safe. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-05.18 Visual states matrix

<a id="state-05-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-05.19 Analytics events

<a id="state-05-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-05_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-05_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-05_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-05_error | The state fails to render | error_code, component | Measure defects |
| state-05_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-05.20 Accessibility acceptance criteria

<a id="state-05-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-05.21 Localization notes

<a id="state-05-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-05.22 Common questions

<a id="state-05-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Error State, follow the visual specification in section STATE-05.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-06 - Permission Denied

<a id="state-06"></a>

| Field | Value |
| --- | --- |
| ID | STATE-06 |
| Group | Failure and restriction |
| Purpose | Tell users why access is restricted and who can grant it. |
| Primary tags | auth, safety, error, trust |
| Order in volume | 6 of 45 |

> **Purpose**
>
> Tell users why access is restricted and who can grant it.

### STATE-06.1 When this state appears

<a id="state-06-1-when-this-state-appears"></a>

A team member visits an admin page, billing tab, or private file without the required role.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-06.2 Anatomy

<a id="state-06-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| The exact required role | Explains what permission level is missing. |
| Who to contact | Points to the workspace administrator. |
| A safe exit path | Provides request-access and back actions. |

### STATE-06.3 What to show

<a id="state-06-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A clear explanation of the missing permission | Users understand why they cannot proceed. |
| The name of the required role | Users know what to ask for. |
| A request-access action | Converts a dead end into a workflow. |

### STATE-06.4 What to avoid

<a id="state-06-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| A cryptic '403 Forbidden' error | Users cannot act on it. | Explain the missing role and the path forward. |
| Pretending the page does not exist | Users waste time and lose trust. | Be explicit about access restrictions unless disclosure itself is a security risk. |
| Trapping the user with no navigation home | Users are stuck. | Provide a back action and a home link. |

### STATE-06.5 Copy deck

<a id="state-06-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Access restricted |
| Body | You need Workspace Admin rights to manage team subscription and invoices. |
| Primary action | Request admin access |
| Secondary action | Go back |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-06.6 Visual specification

<a id="state-06-6-visual-specification"></a>

A lock icon, a heading, a one-sentence explanation naming the required role, a primary request action, and a secondary back link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-06.7 Accessibility requirements

<a id="state-06-7-accessibility-requirements"></a>

- The restriction is announced with a heading and explanation.
- Both actions are keyboard reachable.
- The lock icon is decorative.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-06.8 Implementation notes

<a id="state-06-8-implementation-notes"></a>

1. Check authorization on the server, not only in the UI.

2. Map the denial to a user-facing role name.

3. Render the explanation and two actions.

4. Send an access-request notification to the administrator.

5. Log denied attempts for security review.

```ts
if (!session.user.role.includes('workspace_admin')) {
  return <PermissionDenied requiredRole="Workspace Admin" onRequest={requestAccess} onBack={goBack} />;
}
```

### STATE-06.9 Edge cases and failure modes

<a id="state-06-9-edge-cases-and-failure-modes"></a>

- Sometimes hiding the existence of a resource is the correct security posture; use a generic not-found page.

- Role names may differ from plan names; use user-facing language.

- Temporary lockouts need a different message than permanent restrictions.

- Administrators may need a path to grant access immediately.

### STATE-06.10 QA test matrix

<a id="state-06-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the message name the required role?
- [ ] Is there a request-access path?
- [ ] Can the user navigate away?
- [ ] Is authorization enforced server-side?
- [ ] Are denials logged?
- [ ] Is the wording free of blame?

| Test | Pass criterion |
| --- | --- |
| Role test | A user without the role sees the correct explanation. |
| Request test | The admin receives the request. |
| Navigation test | The user can leave the screen. |
| Server test | Direct API access is also denied. |

### STATE-06.11 Metrics

<a id="state-06-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Unauthorized access attempts. |
| M-25 | Support tickets about access. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-06.12 Platform adaptations

<a id="state-06-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Centered restricted view with two actions. |
| mobile | Full-screen restriction with back navigation. |
| ai | Explain tool limitations and available alternatives. |

### STATE-06.13 Cross-references

<a id="state-06-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-5"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-16 | Law | Selective Attention |
| LAW-09 | Law | Tesler's Law |
| LAW-32 | Law | Loss Aversion |
| LAW-01 | Law | Jakob's Law |
| LAW-05 | Law | Postel's Law |
| LAW-06 | Law | Peak-End Rule |

#### Related states

<a id="related-states-5"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-16 | UI state | Disabled State |
| STATE-05 | UI state | Error State |

#### Related production controls

<a id="related-production-controls-45"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-055 | Production control | Session Expiry |
| PR-039 | Production control | Error Boundaries |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-048 | Production control | Input Validation |
| PR-040 | Production control | Friendly Error Pages |

### STATE-06.14 Content design notes

<a id="state-06-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Permission Denied' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-06.15 Design review questions

<a id="state-06-15-design-review-questions"></a>

- Can a first-time user explain what permission denied means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-06.16 Definition of done

<a id="state-06-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-06.17 Copy variants

<a id="state-06-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Access restricted |
| Guided | The user needs a next step. | You need Workspace Admin rights to manage team subscription and invoices. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-06.18 Visual states matrix

<a id="state-06-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-06.19 Analytics events

<a id="state-06-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-06_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-06_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-06_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-06_error | The state fails to render | error_code, component | Measure defects |
| state-06_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-06.20 Accessibility acceptance criteria

<a id="state-06-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-06.21 Localization notes

<a id="state-06-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-06.22 Common questions

<a id="state-06-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Permission Denied, follow the visual specification in section STATE-06.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-07 - Success State

<a id="state-07"></a>

| Field | Value |
| --- | --- |
| ID | STATE-07 |
| Group | Confirmation and completion |
| Purpose | Confirm that an action succeeded and guide the user toward the next step. |
| Primary tags | feedback, trust, payments, content |
| Order in volume | 7 of 45 |

> **Purpose**
>
> Confirm that an action succeeded and guide the user toward the next step.

### STATE-07.1 When this state appears

<a id="state-07-1-when-this-state-appears"></a>

A payment completes, an invoice is sent, or a new record is created.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-07.2 Anatomy

<a id="state-07-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Positive visual badge | A clear confirmation that the action succeeded. |
| Key transaction summary | Shows the reference number, amount, or recipient. |
| Logical next action | Clear buttons to view the result or create another. |

### STATE-07.3 What to show

<a id="state-07-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A specific confirmation with a reference | Users have evidence and can find the record later. |
| A summary of what happened | Confirms the details match their intent. |
| A forward path | Prevents a dead-end after success. |

### STATE-07.4 What to avoid

<a id="state-07-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Silent success where the UI does not change | Users do not know whether the action worked. | Show an explicit confirmation. |
| Vague confirmations with no reference numbers | Users cannot retrieve the record. | Include an ID, date, or receipt. |
| A dead-end screen with no forward navigation | Users are stranded. | Provide a next action. |

### STATE-07.5 Copy deck

<a id="state-07-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Invoice #1042 sent |
| Body | Your invoice for 1,250 dollars was sent to client@company.com. |
| Primary action | View invoice details |
| Secondary action | Create another invoice |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-07.6 Visual specification

<a id="state-07-6-visual-specification"></a>

A green check or confirmation badge, a specific heading, a short summary with a reference, and a primary next action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-07.7 Accessibility requirements

<a id="state-07-7-accessibility-requirements"></a>

- Success is announced through a polite live region.
- The confirmation badge has a text alternative or is decorative.
- Focus moves to the confirmation heading on navigation.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-07.8 Implementation notes

<a id="state-07-8-implementation-notes"></a>

1. Confirm success from the server response, not the request dispatch.

2. Generate and display a stable reference identifier.

3. Render a summary of the key details.

4. Provide a primary next action and a secondary action.

5. Send a receipt or email where appropriate.

```tsx
return (
  <SuccessState
    title="Invoice #1042 sent"
    summary={["Amount: $1,250", "Recipient: client@company.com"]}
    primary={{ label: "View invoice", href: `/invoices/${invoice.id}` }}
    secondary={{ label: "Create another", onClick: resetForm }}
  />
);
```

### STATE-07.9 Edge cases and failure modes

<a id="state-07-9-edge-cases-and-failure-modes"></a>

- Minor actions should use a toast rather than a full page takeover.

- Async success may arrive after the user navigates away; notify without trapping.

- Partial success requires a different state.

- Success after a long delay needs an explanation of the delay.

### STATE-07.10 QA test matrix

<a id="state-07-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is success confirmed by the server response?
- [ ] Is there a reference identifier?
- [ ] Do the details match the input?
- [ ] Is there a clear next action?
- [ ] Is success announced to assistive tech?
- [ ] Is a toast used for minor actions?

| Test | Pass criterion |
| --- | --- |
| Reference test | The displayed ID matches the created record. |
| Next-action test | The primary action leads to the result. |
| Summary test | The details match user input. |
| Minor-action test | Small updates use a toast. |

### STATE-07.11 Metrics

<a id="state-07-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-01 | Completion followed by a next action. |
| M-06 | Repeat usage after success. |
| M-25 | Support requests for missing confirmations. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-07.12 Platform adaptations

<a id="state-07-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Confirmation page or toast depending on significance. |
| mobile | Full-screen confirmation for major actions. |
| ai | Complete answer with a clear next step. |

### STATE-07.13 Cross-references

<a id="state-07-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-6"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-06 | Law | Peak-End Rule |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-32 | Law | Loss Aversion |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-33 | Law | Social Proof |
| LAW-40 | Law | Mere Exposure Effect |

#### Related states

<a id="related-states-6"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-10 | UI state | Warning State |
| STATE-25 | UI state | Completion State |
| STATE-15 | UI state | Partial Success |

#### Related production controls

<a id="related-production-controls-46"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-082 | Production control | Invoices |
| PR-079 | Production control | Refunds |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-080 | Production control | Proration |
| PR-072 | Production control | Changelogs |

### STATE-07.14 Content design notes

<a id="state-07-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Success State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-07.15 Design review questions

<a id="state-07-15-design-review-questions"></a>

- Can a first-time user explain what success state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-07.16 Definition of done

<a id="state-07-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-07.17 Copy variants

<a id="state-07-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Invoice #1042 sent |
| Guided | The user needs a next step. | Your invoice for 1,250 dollars was sent to client@company.com. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-07.18 Visual states matrix

<a id="state-07-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-07.19 Analytics events

<a id="state-07-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-07_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-07_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-07_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-07_error | The state fails to render | error_code, component | Measure defects |
| state-07_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-07.20 Accessibility acceptance criteria

<a id="state-07-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-07.21 Localization notes

<a id="state-07-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-07.22 Common questions

<a id="state-07-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Success State, follow the visual specification in section STATE-07.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

# Volume 3 - UI State Encyclopedia (Part 2 of 7)

## STATE-08 - No Results State

<a id="state-08"></a>

| Field | Value |
| --- | --- |
| ID | STATE-08 |
| Group | Absence and beginning |
| Purpose | Help users recover when their search or filters return zero matches. |
| Primary tags | navigation, search, error, recovery |
| Order in volume | 8 of 45 |

> **Purpose**
>
> Help users recover when their search or filters return zero matches.

### STATE-08.1 When this state appears

<a id="state-08-1-when-this-state-appears"></a>

A search keyword or active filter combination yields no records.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-08.2 Anatomy

<a id="state-08-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| The exact search query | Displays the words and filters applied. |
| Helpful suggestions | Suggests broader keywords or alternative terms. |
| One-tap filter reset | A prominent action to clear all filters. |

### STATE-08.3 What to show

<a id="state-08-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| The query and active filters | Users understand why nothing matched. |
| Alternative suggestions | Users can broaden the search without starting over. |
| A clear-reset action | Users can return to the full list immediately. |

### STATE-08.4 What to avoid

<a id="state-08-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Confusing this with an empty state | An empty account and a failed search need different messages. | Branch on whether records exist at all. |
| Leaving an empty white space with no message | Users assume the app is broken. | Explain the zero-match condition. |
| Forcing users to backspace every character | Slow and frustrating. | Provide a clear-search action. |

### STATE-08.5 Copy deck

<a id="state-08-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | No matching records |
| Body | We found no results for 'xyz123'. Try a broader term or clear your filters. |
| Primary action | Clear search filters |
| Secondary action | Browse all records |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-08.6 Visual specification

<a id="state-08-6-visual-specification"></a>

A magnifier icon, the query in quotes, a short explanation, and a primary clear-filters button.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-08.7 Accessibility requirements

<a id="state-08-7-accessibility-requirements"></a>

- The result count is announced, including zero.
- The clear-filters action is keyboard reachable.
- The query text is readable and selectable.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-08.8 Implementation notes

<a id="state-08-8-implementation-notes"></a>

1. Distinguish zero records in the database from zero matches after filtering.

2. Display the active query and filters.

3. Suggest alternative terms when available.

4. Provide a one-action reset.

5. Track zero-result searches for search-quality analysis.

```tsx
if (filtered.length === 0) {
  return (
    <NoResults
      query={query}
      filters={activeFilters}
      suggestions={suggest(query)}
      onClear={() => { setQuery(''); setFilters([]); }}
    />
  );
}
```

### STATE-08.9 Edge cases and failure modes

<a id="state-08-9-edge-cases-and-failure-modes"></a>

- A zero-result state after a filter change should preserve the filter state until reset.

- Search suggestions can help but should not delay the message.

- Permission-limited results may appear empty; avoid leaking existence.

- Misspellings can be handled with 'did you mean' suggestions.

### STATE-08.10 QA test matrix

<a id="state-08-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the message distinguish no results from empty?
- [ ] Are the query and filters shown?
- [ ] Is there a one-tap reset?
- [ ] Does reset restore the full list?
- [ ] Are zero-result searches logged?
- [ ] Is the result count announced?

| Test | Pass criterion |
| --- | --- |
| Reset test | Clearing filters restores the full list instantly. |
| Distinction test | An empty account shows the empty state, not no results. |
| Suggestion test | Suggestions are relevant to the query. |
| Analytics test | Zero-result queries are captured. |

### STATE-08.11 Metrics

<a id="state-08-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-11 | Search success and zero-result rate. |
| M-13 | Recovery after a zero-result search. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-08.12 Platform adaptations

<a id="state-08-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Inline no-results block with active-filter chips. |
| mobile | Full-width message with a primary reset. |
| ai | Explain that no relevant context was found and suggest rephrasing. |

### STATE-08.13 Cross-references

<a id="state-08-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-7"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-05 | Law | Postel's Law |
| LAW-16 | Law | Selective Attention |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-01 | Law | Jakob's Law |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |

#### Related states

<a id="related-states-7"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-09 | UI state | Validation State |
| STATE-35 | UI state | Update Required |

#### Related production controls

<a id="related-production-controls-47"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-070 | Production control | Seed Data |
| PR-088 | Production control | Analytics |
| PR-090 | Production control | SEO Basics |
| PR-040 | Production control | Friendly Error Pages |
| PR-039 | Production control | Error Boundaries |

### STATE-08.14 Content design notes

<a id="state-08-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'No Results State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-08.15 Design review questions

<a id="state-08-15-design-review-questions"></a>

- Can a first-time user explain what no results state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-08.16 Definition of done

<a id="state-08-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-08.17 Copy variants

<a id="state-08-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | No matching records |
| Guided | The user needs a next step. | We found no results for 'xyz123'. Try a broader term or clear your filters. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-08.18 Visual states matrix

<a id="state-08-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-08.19 Analytics events

<a id="state-08-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-08_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-08_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-08_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-08_error | The state fails to render | error_code, component | Measure defects |
| state-08_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-08.20 Accessibility acceptance criteria

<a id="state-08-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-08.21 Localization notes

<a id="state-08-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-08.22 Common questions

<a id="state-08-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For No Results State, follow the visual specification in section STATE-08.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-09 - Validation State

<a id="state-09"></a>

| Field | Value |
| --- | --- |
| ID | STATE-09 |
| Group | Failure and restriction |
| Purpose | Highlight errors inline, right next to the offending input, and explain how to fix them. |
| Primary tags | validation, forms, error, recovery |
| Order in volume | 9 of 45 |

> **Purpose**
>
> Highlight errors inline, right next to the offending input, and explain how to fix them.

### STATE-09.1 When this state appears

<a id="state-09-1-when-this-state-appears"></a>

A user types an invalid email, weak password, or skips a required field.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-09.2 Anatomy

<a id="state-09-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| High-contrast error border | Clearly outlines the specific field. |
| Actionable corrective text | Explains exactly how to fix the input. |
| Live re-validation | Clears the error as soon as the user corrects it. |

### STATE-09.3 What to show

<a id="state-09-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A specific message below the field | Users know which field failed and why. |
| An example of a valid value | Removes ambiguity about format. |
| Immediate clearing after correction | Confirms that the fix worked. |

### STATE-09.4 What to avoid

<a id="state-09-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Flashing errors before the user finishes typing | Feels punishing and increases anxiety. | Validate on blur or submit, not on the first keystroke. |
| Generic messages such as 'Invalid input' | Users cannot fix the problem. | Name the requirement and give an example. |
| Clearing the user's password or input on error | Users must retype everything. | Preserve the value and select it for correction. |

### STATE-09.5 Copy deck

<a id="state-09-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Work email |
| Body | Enter a valid email such as name@company.com. |
| Primary action |  |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-09.6 Visual specification

<a id="state-09-6-visual-specification"></a>

A red 2 px border, an error icon, and a short message directly below the field with a concrete example.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-09.7 Accessibility requirements

<a id="state-09-7-accessibility-requirements"></a>

- The field uses aria-invalid and is described by the error message.
- Errors are announced when they appear, without repeating on every keystroke.
- Color is paired with text and an icon.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-09.8 Implementation notes

<a id="state-09-8-implementation-notes"></a>

1. Validate on blur and on submit.

2. Attach the error message to the field with aria-describedby.

3. Preserve the input value.

4. Re-validate and clear the error once the value becomes valid.

5. On submit, move focus to the first invalid field and summarize.

```tsx
<label htmlFor="email">Work email</label>
<input
  id="email"
  type="email"
  aria-invalid={!!error}
  aria-describedby={error ? 'email-error' : undefined}
/>
{error && <p id="email-error" role="alert">{error}</p>}
```

### STATE-09.9 Edge cases and failure modes

<a id="state-09-9-edge-cases-and-failure-modes"></a>

- Async validation needs a pending state and should not block typing.

- Server-side validation errors need to map back to fields.

- Some fields have multiple rules; show the most relevant first.

- Password confirmation should validate against the original.

### STATE-09.10 QA test matrix

<a id="state-09-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does validation run on blur rather than first keystroke?
- [ ] Is the message specific and actionable?
- [ ] Is the error associated with the field for screen readers?
- [ ] Does the input value persist?
- [ ] Does the error clear after correction?
- [ ] Does submit focus the first invalid field?

| Test | Pass criterion |
| --- | --- |
| Timing test | Errors do not appear on the first keystroke. |
| Recovery test | The error clears immediately after correction. |
| Preservation test | Input is never cleared on error. |
| Focus test | Submit moves focus to the first invalid field. |

### STATE-09.11 Metrics

<a id="state-09-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Validation error rate by field. |
| M-12 | Form abandonment after validation errors. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-09.12 Platform adaptations

<a id="state-09-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Inline error text below the field. |
| mobile | Inline error with scroll into view. |
| ai | Explain rejected input and show a corrected example. |

### STATE-09.13 Cross-references

<a id="state-09-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-8"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-05 | Law | Postel's Law |
| LAW-16 | Law | Selective Attention |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-11 | Law | Goal-Gradient Effect |

#### Related states

<a id="related-states-8"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-03 | UI state | Saving State |
| STATE-13 | UI state | Session Expired |

#### Related production controls

<a id="related-production-controls-48"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-048 | Production control | Input Validation |
| PR-039 | Production control | Error Boundaries |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-055 | Production control | Session Expiry |
| PR-040 | Production control | Friendly Error Pages |

### STATE-09.14 Content design notes

<a id="state-09-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Validation State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-09.15 Design review questions

<a id="state-09-15-design-review-questions"></a>

- Can a first-time user explain what validation state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-09.16 Definition of done

<a id="state-09-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-09.17 Copy variants

<a id="state-09-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Work email |
| Guided | The user needs a next step. | Enter a valid email such as name@company.com. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-09.18 Visual states matrix

<a id="state-09-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-09.19 Analytics events

<a id="state-09-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-09_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-09_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-09_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-09_error | The state fails to render | error_code, component | Measure defects |
| state-09_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-09.20 Accessibility acceptance criteria

<a id="state-09-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-09.21 Localization notes

<a id="state-09-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-09.22 Common questions

<a id="state-09-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Validation State, follow the visual specification in section STATE-09.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-10 - Warning State

<a id="state-10"></a>

| Field | Value |
| --- | --- |
| ID | STATE-10 |
| Group | Confirmation and completion |
| Purpose | Warn users before destructive or irreversible actions take place. |
| Primary tags | destructive, safety, error, trust |
| Order in volume | 10 of 45 |

> **Purpose**
>
> Warn users before destructive or irreversible actions take place.

### STATE-10.1 When this state appears

<a id="state-10-1-when-this-state-appears"></a>

Deleting an entire project, cancelling a subscription, or purging logs.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-10.2 Anatomy

<a id="state-10-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Prominent warning symbol | An amber or red badge highlighting permanent danger. |
| Specific consequences | Lists exactly what will be lost. |
| Distinct button hierarchy | Destructive action in red, safe cancel in neutral gray. |

### STATE-10.3 What to show

<a id="state-10-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| The name of the item affected | Prevents the wrong item from being deleted. |
| The exact scope of loss | Users can judge the impact. |
| A safe default and a clear cancel path | Prevents accidental confirmation. |

### STATE-10.4 What to avoid

<a id="state-10-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Vague questions such as 'Are you sure?' | Users cannot evaluate the consequence. | State what will happen and what will be lost. |
| Hiding the real impact | Users discover the loss later. | List the affected content and whether it is recoverable. |
| Making the delete button look like the safe default | Encourages the wrong action. | Use a red destructive style and a neutral cancel. |

### STATE-10.5 Copy deck

<a id="state-10-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Delete this project? |
| Body | All 42 files and comments will be permanently erased. This cannot be undone. |
| Primary action | Delete project |
| Secondary action | Cancel |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-10.6 Visual specification

<a id="state-10-6-visual-specification"></a>

A modal with a warning triangle, a specific heading, a consequence list, a red destructive button, and a neutral cancel.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-10.7 Accessibility requirements

<a id="state-10-7-accessibility-requirements"></a>

- The dialog uses role=alertdialog with an accessible name.
- Focus moves into the dialog and is trapped while open.
- Escape closes the dialog without acting.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-10.8 Implementation notes

<a id="state-10-8-implementation-notes"></a>

1. Require an explicit confirmation step for irreversible actions.

2. Describe the specific consequences and scope.

3. For critical actions, require typing the item name.

4. Make cancel the visually safest option.

5. Support Escape and backdrop dismissal without side effects.

6. Audit the action after completion.

```tsx
<AlertDialog
  title="Delete this project?"
  description="All 42 files and comments will be permanently erased."
  confirmLabel="Delete project"
  cancelLabel="Cancel"
  onConfirm={deleteProject}
/>
```

### STATE-10.9 Edge cases and failure modes

<a id="state-10-9-edge-cases-and-failure-modes"></a>

- Bulk deletions need a count and a sample of affected items.

- Some actions are recoverable and should use undo instead of a warning.

- Subscription cancellation may have legal disclosure requirements.

- Repeated warnings for the same action train users to click through.

### STATE-10.10 QA test matrix

<a id="state-10-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the warning state the specific consequences?
- [ ] Is cancel the safest-looking option?
- [ ] Does Escape dismiss without acting?
- [ ] Is focus trapped while open?
- [ ] Are bulk actions counted?
- [ ] Is the action audited?

| Test | Pass criterion |
| --- | --- |
| Escape test | Escape dismisses without any change. |
| Scope test | The consequence list matches the actual deletion. |
| Default test | Cancel is the safe default. |
| Critical test | Typing the name is required where configured. |

### STATE-10.11 Metrics

<a id="state-10-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Accidental destructive actions. |
| M-24 | Undo usage after destructive actions. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-10.12 Platform adaptations

<a id="state-10-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Modal dialog with focus trap. |
| mobile | Bottom sheet or full-screen confirmation. |
| ai | Explicit confirmation before executing irreversible commands. |

### STATE-10.13 Cross-references

<a id="state-10-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-9"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-09 | Law | Tesler's Law |
| LAW-32 | Law | Loss Aversion |
| LAW-16 | Law | Selective Attention |
| LAW-01 | Law | Jakob's Law |
| LAW-05 | Law | Postel's Law |
| LAW-06 | Law | Peak-End Rule |

#### Related states

<a id="related-states-9"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-17 | UI state | Confirmation State |
| STATE-28 | UI state | Undo State |

#### Related production controls

<a id="related-production-controls-49"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-079 | Production control | Refunds |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-082 | Production control | Invoices |
| PR-013 | Production control | Soft Deletes |
| PR-084 | Production control | Account Deletion |

### STATE-10.14 Content design notes

<a id="state-10-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Warning State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-10.15 Design review questions

<a id="state-10-15-design-review-questions"></a>

- Can a first-time user explain what warning state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-10.16 Definition of done

<a id="state-10-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-10.17 Copy variants

<a id="state-10-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Delete this project? |
| Guided | The user needs a next step. | All 42 files and comments will be permanently erased. This cannot be undone. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-10.18 Visual states matrix

<a id="state-10-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-10.19 Analytics events

<a id="state-10-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-10_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-10_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-10_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-10_error | The state fails to render | error_code, component | Measure defects |
| state-10_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-10.20 Accessibility acceptance criteria

<a id="state-10-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-10.21 Localization notes

<a id="state-10-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-10.22 Common questions

<a id="state-10-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Warning State, follow the visual specification in section STATE-10.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-11 - Offline State

<a id="state-11"></a>

| Field | Value |
| --- | --- |
| ID | STATE-11 |
| Group | Data freshness and connectivity |
| Purpose | Keep cached data readable and protect user work without internet. |
| Primary tags | offline, sync, safety, recovery |
| Order in volume | 11 of 45 |

> **Purpose**
>
> Keep cached data readable and protect user work without internet.

### STATE-11.1 When this state appears

<a id="state-11-1-when-this-state-appears"></a>

The device loses Wi-Fi or cellular network connectivity.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-11.2 Anatomy

<a id="state-11-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Persistent offline banner | A subtle top bar indicating offline mode. |
| Cached content display | Shows previously loaded records seamlessly. |
| Safe draft storage | Assures users that new edits are saved locally. |

### STATE-11.3 What to show

<a id="state-11-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A persistent but unobtrusive indicator | Users know why some actions fail without a modal. |
| A clear statement that work is safe | Prevents panic and abandonment. |
| An obvious retry or reconnect action | Users can recover without restarting. |

### STATE-11.4 What to avoid

<a id="state-11-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Crashing or showing a blank screen | Users lose access and trust. | Render cached data with an offline banner. |
| Discarding input typed while offline | Users lose work. | Persist drafts locally and sync later. |
| An infinite spinner that never times out | Users cannot tell whether anything is happening. | Show an explicit offline state. |

### STATE-11.5 Copy deck

<a id="state-11-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | You are offline |
| Body | Showing saved copies. New edits are stored on this device and will sync when you reconnect. |
| Primary action | Check connection |
| Secondary action | Retry |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-11.6 Visual specification

<a id="state-11-6-visual-specification"></a>

A slim banner at the top, cached content below with a subtle 'saved copy' label, and a disabled state for remote-only actions.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-11.7 Accessibility requirements

<a id="state-11-7-accessibility-requirements"></a>

- The offline banner is announced once, not on every change.
- Disabled remote actions explain why they are unavailable.
- Cached content remains navigable by keyboard.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-11.8 Implementation notes

<a id="state-11-8-implementation-notes"></a>

1. Detect connectivity changes and update a global status.

2. Serve cached reads from local storage or IndexedDB.

3. Queue writes in an outbox and retry on reconnect.

4. Persist drafts immediately to local storage.

5. Disable remote-only actions with explanatory tooltips.

6. Reconcile conflicts on reconnect.

```ts
window.addEventListener('online', () => flushOutbox());
window.addEventListener('offline', () => setOffline(true));

async function saveDraft(draft: Draft) {
  await db.drafts.put(draft);
  if (navigator.onLine) await flushOutbox();
}
```

### STATE-11.9 Edge cases and failure modes

<a id="state-11-9-edge-cases-and-failure-modes"></a>

- The browser may report online while the server is unreachable; treat reachability separately.

- Sensitive cached data needs encryption and expiry.

- Long offline periods need a visible age indicator.

- Sync conflicts may require user resolution.

### STATE-11.10 QA test matrix

<a id="state-11-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does cached content remain readable?
- [ ] Are drafts persisted locally?
- [ ] Are remote-only actions disabled with an explanation?
- [ ] Is the offline status announced once?
- [ ] Do queued changes sync after reconnect?
- [ ] Are conflicts handled?

| Test | Pass criterion |
| --- | --- |
| Airplane-mode test | Cached notes remain readable and editable. |
| Draft test | New edits persist after a restart. |
| Action test | Remote-only actions are disabled with an explanation. |
| Reconnect test | Queued changes sync without duplicates. |

### STATE-11.11 Metrics

<a id="state-11-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Recovery rate after reconnect. |
| M-03 | Data-loss incidents during offline use. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-11.12 Platform adaptations

<a id="state-11-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Service worker cache with an offline banner. |
| mobile | Local database with outbox sync. |
| ai | Explain that the model is unreachable and preserve the prompt. |

### STATE-11.13 Cross-references

<a id="state-11-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-10"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-10 | Law | Doherty Threshold |
| LAW-02 | Law | Fitts's Law |
| LAW-09 | Law | Tesler's Law |
| LAW-16 | Law | Selective Attention |
| LAW-32 | Law | Loss Aversion |

#### Related states

<a id="related-states-10"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-12 | UI state | Reconnecting State |
| STATE-31 | UI state | Old Data State |
| STATE-32 | UI state | Sync State |

#### Related production controls

<a id="related-production-controls-50"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-017 | Production control | Cache Invalidation |
| PR-016 | Production control | Caching |
| PR-031 | Production control | CDN |
| PR-036 | Production control | Uptime Monitoring |
| PR-013 | Production control | Soft Deletes |
| PR-040 | Production control | Friendly Error Pages |

### STATE-11.14 Content design notes

<a id="state-11-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Offline State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-11.15 Design review questions

<a id="state-11-15-design-review-questions"></a>

- Can a first-time user explain what offline state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-11.16 Definition of done

<a id="state-11-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-11.17 Copy variants

<a id="state-11-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | You are offline |
| Guided | The user needs a next step. | Showing saved copies. New edits are stored on this device and will sync when you reconnect. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-11.18 Visual states matrix

<a id="state-11-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-11.19 Analytics events

<a id="state-11-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-11_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-11_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-11_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-11_error | The state fails to render | error_code, component | Measure defects |
| state-11_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-11.20 Accessibility acceptance criteria

<a id="state-11-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-11.21 Localization notes

<a id="state-11-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-11.22 Common questions

<a id="state-11-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Offline State, follow the visual specification in section STATE-11.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-12 - Reconnecting State

<a id="state-12"></a>

| Field | Value |
| --- | --- |
| ID | STATE-12 |
| Group | Data freshness and connectivity |
| Purpose | Show automatic reconnection status without alarming the user or resetting their work. |
| Primary tags | offline, sync, feedback, performance |
| Order in volume | 12 of 45 |

> **Purpose**
>
> Show automatic reconnection status without alarming the user or resetting their work.

### STATE-12.1 When this state appears

<a id="state-12-1-when-this-state-appears"></a>

The network drops briefly and the app attempts automatic reconnection.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-12.2 Anatomy

<a id="state-12-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Gentle status banner | A top notification showing an active reconnect attempt. |
| Attempt counter | Shows the current attempt number. |
| Manual retry shortcut | Allows users to trigger immediate reconnection. |

### STATE-12.3 What to show

<a id="state-12-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A calm, non-modal indicator | Users can keep working while the app reconnects. |
| Progress of the reconnect attempts | Users understand that something is happening. |
| Preserved form state | Users do not lose work during the drop. |

### STATE-12.4 What to avoid

<a id="state-12-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Flickering between connected and disconnected modals | Disorienting and disruptive. | Use one persistent banner with stable state. |
| Full-screen alerts for two-second drops | Alarms users unnecessarily. | Reserve full-screen states for sustained outages. |
| Resetting open forms on reconnect | Users lose work. | Preserve local state and reconcile silently. |

### STATE-12.5 Copy deck

<a id="state-12-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Reconnecting to server |
| Body | Attempt 2 of 5. Your work is safe on this device. |
| Primary action | Retry now |
| Secondary action |  |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-12.6 Visual specification

<a id="state-12-6-visual-specification"></a>

A slim top banner with a subtle spinner, an attempt count, and a low-emphasis retry link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-12.7 Accessibility requirements

<a id="state-12-7-accessibility-requirements"></a>

- Reconnect status is announced politely once per state change.
- Focus is not stolen during reconnection.
- Form fields remain usable while reconnecting.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-12.8 Implementation notes

<a id="state-12-8-implementation-notes"></a>

1. Use exponential backoff with jitter for retries.

2. Cap automatic attempts and offer manual retry.

3. Keep the UI interactive during reconnection.

4. Reconcile state after reconnect without resetting forms.

5. Log reconnect frequency to detect infrastructure issues.

```ts
const delays = [2000, 4000, 8000, 16000];
function scheduleReconnect(attempt: number) {
  const delay = delays[Math.min(attempt, delays.length - 1)] + Math.random() * 500;
  setTimeout(async () => {
    const ok = await ping();
    if (ok) { setStatus('connected'); await flushOutbox(); }
    else if (attempt < 4) scheduleReconnect(attempt + 1);
    else setStatus('offline');
  }, delay);
}
```

### STATE-12.9 Edge cases and failure modes

<a id="state-12-9-edge-cases-and-failure-modes"></a>

- Repeated short drops may indicate a local network problem; offer diagnostics.

- Long outages should transition to a full offline state.

- Some operations cannot be queued safely and should be blocked with an explanation.

- Reconnect can surface conflicts that need resolution.

### STATE-12.10 QA test matrix

<a id="state-12-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Is the reconnect state non-modal?
- [ ] Are attempt counts shown?
- [ ] Does the form state survive?
- [ ] Does retry use backoff?
- [ ] Does a sustained outage transition to offline?
- [ ] Is reconnection announced without stealing focus?

| Test | Pass criterion |
| --- | --- |
| Drop test | A two-second drop does not show a full-screen alert. |
| Reconnect test | The session resumes without a page reload. |
| Preservation test | Open forms retain their values. |
| Backoff test | Retry intervals increase and do not hammer the server. |

### STATE-12.11 Metrics

<a id="state-12-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-14 | Time to reconnect. |
| M-13 | Successful recovery after drops. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-12.12 Platform adaptations

<a id="state-12-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Banner with exponential backoff. |
| mobile | Native connectivity banner. |
| ai | Streaming resumes or offers regenerate. |

### STATE-12.13 Cross-references

<a id="state-12-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-11"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-06 | Law | Peak-End Rule |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-13 | Law | Parkinson's Law |

#### Related states

<a id="related-states-11"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-11 | UI state | Offline State |
| STATE-32 | UI state | Sync State |
| STATE-18 | UI state | Timeout State |

#### Related production controls

<a id="related-production-controls-51"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-016 | Production control | Caching |
| PR-017 | Production control | Cache Invalidation |
| PR-031 | Production control | CDN |
| PR-036 | Production control | Uptime Monitoring |
| PR-001 | Production control | Indexes |
| PR-002 | Production control | N+1 Queries |

### STATE-12.14 Content design notes

<a id="state-12-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Reconnecting State' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-12.15 Design review questions

<a id="state-12-15-design-review-questions"></a>

- Can a first-time user explain what reconnecting state means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-12.16 Definition of done

<a id="state-12-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-12.17 Copy variants

<a id="state-12-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Reconnecting to server |
| Guided | The user needs a next step. | Attempt 2 of 5. Your work is safe on this device. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-12.18 Visual states matrix

<a id="state-12-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-12.19 Analytics events

<a id="state-12-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-12_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-12_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-12_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-12_error | The state fails to render | error_code, component | Measure defects |
| state-12_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-12.20 Accessibility acceptance criteria

<a id="state-12-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-12.21 Localization notes

<a id="state-12-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-12.22 Common questions

<a id="state-12-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Reconnecting State, follow the visual specification in section STATE-12.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-13 - Session Expired

<a id="state-13"></a>

| Field | Value |
| --- | --- |
| ID | STATE-13 |
| Group | Loss prevention |
| Purpose | Ask for re-authentication while preserving unsaved work. |
| Primary tags | auth, recovery, safety, forms |
| Order in volume | 13 of 45 |

> **Purpose**
>
> Ask for re-authentication while preserving unsaved work.

### STATE-13.1 When this state appears

<a id="state-13-1-when-this-state-appears"></a>

A login token or security cookie expires due to inactivity.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-13.2 Anatomy

<a id="state-13-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Plain security reason | Explains that the session timed out to protect the account. |
| Pre-filled user email | Saves time by pre-selecting the account. |
| Seamless resume | Returns directly to the exact page and form after login. |

### STATE-13.3 What to show

<a id="state-13-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A calm explanation of why re-authentication is needed | Users understand it is a security measure, not a failure. |
| The account identifier pre-filled | Reduces friction. |
| A clear statement that work is preserved | Prevents panic and abandonment. |

### STATE-13.4 What to avoid

<a id="state-13-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Hard redirecting to the home page | Users lose context and work. | Open a modal over the current page. |
| Cryptic '401 Unauthorized' errors | Users cannot act. | Translate to a sign-in prompt. |
| Forcing users to restart multi-step forms | Severe data loss. | Persist drafts and restore after login. |

### STATE-13.5 Copy deck

<a id="state-13-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Session expired |
| Body | For your security, please sign in again. Your work on this page is saved. |
| Primary action | Sign in and continue |
| Secondary action | Switch account |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-13.6 Visual specification

<a id="state-13-6-visual-specification"></a>

A modal over the current screen with a lock icon, a short explanation, a pre-filled email, a password field, and a primary sign-in action.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-13.7 Accessibility requirements

<a id="state-13-7-accessibility-requirements"></a>

- The modal is announced with role=dialog and an accessible name.
- Focus moves to the password field.
- The background is inert while the modal is open.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-13.8 Implementation notes

<a id="state-13-8-implementation-notes"></a>

1. Detect 401 responses or token expiry.

2. Persist the current form state to local storage before showing the modal.

3. Open a re-authentication modal without navigating away.

4. After success, restore state and retry the failed request.

5. Fall back to a full login page only if re-authentication fails.

```ts
async function handleUnauthorized() {
  await db.drafts.put({ id: routeKey, values: formValues, savedAt: Date.now() });
  openReauthModal({ email: session.email, onSuccess: retryLastRequest });
}
```

### STATE-13.9 Edge cases and failure modes

<a id="state-13-9-edge-cases-and-failure-modes"></a>

- Some flows require full re-authentication for sensitive actions.

- Shared devices may need a different message.

- Session length should balance security and usability.

- Multiple expired requests can trigger repeated modals; de-duplicate.

### STATE-13.10 QA test matrix

<a id="state-13-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the modal appear without redirecting?
- [ ] Is the form state persisted before prompting?
- [ ] Is the email pre-filled?
- [ ] Does login restore the exact page?
- [ ] Is the failed request retried?
- [ ] Are repeated 401s de-duplicated?

| Test | Pass criterion |
| --- | --- |
| Expiry test | The modal appears without navigation. |
| Preservation test | Typed values survive re-authentication. |
| Resume test | The user returns to the exact page. |
| Retry test | The failed request is retried once after login. |

### STATE-13.11 Metrics

<a id="state-13-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-13 | Successful re-authentication without data loss. |
| M-12 | Abandonment after session expiry. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-13.12 Platform adaptations

<a id="state-13-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Modal with state preservation. |
| mobile | Biometric or password prompt with preserved state. |
| ai | Preserve the conversation and prompt sign-in. |

### STATE-13.13 Cross-references

<a id="state-13-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-12"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-05 | Law | Postel's Law |
| LAW-16 | Law | Selective Attention |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-11 | Law | Goal-Gradient Effect |

#### Related states

<a id="related-states-12"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-03 | UI state | Saving State |
| STATE-14 | UI state | Unsaved Changes |

#### Related production controls

<a id="related-production-controls-52"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-055 | Production control | Session Expiry |
| PR-013 | Production control | Soft Deletes |
| PR-004 | Production control | Migrations |
| PR-084 | Production control | Account Deletion |
| PR-011 | Production control | Unique Constraints |
| PR-051 | Production control | CSRF |

### STATE-13.14 Content design notes

<a id="state-13-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Session Expired' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-13.15 Design review questions

<a id="state-13-15-design-review-questions"></a>

- Can a first-time user explain what session expired means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-13.16 Definition of done

<a id="state-13-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-13.17 Copy variants

<a id="state-13-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Session expired |
| Guided | The user needs a next step. | For your security, please sign in again. Your work on this page is saved. |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-13.18 Visual states matrix

<a id="state-13-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-13.19 Analytics events

<a id="state-13-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-13_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-13_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-13_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-13_error | The state fails to render | error_code, component | Measure defects |
| state-13_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-13.20 Accessibility acceptance criteria

<a id="state-13-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-13.21 Localization notes

<a id="state-13-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-13.22 Common questions

<a id="state-13-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Session Expired, follow the visual specification in section STATE-13.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

## STATE-14 - Unsaved Changes

<a id="state-14"></a>

| Field | Value |
| --- | --- |
| ID | STATE-14 |
| Group | Loss prevention |
| Purpose | Prevent accidental loss when navigating away from dirty forms. |
| Primary tags | forms, safety, recovery, destructive |
| Order in volume | 14 of 45 |

> **Purpose**
>
> Prevent accidental loss when navigating away from dirty forms.

### STATE-14.1 When this state appears

<a id="state-14-1-when-this-state-appears"></a>

The user taps Back, closes a tab, or clicks a link with unsaved edits.

A state is defined by the condition the user is in, not by the component that renders it. The same visual treatment can represent a different state depending on whether data exists, whether a request is in flight, and whether the user has permission. Document the trigger precisely so that engineering and QA can reproduce it.

### STATE-14.2 Anatomy

<a id="state-14-2-anatomy"></a>

| Element | Purpose |
| --- | --- |
| Explicit loss warning | States that edits will be discarded if closed. |
| Name of the modified item | Reminds users which document has pending changes. |
| Three clear choices | Save and continue, discard changes, or stay on page. |

### STATE-14.3 What to show

<a id="state-14-3-what-to-show"></a>

| Element | Why it works |
| --- | --- |
| A specific warning naming the item | Users know which work is at risk. |
| Three distinct actions | Users can choose the outcome that matches their intent. |
| A safe default of staying on the page | Prevents accidental loss. |

### STATE-14.4 What to avoid

<a id="state-14-4-what-to-avoid"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Letting users close forms with zero warning | Silent data loss. | Track dirty state and warn before navigation. |
| Ambiguous buttons such as 'Yes' and 'No' | Users cannot map them to outcomes. | Label actions with verbs and objects. |
| Treating read-only page views as dirty | Warning fatigue. | Track only meaningful edits. |

### STATE-14.5 Copy deck

<a id="state-14-5-copy-deck"></a>

The copy deck is the contract between design and engineering. Every string should be specific, plain, and actionable. Avoid brand voice that obscures the task, and avoid technical language that the user cannot act on.

| Slot | Copy |
| --- | --- |
| Title | Unsaved changes |
| Body | You have unsaved edits in 'Project Brief'. Do you want to save before leaving? |
| Primary action | Save and continue |
| Secondary action | Stay on this page |

**Tone.** Calm, direct, and respectful. The user is often already frustrated when they see this state, so the language should reduce uncertainty rather than add apology or blame.

**Length.** Keep the title under six words where possible and the body under two short sentences. The primary action label should be a verb plus an object, not a generic confirmation.

### STATE-14.6 Visual specification

<a id="state-14-6-visual-specification"></a>

A modal with a document icon, the item name, a clear question, a primary save action, a neutral stay action, and a low-emphasis discard link.

Visual treatment must survive every theme, viewport, and text-size setting. Check the state in light and dark mode, at 200% zoom, and with the longest supported locale before calling it done.

### STATE-14.7 Accessibility requirements

<a id="state-14-7-accessibility-requirements"></a>

- The dialog uses role=alertdialog.
- Focus moves to the safest action or the dialog heading.
- Escape triggers the safe default.

Accessibility is not a separate pass. If the state relies on color alone, disappears before a screen reader user can read it, or traps keyboard focus, it is not finished. Test with the actual assistive technology used by your audience.

### STATE-14.8 Implementation notes

<a id="state-14-8-implementation-notes"></a>

1. Track dirty state by comparing current values with the saved snapshot.

2. Intercept in-app navigation with a blocker.

3. Use beforeunload for tab close, without a custom message where unsupported.

4. Offer save, discard, and stay.

5. Highlight modified fields in the background.

```ts
const blocker = useBlocker(isDirty);

if (blocker.state === 'blocked') {
  return (
    <UnsavedChangesDialog
      itemName="Project Brief"
      onSave={async () => { await save(); blocker.proceed(); }}
      onDiscard={() => blocker.proceed()}
      onStay={() => blocker.reset()}
    />
  );
}
```

### STATE-14.9 Edge cases and failure modes

<a id="state-14-9-edge-cases-and-failure-modes"></a>

- Autosave reduces but does not eliminate the need for this state.

- Slow saves may leave the dialog open longer; show progress.

- Some navigations are safe and should not trigger the warning.

- Browser beforeunload behavior varies.

### STATE-14.10 QA test matrix

<a id="state-14-10-qa-test-matrix"></a>

The checks below are the questions a reviewer should answer before the state is considered done. Each should be verified on the smallest and largest supported screens, with keyboard and screen reader.

- [ ] Does the warning name the item?
- [ ] Are the three actions clearly labeled?
- [ ] Does staying preserve all text?
- [ ] Does saving complete before navigation?
- [ ] Are read-only pages excluded?
- [ ] Is Escape the safe default?

| Test | Pass criterion |
| --- | --- |
| Stay test | Staying preserves all typed text. |
| Save test | Saving persists before navigation. |
| Discard test | Discarding loses changes intentionally. |
| Read-only test | View-only pages do not warn. |

### STATE-14.11 Metrics

<a id="state-14-11-metrics"></a>

| Metric | What it reveals |
| --- | --- |
| M-03 | Unintended data-loss events. |
| M-24 | Recovery after choosing the wrong option. |

Instrument the state itself, not only the success path. State-level impressions, dwell time, and recovery actions reveal whether the design is working long before aggregate conversion moves.

### STATE-14.12 Platform adaptations

<a id="state-14-12-platform-adaptations"></a>

| Platform | Adaptation |
| --- | --- |
| web | Navigation blocker plus beforeunload. |
| mobile | Back interception with a bottom sheet. |
| ai | Prompt before discarding a long prompt. |

### STATE-14.13 Cross-references

<a id="state-14-13-cross-references"></a>

#### Relevant laws

<a id="relevant-laws-13"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-32 | Law | Loss Aversion |
| LAW-16 | Law | Selective Attention |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-05 | Law | Postel's Law |

#### Related states

<a id="related-states-13"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-13 | UI state | Session Expired |
| STATE-33 | UI state | Multi-Step Form |

#### Related production controls

<a id="related-production-controls-53"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-013 | Production control | Soft Deletes |
| PR-084 | Production control | Account Deletion |
| PR-055 | Production control | Session Expiry |
| PR-004 | Production control | Migrations |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |

### STATE-14.14 Content design notes

<a id="state-14-14-content-design-notes"></a>

**Naming.** Use a name that describes the condition, not the component. 'Unsaved Changes' is a condition the user is in; the component is an implementation detail.

**Reading level.** Aim for plain language at a grade-eight reading level or below. Short sentences, common words, and one idea per sentence.

**Localization.** Allow 30-40% text expansion in layouts. Test with the longest supported locale and with right-to-left languages where applicable.

**Error language.** Own the failure. Avoid 'you did something wrong' and avoid technical codes unless they are in a details section for support.

### STATE-14.15 Design review questions

<a id="state-14-15-design-review-questions"></a>

- Can a first-time user explain what unsaved changes means without help?
- Does the state preserve the user's work and context?
- Is there exactly one primary action, and is it reachable?
- Does the state work with keyboard, screen reader, and 200% zoom?
- What happens if this state persists for ten minutes?
- Is the copy specific enough to act on?

### STATE-14.16 Definition of done

<a id="state-14-16-definition-of-done"></a>

- [ ] The trigger condition is documented and reproducible.
- [ ] All anatomy elements are present and visually consistent.
- [ ] Copy is final, reviewed by content design, and localized where required.
- [ ] Keyboard and screen reader behavior is verified.
- [ ] Loading, error, and recovery transitions are handled.
- [ ] State-level analytics are implemented and validated.
- [ ] QA has executed the test matrix on the smallest and largest supported screens.

### STATE-14.17 Copy variants

<a id="state-14-17-copy-variants"></a>

Write several variants and test them with users. The best variant is usually the most specific, not the shortest. A longer message that tells the user exactly what to do beats a short message that leaves them guessing.

| Variant | When to use it | Example |
| --- | --- | --- |
| Minimal | The user is experienced and the state is self-explanatory. | Unsaved changes |
| Guided | The user needs a next step. | You have unsaved edits in 'Project Brief'. Do you want to save before leaving? |
| Reassuring | The user may be anxious about data loss. | Your work is saved on this device. |
| Apologetic | The failure was the system's fault. | Something went wrong on our side. Please try again. |
| Technical | The audience is an administrator or developer. | Request failed with status 503. Check the service logs. |

### STATE-14.18 Visual states matrix

<a id="state-14-18-visual-states-matrix"></a>

A state is not a single screen. It changes across themes, viewport sizes, text sizes, and input methods. The matrix below defines the variants that must be checked before the state is considered done.

| Variant | Requirement |
| --- | --- |
| Light theme | Contrast meets WCAG AA and hierarchy remains clear. |
| Dark theme | Colors are adjusted, not simply inverted; contrast remains sufficient. |
| Small viewport | Content reflows without horizontal scrolling. |
| Large text | Text expands to 200% without clipping or overlap. |
| Keyboard focus | Focus is visible and lands on the first actionable element. |
| Reduced motion | The state communicates without animation. |

### STATE-14.19 Analytics events

<a id="state-14-19-analytics-events"></a>

Instrument the state itself so that the team can see how often it occurs, how long it persists, and whether users recover. State-level events are often more diagnostic than page-level events.

| Event | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state-14_viewed | The state becomes visible | screen, context, session_id | Measure frequency |
| state-14_action | The user activates the primary action | action, screen, session_id | Measure recovery |
| state-14_abandoned | The user leaves without acting | screen, duration, session_id | Measure friction |
| state-14_error | The state fails to render | error_code, component | Measure defects |
| state-14_duration | The state persists beyond the expected duration | duration_ms, screen | Measure performance |

### STATE-14.20 Accessibility acceptance criteria

<a id="state-14-20-accessibility-acceptance-criteria"></a>

These criteria are the minimum for the state to be considered accessible. They are written to be testable, not aspirational.

- [ ] The state is announced to screen readers without stealing focus.
- [ ] All actions are reachable and operable with a keyboard.
- [ ] The primary action has an accessible name that matches its visible label.
- [ ] Color is not the only indicator of state or severity.
- [ ] Text contrast meets 4.5:1 and non-text contrast meets 3:1.
- [ ] The state works at 200% zoom and 320 CSS pixel width.
- [ ] Reduced-motion preferences are respected.
- [ ] Errors identify the problem in text and suggest a correction.

### STATE-14.21 Localization notes

<a id="state-14-21-localization-notes"></a>

Localization affects layout, meaning, and tone. A message that is reassuring in one language may be alarming in another. Plan for text expansion and review with native speakers.

- Allow 30-40% text expansion in all containers.
- Avoid concatenating strings to form sentences; use full phrases.
- Use locale-aware formatting for dates, numbers, and currency.
- Review icons and colors for cultural meaning.
- Test with the longest supported locale and with right-to-left languages where supported.
- Do not rely on machine translation for error or legal text.

### STATE-14.22 Common questions

<a id="state-14-22-common-questions"></a>

**Should this state be a full screen or an inline element?** Depends on the stakes. A blocking state that prevents progress should be visible and explained; a transient state should be inline and non-blocking. For Unsaved Changes, follow the visual specification in section STATE-14.6 and keep the state proportional to the consequence for the user.

**How long should it persist?** Until the condition resolves or the user chooses an action. A state that persists without explanation becomes a dead end. Add a timeout or an escalation path if the condition can last indefinitely.

**What if the user arrives from a deep link?** Preserve the destination and the state. If authentication or onboarding is required, explain why and restore the exact context afterward.

**What if the state repeats?** Repeated states signal a systemic problem. Track frequency, investigate the cause, and fix the upstream issue rather than polishing the state.

**What is the minimum viable version?** A clear message, one action, and a way out. Everything else is an enhancement.

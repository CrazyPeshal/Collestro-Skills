# Volume 8 - Design system, accessibility, content, motion, and performance

<a id="volume-8-design-system-accessibility-content-motion-and-performance"></a>

This volume translates the laws and states into a working design system. It covers component state coverage, WCAG conformance, content systems, motion, performance budgets, and governance. The goal is a system that makes the right thing easy to build and the wrong thing hard to ship.

## Chapter 1: Component state coverage

<a id="chapter-1-component-state-coverage"></a>

Every interactive component must support every state that the user can encounter. A component is not finished when it looks good in its default state; it is finished when loading, empty, error, disabled, focus, and destructive states are designed and tested.

| State | Component requirement |
| --- | --- |
| STATE-01 - Empty State | Show what to do when no content exists yet, and make the first action obvious. |
| STATE-02 - Loading State | Show that content is on its way without freezing the screen or causing layout shifts. |
| STATE-03 - Saving State | Confirm that a save request is in flight and prevent duplicate submissions. |
| STATE-04 - Progress State | Show real numerical progress for operations that take time. |
| STATE-05 - Error State | Explain what went wrong in plain words and offer an instant recovery path. |
| STATE-06 - Permission Denied | Tell users why access is restricted and who can grant it. |
| STATE-07 - Success State | Confirm that an action succeeded and guide the user toward the next step. |
| STATE-08 - No Results State | Help users recover when their search or filters return zero matches. |
| STATE-09 - Validation State | Highlight errors inline, right next to the offending input, and explain how to fix them. |
| STATE-10 - Warning State | Warn users before destructive or irreversible actions take place. |
| STATE-11 - Offline State | Keep cached data readable and protect user work without internet. |
| STATE-12 - Reconnecting State | Show automatic reconnection status without alarming the user or resetting their work. |
| STATE-13 - Session Expired | Ask for re-authentication while preserving unsaved work. |
| STATE-14 - Unsaved Changes | Prevent accidental loss when navigating away from dirty forms. |
| STATE-15 - Partial Success | Distinguish successful items from failed ones in batch tasks. |
| STATE-16 - Disabled State | Explain why an action cannot be performed yet and how to enable it. |
| STATE-17 - Confirmation State | Confirm deliberate human intent for high-impact actions. |
| STATE-18 - Timeout State | Prevent duplicate charges and submissions when external servers take too long. |
| STATE-19 - Conflict State | Protect concurrent edits when another person changes the same record. |
| STATE-20 - Upload / Download State | Provide visibility and individual controls for multi-file transfers. |
| STATE-21 - Background Processing | Let users continue other work while heavy tasks run in the background. |
| STATE-22 - Cancelled State | Confirm that a process was aborted cleanly and temporary state was cleaned up. |
| STATE-23 - Maintenance State | Communicate planned downtime clearly with an expected completion time. |
| STATE-24 - First-Time User | Welcome brand-new users with an actionable activation path. |
| STATE-25 - Completion State | Celebrate milestones and bridge users smoothly into the main workflow. |
| STATE-26 - Hover / Focus / Pressed | Provide immediate tactile visual feedback across all input methods. |
| STATE-27 - Instant Update & Undo (Optimistic UI) | Update the UI immediately and roll back gracefully if the server fails. |
| STATE-28 - Undo State | Let users reverse destructive actions within a timed window. |
| STATE-29 - Too Many Requests | Enforce rate limits with a visible countdown so users know exactly when they can retry. |
| STATE-30 - Waiting in Queue | Show real queue positions and estimated wait times during traffic peaks. |
| STATE-31 - Old Data State | Indicate when displayed metrics are cached and offer an easy refresh. |
| STATE-32 - Sync State | Make cloud synchronization transparent, continuous, and reliable. |
| STATE-33 - Multi-Step Form | Show clear progress and preserve entered data across every step. |
| STATE-34 - Accessibility State | Ensure clean readability, strong contrast, and full keyboard control. |
| STATE-35 - Update Required | Guide users smoothly to the app store for mandatory version upgrades. |
| STATE-36 - Deferred Deep Link | Deliver a user to the content they opened before login or onboarding, without losing intent. |
| STATE-37 - OS Permission Primer | Explain why an operating system permission is needed before the system prompt appears. |
| STATE-38 - Quota / Credit Exhausted | Explain that a usage limit has been reached and provide a clear path forward. |
| STATE-39 - Read-Only Mode | Preserve access to data while disabling mutations that cannot be safely performed. |
| STATE-40 - Deprecation & Sunset Notice | Communicate the end of a feature or API with enough lead time and a migration path. |
| STATE-41 - Streaming Partial Output | Show AI or long-form output as it arrives so users can start reading and stop generation. |
| STATE-42 - Infinite Scroll End | Mark the end of an infinite list clearly so users know there is no more content. |
| STATE-43 - Idle Timeout Warning | Warn users before an idle session expires so they can extend it without losing work. |
| STATE-44 - Storage Limit Reached | Explain that a storage quota is full and help users free space or expand it. |
| STATE-45 - Background Refresh (Pull-to-Refresh) | Refresh content without blocking the user or discarding their current context. |

**Coverage rule.** For each component, enumerate the states that can occur in the product. If a state cannot occur, document why. If a state can occur but has no design, the component is incomplete.

### 1.1 State coverage checklist

<a id="1-1-state-coverage-checklist"></a>

- [ ] Default, hover, focus, active, disabled, loading, error, empty, and success states are designed.
- [ ] Focus is visible and managed for keyboard and assistive technology.
- [ ] Disabled states explain why the action is unavailable.
- [ ] Loading states match the final layout and avoid layout shift.
- [ ] Error states name the problem and offer a recovery path.
- [ ] Empty states explain what is missing and provide a next action.
- [ ] Destructive states confirm intent and preserve a safe exit.
- [ ] States are consistent across the component family.

## Chapter 2: Accessibility conformance

<a id="chapter-2-accessibility-conformance"></a>

WCAG 2.2 AA is the baseline for public-facing products. The catalog below summarizes the success criteria and the practical implementation for each. Automated tools catch a subset; manual testing is required for the rest.

| Criterion | Name | Requirement | Implementation |
| --- | --- | --- | --- |
| 1.1.1 | Non-text content | All non-text content has a text alternative. | Decorative images have empty alt; meaningful images describe their purpose. |
| 1.2.1 | Audio-only and video-only | Prerecorded media has an alternative. | Provide a transcript or audio description. |
| 1.3.1 | Info and relationships | Structure is programmatically determinable. | Use headings, lists, landmarks, and table headers. |
| 1.3.2 | Meaningful sequence | Reading order is logical. | DOM order matches visual order. |
| 1.3.4 | Orientation | Content is not locked to a single orientation. | Support portrait and landscape. |
| 1.4.1 | Use of color | Color is not the only means of conveying information. | Pair color with text, icons, or patterns. |
| 1.4.2 | Audio control | Auto-playing audio can be paused or stopped. | Avoid autoplay; provide a visible control. |
| 1.4.3 | Contrast minimum | Text has at least 4.5:1 contrast. | Test all text and states. |
| 1.4.4 | Resize text | Text can be resized to 200% without loss. | Use relative units and reflow. |
| 1.4.5 | Images of text | Text is used rather than images of text. | Use real text except for logos. |
| 1.4.10 | Reflow | Content reflows at 320 CSS pixels. | Avoid horizontal scrolling. |
| 1.4.11 | Non-text contrast | UI components and graphics have 3:1 contrast. | Test borders, icons, and focus indicators. |
| 1.4.12 | Text spacing | Text remains readable with user styles. | Avoid fixed heights and overlapping. |
| 1.4.13 | Content on hover or focus | Hover content is dismissible, hoverable, and persistent. | Use accessible tooltips and menus. |
| 2.1.1 | Keyboard | All functionality is keyboard operable. | Test every action without a mouse. |
| 2.1.2 | No keyboard trap | Focus can move away from any component. | Provide a visible exit and Escape. |
| 2.1.4 | Character key shortcuts | Single-character shortcuts can be turned off. | Avoid single-key shortcuts or allow remapping. |
| 2.2.1 | Timing adjustable | Time limits can be extended. | Warn before expiry and allow extension. |
| 2.2.2 | Pause, stop, hide | Moving content can be paused. | Respect reduced motion and provide controls. |
| 2.3.1 | Three flashes | No content flashes more than three times per second. | Avoid flashing animations. |
| 2.4.1 | Bypass blocks | A mechanism skips repeated blocks. | Provide skip links. |
| 2.4.2 | Page titled | Pages have descriptive titles. | Write unique titles per route. |
| 2.4.3 | Focus order | Focus order preserves meaning. | Keep DOM order logical. |
| 2.4.4 | Link purpose | Link purpose is determinable from text. | Avoid generic 'click here'. |
| 2.4.5 | Multiple ways | Multiple ways exist to find pages. | Provide navigation, search, and sitemap. |
| 2.4.6 | Headings and labels | Headings and labels describe topic or purpose. | Use descriptive headings. |
| 2.4.7 | Focus visible | Keyboard focus is visible. | Never remove focus outlines without replacement. |
| 2.4.11 | Focus not obscured | Focused component is not hidden. | Avoid sticky headers covering focus. |
| 2.5.1 | Pointer gestures | Multipoint or path-based gestures have alternatives. | Provide simple tap alternatives. |
| 2.5.2 | Pointer cancellation | Down-event does not execute the function. | Require up-event or confirmation for destructive actions. |
| 2.5.3 | Label in name | Accessible name contains the visible label. | Keep visible and accessible names aligned. |
| 2.5.4 | Motion actuation | Motion can be disabled and alternatives exist. | Avoid shake-to-action only patterns. |
| 2.5.7 | Dragging movements | Drag has a single-pointer alternative. | Provide buttons or keyboard reordering. |
| 2.5.8 | Target size minimum | Targets are at least 24 by 24 CSS pixels. | Exceed platform minimums for primary actions. |
| 3.1.1 | Language of page | Page language is declared. | Set lang on html. |
| 3.1.2 | Language of parts | Language changes are marked. | Use lang attributes for passages. |
| 3.2.1 | On focus | Focus does not trigger a change of context. | Do not navigate on focus. |
| 3.2.2 | On input | Input does not trigger unexpected context change. | Do not submit on selection without warning. |
| 3.2.3 | Consistent navigation | Navigation is consistent across pages. | Keep menus in the same place. |
| 3.2.4 | Consistent identification | Identical features have identical names. | Use one label per concept. |
| 3.3.1 | Error identification | Errors are described in text. | Do not rely on color alone. |
| 3.3.2 | Labels or instructions | Inputs have labels or instructions. | Associate every input with a label. |
| 3.3.3 | Error suggestion | Errors suggest a correction. | Provide a specific fix. |
| 3.3.4 | Error prevention | Legal and financial errors are reversible or confirmed. | Use review and confirmation for high-stakes actions. |
| 4.1.2 | Name, role, value | Components expose name, role, and value. | Use semantic elements or correct ARIA. |
| 4.1.3 | Status messages | Status messages are announced without focus. | Use role=status and aria-live politely. |

### 2.1 Accessibility testing protocol

<a id="2-1-accessibility-testing-protocol"></a>

1. **Keyboard-only pass**
   Unplug the mouse and complete every critical task with Tab, Shift+Tab, Enter, Space, and arrows.

2. **Screen reader pass**
   Test the critical flows with at least one screen reader, such as VoiceOver or NVDA.

3. **Zoom and reflow**
   Test at 200% zoom and 320 CSS pixel width; no horizontal scrolling or clipped content.

4. **Contrast audit**
   Measure text, borders, icons, and focus indicators against WCAG thresholds.

5. **Motion and timing**
   Verify reduced-motion support and that time limits can be extended.

6. **Forms and errors**
   Verify labels, instructions, error identification, and suggestions.

7. **Documentation**
   Record issues, severity, owner, and retest result.

**Severity model.** Blocker means a user cannot complete a critical task. Critical means a user can complete the task only with significant effort or assistance. Major means the experience is degraded but usable. Minor means a polish issue that does not block.

## Chapter 3: Content design system

<a id="chapter-3-content-design-system"></a>

A content design system defines voice, terminology, structure, and patterns for interface language. It ensures that the product speaks with one voice and that error, empty, and onboarding states follow consistent principles.

| Element | Definition | Example |
| --- | --- | --- |
| Voice | The consistent personality of the product | Calm, direct, respectful |
| Tone | The emotional register in a specific context | Reassuring in errors, celebratory in completion |
| Terminology | The approved words for objects and actions | Project, not workspace or board |
| Grammar | Person, tense, and capitalization | Second person, present tense, sentence case |
| Punctuation | Consistent use of periods, ellipses, and symbols | No periods in button labels |
| Formatting | Dates, numbers, currency, and units | December 4, 2026; 1,250.00 USD |
| Inclusive language | Words that respect all users | Avoid gendered assumptions and idioms |

### 3.1 Error catalog structure

<a id="3-1-error-catalog-structure"></a>

Every error should map to a category, a cause, a user message, and a recovery action. The catalog prevents ad hoc error copy and makes it possible to audit coverage.

| Field | Purpose | Example |
| --- | --- | --- |
| Code | Stable identifier for analytics and support | PAYMENT_DECLINED |
| Category | User-facing grouping | Payment |
| Cause | Why it happened, in plain language | The card was declined by the issuer. |
| Message | What to show the user | Your card was declined. Try another card or contact your bank. |
| Action | The recovery path | Update payment method |
| Reference | Support correlation | Payment ID |
| Severity | Impact and urgency | Blocking |

### 3.2 Copy review checklist

<a id="3-2-copy-review-checklist"></a>

- [ ] Labels describe outcomes, not mechanisms.
- [ ] Errors state what happened, why, and what to do next.
- [ ] Empty states explain what is missing and provide one action.
- [ ] No internal jargon or unexplained acronyms.
- [ ] Reading level is appropriate for the audience.
- [ ] Text expansion is accommodated for localization.
- [ ] No blame, shame, or manipulation.

## Chapter 4: Motion and feedback

<a id="chapter-4-motion-and-feedback"></a>

Motion communicates cause and effect, grouping, and state change. It should be purposeful, short, and interruptible. Motion that delays interaction or ignores user preferences is a defect, not a delight.

| Duration | Use case | Guidance |
| --- | --- | --- |
| 0-100 ms | Immediate feedback for taps and hover | Instant, no delay |
| 100-250 ms | Small state transitions | Fast and unobtrusive |
| 250-400 ms | Larger transitions such as modals and drawers | Smooth but not slow |
| 400-1000 ms | Complex reveals and page transitions | Use sparingly; allow interruption |
| Over 1 second | Celebrations and onboarding sequences | Skippable and reduced-motion aware |

**Reduced motion.** Respect prefers-reduced-motion. Replace parallax, large translations, and autoplay with static transitions. For users with vestibular disorders, motion can cause nausea and dizziness; this is an accessibility requirement, not a preference.

**Common motion patterns.** Fade for subtle state changes; slide for spatial relationships; scale for press feedback; skeleton shimmer for loading; shared-element transitions for navigation; celebration for completion. Each pattern should have a documented purpose and a reduced-motion alternative.

## Chapter 5: Performance budgets

<a id="chapter-5-performance-budgets"></a>

A performance budget is a quantitative limit on the resources a page or interaction may consume. It makes trade-offs explicit and prevents gradual degradation.

| Metric | Target | Measurement | Consequence of breach |
| --- | --- | --- | --- |
| Largest Contentful Paint | Under 2.5 seconds | Field data, p75 | Investigate images, fonts, rendering |
| Interaction to Next Paint | Under 200 milliseconds | Field data, p75 | Reduce main-thread work |
| Cumulative Layout Shift | Under 0.1 | Field data, p75 | Reserve space for media and embeds |
| Time to First Byte | Under 800 milliseconds | Server timing | Optimize server response and CDN |
| Initial JavaScript | Under 200 KB gzipped | Bundle analysis | Code-split and remove dependencies |
| Total page weight | Under 3 MB | Network panel | Compress images and defer media |
| Font load | Under 1 second | Performance panel | Subset and preload fonts |
| API p95 | Under 400 ms | Server metrics | Add indexes, caching, and pagination |

**Enforcement.** Add budget checks to CI. Fail the build when a critical budget is exceeded, or require an explicit exception with an expiry date. Review budgets quarterly as device capabilities and user expectations change.

## Chapter 6: Design system governance

<a id="chapter-6-design-system-governance"></a>

A design system is a product with users, not a library with files. Governance defines ownership, contribution, versioning, and deprecation. Without governance, the system drifts into an unmaintained archive.

| Role | Responsibility |
| --- | --- |
| System owner | Accountable for adoption, quality, and roadmap. |
| Designer contributor | Proposes and documents components and patterns. |
| Engineer contributor | Implements components, tests states, and maintains code. |
| Content designer | Owns terminology, copy patterns, and localization readiness. |
| Accessibility specialist | Reviews conformance and testing practices. |
| Product manager | Prioritizes system work against product work. |

**Cadence.** Review contributions weekly, release monthly, audit accessibility quarterly, and survey adopters twice a year. Publish a changelog and a migration guide with every breaking change.

**Adoption metrics.** Track the percentage of screens using system components, the number of duplicate components, the time to build a new screen, and the accessibility defect rate. Adoption is the only proof that the system is useful.

## Chapter 7: Component specification library

<a id="chapter-7-component-specification-library"></a>

The library below defines the components that appear in most product interfaces. Each specification states the purpose, anatomy, states, accessibility requirements, and common variants. Treat it as a baseline; customize the visual language without weakening the behavior.

### 7.1 Button

<a id="7-1-button"></a>

**Purpose.** Triggers an action.

**Anatomy.** Label, optional icon, optional state indicator.

**States.** Default, hover, focus, active, disabled, loading, error

**Accessibility.** Use a verb-plus-object label; never remove focus visibility.

| Aspect | Detail |
| --- | --- |
| Variants | Primary, secondary, tertiary, destructive, icon-only. |
| Review question | Does the button behave predictably in every state, including keyboard and screen reader? |

### 7.2 Input

<a id="7-2-input"></a>

**Purpose.** Collects a single line of text.

**Anatomy.** Label, field, help text, error text, optional prefix or suffix.

**States.** Default, focus, filled, error, disabled, readonly

**Accessibility.** Associate the label; use aria-invalid and aria-describedby for errors.

| Aspect | Detail |
| --- | --- |
| Variants | Text, email, password, search, number. |
| Review question | Does the input behave predictably in every state, including keyboard and screen reader? |

### 7.3 Select

<a id="7-3-select"></a>

**Purpose.** Chooses one option from a list.

**Anatomy.** Label, trigger, listbox, options, optional clear.

**States.** Default, open, focus, selected, disabled, error

**Accessibility.** Use a native select when possible; manage focus and keyboard for custom lists.

| Aspect | Detail |
| --- | --- |
| Variants | Single, multi, searchable, combobox. |
| Review question | Does the select behave predictably in every state, including keyboard and screen reader? |

### 7.4 Checkbox

<a id="7-4-checkbox"></a>

**Purpose.** Selects one or more independent options.

**Anatomy.** Box, label, optional description.

**States.** Default, checked, indeterminate, focus, disabled, error

**Accessibility.** Do not rely on color alone; expose mixed state semantically.

| Aspect | Detail |
| --- | --- |
| Variants | Single, group, indeterminate. |
| Review question | Does the checkbox behave predictably in every state, including keyboard and screen reader? |

### 7.5 Radio

<a id="7-5-radio"></a>

**Purpose.** Selects one option from a mutually exclusive set.

**Anatomy.** Button, label, optional description.

**States.** Default, selected, focus, disabled

**Accessibility.** Group with a fieldset and legend; arrow keys move focus.

| Aspect | Detail |
| --- | --- |
| Variants | Card, inline, button style. |
| Review question | Does the radio behave predictably in every state, including keyboard and screen reader? |

### 7.6 Toggle

<a id="7-6-toggle"></a>

**Purpose.** Switches a setting on or off.

**Anatomy.** Track, thumb, label, optional state text.

**States.** Default, on, off, focus, disabled, loading

**Accessibility.** Use role=switch and expose the current state; do not use for immediate destructive actions.

| Aspect | Detail |
| --- | --- |
| Variants | With label, with description, with confirmation. |
| Review question | Does the toggle behave predictably in every state, including keyboard and screen reader? |

### 7.7 Modal

<a id="7-7-modal"></a>

**Purpose.** Interrupts the task for a focused decision.

**Anatomy.** Backdrop, dialog, heading, body, actions, close.

**States.** Open, closing, loading, error

**Accessibility.** Trap focus, set role=dialog, restore focus on close, support Escape.

| Aspect | Detail |
| --- | --- |
| Variants | Confirmation, form, information, full-screen. |
| Review question | Does the modal behave predictably in every state, including keyboard and screen reader? |

### 7.8 Drawer

<a id="7-8-drawer"></a>

**Purpose.** Shows supplemental content from an edge.

**Anatomy.** Backdrop, panel, header, body, footer.

**States.** Open, closing, loading, error

**Accessibility.** Trap focus, label the panel, support Escape, preserve background scroll lock.

| Aspect | Detail |
| --- | --- |
| Variants | Right, left, bottom, full-height. |
| Review question | Does the drawer behave predictably in every state, including keyboard and screen reader? |

### 7.9 Tooltip

<a id="7-9-tooltip"></a>

**Purpose.** Shows a short contextual hint.

**Anatomy.** Trigger, bubble, optional arrow.

**States.** Default, open, closing, focus

**Accessibility.** Do not put essential information in a tooltip; make it hoverable and dismissible.

| Aspect | Detail |
| --- | --- |
| Variants | Top, bottom, left, right, rich. |
| Review question | Does the tooltip behave predictably in every state, including keyboard and screen reader? |

### 7.10 Tabs

<a id="7-10-tabs"></a>

**Purpose.** Organizes related content into panels.

**Anatomy.** Tab list, tabs, panels.

**States.** Default, active, focus, disabled, loading

**Accessibility.** Use role=tablist, aria-selected, and arrow-key navigation.

| Aspect | Detail |
| --- | --- |
| Variants | Horizontal, vertical, pill, underline. |
| Review question | Does the tabs behave predictably in every state, including keyboard and screen reader? |

### 7.11 Accordion

<a id="7-11-accordion"></a>

**Purpose.** Expands and collapses sections.

**Anatomy.** Headers, panels, optional icon.

**States.** Default, expanded, focus, disabled, loading

**Accessibility.** Use aria-expanded and aria-controls; keep the header keyboard operable.

| Aspect | Detail |
| --- | --- |
| Variants | Single, multiple, nested. |
| Review question | Does the accordion behave predictably in every state, including keyboard and screen reader? |

### 7.12 Table

<a id="7-12-table"></a>

**Purpose.** Displays structured data for scanning and comparison.

**Anatomy.** Header, rows, columns, optional footer, actions.

**States.** Default, hover, selected, sorted, loading, empty, error

**Accessibility.** Use semantic table markup; provide a caption and sortable headers with aria-sort.

| Aspect | Detail |
| --- | --- |
| Variants | Data table, comparison, matrix, responsive cards. |
| Review question | Does the table behave predictably in every state, including keyboard and screen reader? |

### 7.13 Card

<a id="7-13-card"></a>

**Purpose.** Groups related content into a discrete unit.

**Anatomy.** Container, header, body, footer, optional media.

**States.** Default, hover, selected, loading, error

**Accessibility.** Do not make the entire card clickable unless it is one action; use a clear link.

| Aspect | Detail |
| --- | --- |
| Variants | Product, article, stat, summary. |
| Review question | Does the card behave predictably in every state, including keyboard and screen reader? |

### 7.14 Avatar

<a id="7-14-avatar"></a>

**Purpose.** Represents a person or entity.

**Anatomy.** Image, initials, optional status.

**States.** Default, hover, loading

**Accessibility.** Provide an accessible name and hide decorative images.

| Aspect | Detail |
| --- | --- |
| Variants | Image, initials, group, status. |
| Review question | Does the avatar behave predictably in every state, including keyboard and screen reader? |

### 7.15 Badge

<a id="7-15-badge"></a>

**Purpose.** Communicates a status or count.

**Anatomy.** Label, optional icon, optional number.

**States.** Default, hover, focus

**Accessibility.** Do not rely on color alone; provide a text label.

| Aspect | Detail |
| --- | --- |
| Variants | Status, count, new, success, warning, danger. |
| Review question | Does the badge behave predictably in every state, including keyboard and screen reader? |

### 7.16 Toast

<a id="7-16-toast"></a>

**Purpose.** Shows a transient message.

**Anatomy.** Container, message, optional action, optional timer.

**States.** Default, entering, leaving, action

**Accessibility.** Use role=status for informational messages and role=alert for urgent ones; allow time to read.

| Aspect | Detail |
| --- | --- |
| Variants | Success, error, info, action. |
| Review question | Does the toast behave predictably in every state, including keyboard and screen reader? |

### 7.17 Pagination

<a id="7-17-pagination"></a>

**Purpose.** Divides content into pages.

**Anatomy.** Previous, next, page numbers, optional summary.

**States.** Default, active, focus, disabled, loading

**Accessibility.** Label the current page and provide previous and next controls.

| Aspect | Detail |
| --- | --- |
| Variants | Numbered, compact, load more, infinite scroll. |
| Review question | Does the pagination behave predictably in every state, including keyboard and screen reader? |

### 7.18 Date picker

<a id="7-18-date-picker"></a>

**Purpose.** Selects a date or range.

**Anatomy.** Trigger, calendar, inputs, optional shortcuts.

**States.** Default, open, selected, focus, disabled, error

**Accessibility.** Use a native picker where possible; provide keyboard navigation and a text input alternative.

| Aspect | Detail |
| --- | --- |
| Variants | Single, range, time, month. |
| Review question | Does the date picker behave predictably in every state, including keyboard and screen reader? |

### 7.19 File upload

<a id="7-19-file-upload"></a>

**Purpose.** Collects one or more files.

**Anatomy.** Dropzone, button, file list, progress, errors.

**States.** Default, drag over, uploading, success, error, cancelled

**Accessibility.** Label the input; provide a visible button and per-file status.

| Aspect | Detail |
| --- | --- |
| Variants | Single, multiple, drag and drop, resumable. |
| Review question | Does the file upload behave predictably in every state, including keyboard and screen reader? |

### 7.20 Search

<a id="7-20-search"></a>

**Purpose.** Finds content by keyword.

**Anatomy.** Input, submit, clear, suggestions, results.

**States.** Default, focus, loading, results, no results, error

**Accessibility.** Associate the label; announce result counts and manage focus in suggestions.

| Aspect | Detail |
| --- | --- |
| Variants | Instant, submit, filtered, global. |
| Review question | Does the search behave predictably in every state, including keyboard and screen reader? |

## Chapter 8: Design token reference

<a id="chapter-8-design-token-reference"></a>

Tokens are the smallest design decisions. The reference below defines a minimal, accessible token set. Use semantic names so that a theme change does not require redesigning components.

| Token | Value | Usage | Accessibility note |
| --- | --- | --- | --- |
| color.surface | #FFFFFF | Page background | Ensure text contrast. |
| color.surface.muted | #F5F5F5 | Secondary panels | Do not use for body text. |
| color.text.primary | #111111 | Primary text | Contrast at least 4.5:1. |
| color.text.secondary | #555555 | Supporting text | Contrast at least 4.5:1. |
| color.border.subtle | #E5E5E5 | Dividers and borders | Non-text contrast at least 3:1 for controls. |
| color.primary | #2563EB | Primary actions | White text must meet contrast. |
| color.primary.hover | #1D4ED8 | Primary hover | Distinct from default. |
| color.danger | #DC2626 | Destructive actions and errors | Pair with icon and text. |
| color.success | #16A34A | Success states | Pair with icon and text. |
| color.warning | #D97706 | Warnings | Pair with icon and text. |
| color.focus | #1D4ED8 | Focus ring | At least 3:1 against adjacent colors. |
| space.1 | 4px | Tight internal spacing | Use consistently within components. |
| space.2 | 8px | Default internal spacing | Most component padding. |
| space.3 | 12px | Related element spacing | Between label and field. |
| space.4 | 16px | Component spacing | Between cards or rows. |
| space.6 | 24px | Section spacing | Between groups. |
| space.8 | 32px | Large section spacing | Between page sections. |
| radius.sm | 4px | Small controls | Consistent within a family. |
| radius.md | 8px | Buttons and inputs | Default control radius. |
| radius.lg | 12px | Cards and panels | Larger surfaces. |
| shadow.sm | 0 1px 2px rgba(0,0,0,0.06) | Subtle elevation | Do not rely on shadow alone for hierarchy. |
| shadow.md | 0 4px 12px rgba(0,0,0,0.08) | Cards and popovers | Reserve for elevated surfaces. |
| font.size.xs | 12px | Captions and metadata | Do not use for long-form reading. |
| font.size.sm | 14px | Secondary text | Minimum for readable body text. |
| font.size.md | 16px | Body text | Default reading size. |
| font.size.lg | 20px | Section headings | Pair with a clear hierarchy. |
| font.size.xl | 24px | Page headings | One per view. |
| line.height.tight | 1.2 | Headings | Do not use for body text. |
| line.height.normal | 1.5 | Body text | Comfortable reading. |
| line.height.loose | 1.7 | Long-form reading | Use for articles. |
| duration.fast | 100ms | Immediate feedback | No delay for interaction. |
| duration.base | 200ms | State transitions | Smooth but not slow. |
| duration.slow | 400ms | Large transitions | Allow interruption. |
| easing.standard | cubic-bezier(0.2, 0, 0, 1) | Most transitions | Consistent motion language. |
| easing.out | cubic-bezier(0, 0, 0.2, 1) | Entering elements | Decelerate into place. |
| easing.in | cubic-bezier(0.4, 0, 1, 1) | Exiting elements | Accelerate out. |

## Chapter 9: Content pattern library

<a id="chapter-9-content-pattern-library"></a>

Content patterns are reusable solutions for recurring language problems. Each pattern states the situation, the pattern, and an example.

| Situation | Pattern | Example |
| --- | --- | --- |
| First-run empty state | Name what is missing, explain why it matters, offer one action. | No projects yet. Keep your work in one place. Create project. |
| No search results | Echo the query, suggest alternatives, offer a reset. | No results for 'xyz'. Try a broader term or clear filters. |
| Validation error | Name the problem and the fix, with an example. | Enter a valid email such as name@company.com. |
| Recoverable error | State what happened, reassure about data, offer retry. | We could not load your projects. Your work is safe. Try again. |
| Destructive confirmation | Name the object, state the consequence, use verb labels. | Delete project? All 42 files will be permanently erased. Delete project / Cancel. |
| Success confirmation | State what happened and provide a reference and next step. | Invoice #1042 sent to client@company.com. View invoice. |
| Offline | State the condition, reassure about saved work, offer recovery. | You are offline. Drafts are saved on this device. Check connection. |
| Rate limited | Explain the reason, show the wait, offer an alternative. | Too many attempts. Retry in 45 seconds. Email me a login link. |
| Permission denied | Name the required role and who can grant it. | You need Workspace Admin rights. Request admin access. |
| Session expired | Explain the reason, preserve work, offer sign-in. | Your session expired. Your work is saved. Sign in and continue. |
| Quota reached | Show exact usage, reset date, and upgrade path. | 1,000 of 1,000 credits used. Resets January 1. Upgrade plan. |
| Deprecation | State the date, impact, and migration path. | API v1 retires March 31, 2026. Read the migration guide. |
| Loading | Say what is happening and set an expectation. | Loading projects. This usually takes a second. |
| Partial success | Separate successes from failures and scope the retry. | 8 of 10 files uploaded. Retry 2 failed files. |
| Conflict | Name the other editor, show the diff, preserve both versions. | Alex saved a new version 2 minutes ago. Review and merge. |

## Chapter 10: Accessibility testing matrix

<a id="chapter-10-accessibility-testing-matrix"></a>

The matrix below defines the minimum tests for each component family. Automated tools catch a subset; manual testing with keyboard and a screen reader is required for the rest.

| Component family | Keyboard | Screen reader | Zoom and reflow | Contrast |
| --- | --- | --- | --- | --- |
| Buttons and links | Tab and activate | Name and role announced | No clipping at 200% | 3:1 against background |
| Inputs and selects | Tab, type, arrows | Label, role, value, error | Labels remain adjacent | 4.5:1 text |
| Modals and drawers | Trap, Escape, restore | Dialog name announced | Content scrolls within | Backdrop does not obscure |
| Tables | Arrow navigation where supported | Headers and caption announced | Reflow to cards | Header text readable |
| Tabs and accordions | Arrow keys and Enter | Selected and expanded states | Panels remain readable | Active state visible |
| Media and charts | Visible controls | Text alternative and description | Captions remain visible | Not color-only |
| Notifications | Focus not stolen | Status announced politely | Text remains readable | Icon and text paired |

## Chapter 11: Design system review checklist

<a id="chapter-11-design-system-review-checklist"></a>

- [ ] Semantic tokens are defined and documented.
- [ ] Every component has every state designed.
- [ ] Accessibility requirements are documented and tested.
- [ ] Content patterns are documented.
- [ ] Motion is purposeful and reduced-motion aware.
- [ ] Performance budgets are enforced.
- [ ] Ownership and contribution process are clear.
- [ ] Adoption is measured.
- [ ] Deprecated components have a migration path.

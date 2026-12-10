# Accessibility — WCAG 2.2, ARIA, and Platform Guidance

Part of `collestro-design`. A working reference, not a substitute for the standards. Verify specific success-criterion wording against the W3C text before making compliance claims.

## Table of contents

1. [Scope and conformance](#scope-and-conformance)
2. [POUR](#pour)
3. [What WCAG 2.2 added](#what-wcag-22-added)
4. [Key success criteria in practice](#key-success-criteria-in-practice)
5. [ARIA rules](#aria-rules)
6. [Common patterns](#common-patterns)
7. [Material 3 and Apple HIG notes](#material-3-and-apple-hig-notes)
8. [Testing method](#testing-method)
9. [Checklist](#checklist)

## Scope and conformance

WCAG (Web Content Accessibility Guidelines) is published by the W3C. WCAG 2.2 became a W3C Recommendation in October 2023 and is backwards compatible with 2.1: content that meets 2.2 also meets 2.1 and 2.0. Levels are A, AA, AAA. AA is the common legal and procurement target. Automated tools detect only a minority of issues, so manual keyboard and screen-reader testing is required.

## POUR

- **Perceivable:** information is presentable in ways users can perceive (text alternatives, captions, contrast, adaptable layout).
- **Operable:** interface components can be operated (keyboard, enough time, no seizures, navigable, input modalities).
- **Understandable:** content and operation are understandable (readable, predictable, input assistance).
- **Robust:** content works with current and future assistive technologies (valid, name-role-value).

## What WCAG 2.2 added

New success criteria in 2.2 (A/AA unless noted):

| SC | Name | Level | Practical meaning |
|---|---|---|---|
| 2.4.11 | Focus Not Obscured (Minimum) | AA | A focused element is not entirely hidden by sticky headers or banners |
| 2.4.12 | Focus Not Obscured (Enhanced) | AAA | No part is hidden |
| 2.4.13 | Focus Appearance | AAA | Focus indicator is sufficiently large and contrasting |
| 2.5.7 | Dragging Movements | AA | Every drag has a single-pointer alternative |
| 2.5.8 | Target Size (Minimum) | AA | Targets at least 24×24 CSS px, with spacing exceptions |
| 3.2.6 | Consistent Help | A | Help mechanisms appear in the same relative place across pages |
| 3.3.7 | Redundant Entry | A | Do not require re-entering information already provided in the same process |
| 3.3.8 | Accessible Authentication (Minimum) | AA | No cognitive-function test (memorising, transcribing) unless an alternative exists; allow paste and password managers |
| 3.3.9 | Accessible Authentication (Enhanced) | AAA | Stricter version |

Success criterion 4.1.1 Parsing was removed in 2.2 as obsolete.

## Key success criteria in practice

| SC | Requirement | How to meet it |
|---|---|---|
| 1.1.1 Non-text Content (A) | Text alternatives | Meaningful `alt`; `alt=""` for decoration; accessible name on icon buttons |
| 1.3.1 Info and Relationships (A) | Structure is programmatic | Use headings, lists, tables with headers, `label` |
| 1.3.5 Identify Input Purpose (AA) | Autocomplete tokens | `autocomplete="email"`, `"given-name"`, etc. |
| 1.4.3 Contrast (Minimum) (AA) | 4.5:1 text; 3:1 large text (18 pt, or 14 pt bold) | Compute with a tool |
| 1.4.10 Reflow (AA) | No two-dimensional scrolling at 320 CSS px width | Responsive layout; avoid fixed widths |
| 1.4.11 Non-text Contrast (AA) | 3:1 for UI components and meaningful graphics | Borders, icons, focus rings |
| 1.4.12 Text Spacing (AA) | No loss with increased spacing | Avoid fixed-height text containers |
| 1.4.13 Content on Hover or Focus (AA) | Dismissible, hoverable, persistent | Tooltips can be dismissed with Esc and hovered |
| 2.1.1 Keyboard (A) | All functionality via keyboard | Native controls; test Tab, Shift+Tab, Enter, Space, arrows |
| 2.1.2 No Keyboard Trap (A) | Focus can leave | Modal traps are allowed only with a documented way out (Esc, close) |
| 2.4.1 Bypass Blocks (A) | Skip mechanism | Skip link, landmarks |
| 2.4.3 Focus Order (A) | Meaningful sequence | DOM order matches visual order |
| 2.4.7 Focus Visible (AA) | Visible indicator | Do not remove `outline` without a replacement |
| 3.3.1 / 3.3.3 Error Identification / Suggestion (A/AA) | Errors are described in text with a suggestion | Inline text, `aria-describedby` |
| 4.1.2 Name, Role, Value (A) | Components expose these | Native elements or correct ARIA |
| 4.1.3 Status Messages (AA) | Announce without focus | `role="status"` or `aria-live="polite"` |

## ARIA rules

From the W3C "Using ARIA" guidance:

1. **Prefer native HTML.** Use `<button>`, not `<div role="button">`.
2. **Do not change native semantics** unless you must.
3. **All interactive ARIA controls must be keyboard operable.**
4. **Do not use `role="presentation"` or `aria-hidden="true"` on focusable elements.**
5. **All interactive elements need an accessible name.**

Additional practice:
- ARIA changes what assistive technology is told, not behaviour. You must implement the keyboard model yourself.
- No ARIA is better than bad ARIA. Test with a screen reader.
- Follow the ARIA Authoring Practices Guide (APG) patterns for composite widgets (tabs, menus, combobox, dialog).

## Common patterns

**Dialog.** Prefer the native `<dialog>` with `showModal()`: it provides focus containment and inert background. Name it with `aria-labelledby`. Return focus to the trigger on close. Esc closes.

**Form field.**
```html
<label for="email">Email</label>
<input id="email" name="email" type="email" autocomplete="email"
       aria-describedby="email-hint email-error" aria-invalid="true">
<p id="email-hint">We only use this for receipts.</p>
<p id="email-error">Enter an address like name@example.com.</p>
```

**Icon button.**
```html
<button type="button" aria-label="Close"><svg aria-hidden="true" focusable="false">…</svg></button>
```

**Live status.**
```html
<div role="status" aria-live="polite">Saved</div>
```

**Skip link.** First focusable element, visible on focus, targets `<main id="main">`.

**Tabs (APG).** `role="tablist"`, `role="tab"` with `aria-selected`, `role="tabpanel"`; arrow keys move between tabs; Tab moves into the panel.

## Material 3 and Apple HIG notes

- **Material 3** specifies touch targets of at least 48×48 dp, contrast through its tonal palettes, and state layers for hover, focus, and press. Dynamic colour must be checked for contrast after user theming.
- **Apple Human Interface Guidelines** recommend a minimum hit region of 44×44 pt, support for Dynamic Type, VoiceOver labels and traits, and Reduce Motion. Use system controls where possible for built-in accessibility.
- Platform conventions (back gesture, navigation structure) are themselves accessibility features because they are familiar; follow them unless there is evidence otherwise.

## Testing method

1. Automated scan (axe, Lighthouse, or equivalent) to catch the easy third.
2. Keyboard-only pass: Tab through, operate every control, check focus visibility and order, verify no traps.
3. Screen reader pass (NVDA + Firefox or Chrome on Windows; VoiceOver on macOS and iOS; TalkBack on Android) for core flows.
4. Zoom to 200% and 400% (320 px reflow); text-spacing override; forced colours mode.
5. Reduced motion and dark mode.
6. Real users with disabilities when possible.

State in the delivery what was and was not tested.

## Checklist

- [ ] Native elements used; ARIA only where needed and tested.
- [ ] Every control has an accessible name and visible focus.
- [ ] Contrast computed: text 4.5:1, large text and UI 3:1.
- [ ] Targets at least 24×24 CSS px (44 on touch).
- [ ] No drag-only interactions; no redundant entry; authentication allows paste and password managers.
- [ ] Errors identified in text, associated with fields, and announced.
- [ ] Keyboard path complete; no traps; focus not hidden by sticky UI.
- [ ] Reflow at 320 px, 200% zoom, text-spacing override.
- [ ] Reduced motion honoured.
- [ ] Screen-reader pass recorded or its absence disclosed.

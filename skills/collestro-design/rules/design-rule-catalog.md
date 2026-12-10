# Design Rule Catalog - R-DSN-01 to R-DSN-60

Part of `collestro-design`. This file is the enforceable rule layer of the skill: sixty numbered rules, each carrying an RFC 2119 strength keyword, a rationale, a verification method, a minimal good/bad pair, and an edge-case note. The [entry point](../../collestro-design/SKILL.md) explains the workflow (FRAME, TOKENS, LOGIC, CRITIQUE, CRAFT, BUILD, AUDIT, SECURE, DELIVER) and why each step exists; this catalog states what must be true when a step is done. Rules cite the law files for evidence and the conflict manual for decisions instead of restating either.

## Corpus map

| File | Role relative to this catalog |
|---|---|
| [collestro-design.md](../../collestro-design/SKILL.md) | Entry point: the 14-section protocol; cited here as "entry point section N" |
| [laws/ux-laws.md](../laws/ux-laws.md) | Named UX laws with origin, application, anti-examples; cited by law name |
| [laws/ux-laws-encyclopedia-part-01.md](../laws/ux-laws-encyclopedia-part-01.md) | LAW-01..LAW-40 with evidence tiers; entry to parts 02-07 |
| [laws/ux-law-conflicts.md](../laws/ux-law-conflicts.md) | Twenty named conflicts (C-01..C-20) with resolution moves |
| [laws/gestalt.md](../laws/gestalt.md) | Grouping principles and cue-strength ranking behind Part D |
| [laws/accessibility.md](../laws/accessibility.md) | WCAG 2.2 success criteria and testing method behind Part G |
| [rules/design-system-and-accessibility.md](design-system-and-accessibility.md) | Volume 8: 45-state coverage table, WCAG catalog, governance |
| [references/tokens.md](../references/tokens.md) | Six filled token worlds used by Part B |
| [references/anti-default.md](../references/anti-default.md) | Fingerprint field guide (F1..F10) behind Part I |
| [references/ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) | State encyclopedia; entry to parts 02-07 |
| [references/35-ui-ux-states-visual-guide.md](../references/35-ui-ux-states-visual-guide.md) | Visual state guide used by Part E |
| [templates/screen-specification-library.md](../templates/screen-specification-library.md) | Domain baselines that pre-decide several framing and state rules |
| [workflows/design-workflows.md](../workflows/design-workflows.md) | Task workflows that consume these rules in order |

## Table of contents

- [Severity legend](#severity-legend)
- [How to use this catalog](#how-to-use-this-catalog)
- [Part A. Framing and brief (R-DSN-01..06)](#part-a-framing-and-brief)
  - [R-DSN-01. Write the six-line frame before pixels](#r-dsn-01-write-the-six-line-frame-before-pixels)
  - [R-DSN-02. Derive visual language from a named artifact](#r-dsn-02-derive-visual-language-from-a-named-artifact)
  - [R-DSN-03. One job per screen, one primary action per view](#r-dsn-03-one-job-per-screen-one-primary-action-per-view)
  - [R-DSN-04. Tone is three subject adjectives](#r-dsn-04-tone-is-three-subject-adjectives)
  - [R-DSN-05. Constraints and accessibility level are frame lines](#r-dsn-05-constraints-and-accessibility-level-are-frame-lines)
  - [R-DSN-06. Declare the platform contract before component decisions](#r-dsn-06-declare-the-platform-contract-before-component-decisions)
- [Part B. Design tokens (R-DSN-07..14)](#part-b-design-tokens)
  - [R-DSN-07. Tokens are defined before markup](#r-dsn-07-tokens-are-defined-before-markup)
  - [R-DSN-08. No raw literals in component code](#r-dsn-08-no-raw-literals-in-component-code)
  - [R-DSN-09. Contrast is computed, never eyeballed](#r-dsn-09-contrast-is-computed-never-eyeballed)
  - [R-DSN-10. Meaning is never carried by color alone](#r-dsn-10-meaning-is-never-carried-by-color-alone)
  - [R-DSN-11. Dark mode is a surface-ramp redesign, not an inversion](#r-dsn-11-dark-mode-is-a-surface-ramp-redesign-not-an-inversion)
  - [R-DSN-12. Interactive variants are derived, not invented](#r-dsn-12-interactive-variants-are-derived-not-invented)
  - [R-DSN-13. One spacing scale, one radius family, three depth tiers](#r-dsn-13-one-spacing-scale-one-radius-family-three-depth-tiers)
  - [R-DSN-14. Every theme ships its global defaults](#r-dsn-14-every-theme-ships-its-global-defaults)
- [Part C. Typography (R-DSN-15..20)](#part-c-typography)
  - [R-DSN-15. One family, or two clearly distinct, chosen for the subject](#r-dsn-15-one-family-or-two-clearly-distinct-chosen-for-the-subject)
  - [R-DSN-16. The type scale is fluid, bounded, and used as written](#r-dsn-16-the-type-scale-is-fluid-bounded-and-used-as-written)
  - [R-DSN-17. Measure and line-height are set by role](#r-dsn-17-measure-and-line-height-are-set-by-role)
  - [R-DSN-18. Tabular numerals wherever numbers align or update](#r-dsn-18-tabular-numerals-wherever-numbers-align-or-update)
  - [R-DSN-19. Three weights maximum, display tightened, body never tracked](#r-dsn-19-three-weights-maximum-display-tightened-body-never-tracked)
  - [R-DSN-20. Typographic micro-details are part of done](#r-dsn-20-typographic-micro-details-are-part-of-done)
- [Part D. Layout and responsive (R-DSN-21..26)](#part-d-layout-and-responsive)
  - [R-DSN-21. Mobile-first with breakpoints named by content failure](#r-dsn-21-mobile-first-with-breakpoints-named-by-content-failure)
  - [R-DSN-22. Intrinsic layout: grid, minmax, container queries](#r-dsn-22-intrinsic-layout-grid-minmax-container-queries)
  - [R-DSN-23. Proximity before borders, structure encodes information](#r-dsn-23-proximity-before-borders-structure-encodes-information)
  - [R-DSN-24. Alignment is a decision, not a default](#r-dsn-24-alignment-is-a-decision-not-a-default)
  - [R-DSN-25. Reserve space for media and async content](#r-dsn-25-reserve-space-for-media-and-async-content)
  - [R-DSN-26. Viewport units and safe areas handled correctly](#r-dsn-26-viewport-units-and-safe-areas-handled-correctly)
- [Part E. Interaction and state (R-DSN-27..34)](#part-e-interaction-and-state)
  - [R-DSN-27. The state matrix is the component contract](#r-dsn-27-the-state-matrix-is-the-component-contract)
  - [R-DSN-28. The feedback timing ladder governs response](#r-dsn-28-the-feedback-timing-ladder-governs-response)
  - [R-DSN-29. Optimistic where reversible, undo where destructive](#r-dsn-29-optimistic-where-reversible-undo-where-destructive)
  - [R-DSN-30. Forms: label, validate, explain, preserve](#r-dsn-30-forms-label-validate-explain-preserve)
  - [R-DSN-31. Async logic is a state machine, not stacked booleans](#r-dsn-31-async-logic-is-a-state-machine-not-stacked-booleans)
  - [R-DSN-32. Empty, zero, and extreme cardinality carry the action](#r-dsn-32-empty-zero-and-extreme-cardinality-carry-the-action)
  - [R-DSN-33. The URL is part of the state](#r-dsn-33-the-url-is-part-of-the-state)
  - [R-DSN-34. The awkward realities are designed for](#r-dsn-34-the-awkward-realities-are-designed-for)
- [Part F. Motion (R-DSN-35..38)](#part-f-motion)
  - [R-DSN-35. Motion answers an action or directs attention](#r-dsn-35-motion-answers-an-action-or-directs-attention)
  - [R-DSN-36. One orchestrated moment, not scattered effects](#r-dsn-36-one-orchestrated-moment-not-scattered-effects)
  - [R-DSN-37. The motion system animates transform and opacity only](#r-dsn-37-the-motion-system-animates-transform-and-opacity-only)
  - [R-DSN-38. Reduced motion ships with a non-motion equivalent](#r-dsn-38-reduced-motion-ships-with-a-non-motion-equivalent)
- [Part G. Accessibility (R-DSN-39..46)](#part-g-accessibility)
  - [R-DSN-39. Semantic HTML first, ARIA only to fill gaps](#r-dsn-39-semantic-html-first-aria-only-to-fill-gaps)
  - [R-DSN-40. Heading and landmark structure is valid](#r-dsn-40-heading-and-landmark-structure-is-valid)
  - [R-DSN-41. Keyboard-complete with visible, managed focus](#r-dsn-41-keyboard-complete-with-visible-managed-focus)
  - [R-DSN-42. Target size floor: 24px minimum, 44px on touch](#r-dsn-42-target-size-floor-24px-minimum-44px-on-touch)
  - [R-DSN-43. Text alternatives are correct, not merely present](#r-dsn-43-text-alternatives-are-correct-not-merely-present)
  - [R-DSN-44. Async change is announced with live regions](#r-dsn-44-async-change-is-announced-with-live-regions)
  - [R-DSN-45. Zoom, reflow, and display modes are supported](#r-dsn-45-zoom-reflow-and-display-modes-are-supported)
  - [R-DSN-46. No hover-only, no drag-only, no re-entry](#r-dsn-46-no-hover-only-no-drag-only-no-re-entry)
- [Part H. Copy and microcopy (R-DSN-47..50)](#part-h-copy-and-microcopy)
  - [R-DSN-47. Buttons name the action; one action keeps one name](#r-dsn-47-buttons-name-the-action-one-action-keeps-one-name)
  - [R-DSN-48. Plain, active, specific copy; no hype](#r-dsn-48-plain-active-specific-copy-no-hype)
  - [R-DSN-49. Real content everywhere, including tests](#r-dsn-49-real-content-everywhere-including-tests)
  - [R-DSN-50. Copy and layout are localization-ready](#r-dsn-50-copy-and-layout-are-localization-ready)
- [Part I. Anti-default (R-DSN-51..56)](#part-i-anti-default)
  - [R-DSN-51. The fingerprint pass runs during critique](#r-dsn-51-the-fingerprint-pass-runs-during-critique)
  - [R-DSN-52. The swap test: no section is interchangeable](#r-dsn-52-the-swap-test-no-section-is-interchangeable)
  - [R-DSN-53. Uniform grids break; content is ranked](#r-dsn-53-uniform-grids-break-content-is-ranked)
  - [R-DSN-54. Eyebrows, icons, and arrows are earned](#r-dsn-54-eyebrows-icons-and-arrows-are-earned)
  - [R-DSN-55. One signature move, quiet system around it](#r-dsn-55-one-signature-move-quiet-system-around-it)
  - [R-DSN-56. Restraint ratios and varied rhythm](#r-dsn-56-restraint-ratios-and-varied-rhythm)
- [Part J. Craft and delivery (R-DSN-57..60)](#part-j-craft-and-delivery)
  - [R-DSN-57. Optical alignment and matched stroke weights](#r-dsn-57-optical-alignment-and-matched-stroke-weights)
  - [R-DSN-58. Elevation and radius are systems, not decoration](#r-dsn-58-elevation-and-radius-are-systems-not-decoration)
  - [R-DSN-59. The audit checklist is a gate, not a suggestion](#r-dsn-59-the-audit-checklist-is-a-gate-not-a-suggestion)
  - [R-DSN-60. Delivery is artifact first, plus four honest lines](#r-dsn-60-delivery-is-artifact-first-plus-four-honest-lines)
- [Compliance sweep](#compliance-sweep)
- [Severity distribution](#severity-distribution)
- [Maintenance](#maintenance)
- [Appendix A. Adoption path for an existing interface](#appendix-a-adoption-path-for-an-existing-interface)
- [Appendix B. Rule-to-tool map](#appendix-b-rule-to-tool-map)
- [Appendix C. Quick indexes](#appendix-c-quick-indexes)
- [Appendix D. State-to-rule cross-reference](#appendix-d-state-to-rule-cross-reference)
- [Appendix E. Where the numbers come from](#appendix-e-where-the-numbers-come-from)
- [Handoff](#handoff)

## Severity legend

The keyword at the head of each statement sets the rule's primary strength, following RFC 2119. Secondary keywords inside a statement bind with their own strength; the leading keyword sets what the rule is about.

| Keyword | Meaning | Audit handling |
|---|---|---|
| MUST | Required. Describes the floor for calling the work done. | A failed MUST blocks delivery. Fix it, or record a signed exception naming the owner and the reason. |
| MUST NOT | A prohibited practice. | Same handling as MUST. The exception record names what replaces the banned practice. |
| SHOULD | Strong default derived from the corpus. Deviate only with a stated reason. | A failed SHOULD without a recorded reason is a finding. Record the resolution in one line. |
| MAY | A permitted technique with known tradeoffs. | Never a finding on its own. Mentioned only when it causes a downstream issue. |

Severities in this catalog never override the four obligations in [ux-law-conflicts.md](../laws/ux-law-conflicts.md) section 2: the accessibility floor, honesty, the security gate, and stated stakes that survive handoff. A conflict between two rules here is resolved by that manual's protocol, not by severity arithmetic.

## How to use this catalog

1. **Where the catalog sits in the loop.** Map execution-loop steps to parts: FRAME reads Part A; TOKENS reads Part B; LOGIC reads Parts D and E together with the state encyclopedia; CRITIQUE runs Part I plus spot checks across Parts B to H; CRAFT draws on Parts I and J; BUILD obeys Parts B to H; AUDIT executes every rule's verification method; DELIVER follows R-DSN-60. A rule missed at its home step usually resurfaces as an audit failure, which costs more than the original decision.

2. **Anatomy of a rule.** The statement carries the keyword first. The rationale gives the mechanism in two to four sentences, not slogans. The verification is a method a reviewer can run without taste. The snippet pair is minimal, not a production template. Edge cases name where the rule bends and who decides when it does.

3. **Verification before opinion.** Run the method, then argue. Render at 375px and 1440px and read the console when a render tool exists; complete the primary flow by keyboard; toggle reduced motion and forced colors; compute contrast; throttle the network. If the verification passes, the rule passes, even if you would have designed the thing differently.

4. **Recording exceptions.** One line, in the spec or PR: rule ID, exception, reason, owner, revisit condition. This mirrors conflict manual section 2, item 4; unrecorded exceptions get re-litigated and silently reversed. A MUST exception without an owner is not an exception, it is a defect with paperwork.

5. **When rules collide.** This catalog contains no tiebreakers on purpose. Name the collision, stake both sides, find the flip variable, and resolve with a pattern that pays both debts, following [ux-law-conflicts.md](../laws/ux-law-conflicts.md). Never resolve a collision by removing an accessibility obligation; that floor sits above every rule here.

6. **What this file is not.** Not a brand style guide: palettes and voices come from the subject and the filled worlds in [tokens.md](../references/tokens.md). Not a component spec: state coverage lives in the [state encyclopedia](../references/ui-state-encyclopedia-part-01.md) and in [volume 8](design-system-and-accessibility.md). Not a law textbook: evidence and anti-examples live in the law files. Rules here are written to be audited in minutes, not read for pleasure.

---

<a id="part-a-framing-and-brief"></a>

## Part A. Framing and brief (R-DSN-01..06)

Framing runs before TOKENS in the execution loop and produces the lines every later decision must trace to. These rules govern what gets written, where the visual language comes from, and which contract the platform imposes. Entry point section 1 explains the frame; here it becomes enforceable.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-01 | MUST | Six-line frame record written before pixels |
| R-DSN-02 | MUST | Non-conventional choices trace to a named artifact |
| R-DSN-03 | MUST | One job per screen; one primary action per view |
| R-DSN-04 | MUST | Tone recorded as three subject adjectives |
| R-DSN-05 | MUST | Constraints and a11y level are frame lines |
| R-DSN-06 | MUST | Platform contract declared at frame time |

---

### R-DSN-01. Write the six-line frame before pixels

**Statement.** Before any markup, palette, or visual exploration, the frame record MUST exist as written lines - SUBJECT, AUDIENCE, JOB, TONE, CONSTRAINTS, REFERENCE WORLD - and every later design decision MUST be traceable to one of those lines. Questions are skipped when the brief is workable; at most one question MAY be asked, and only if the subject itself is unknown.

**Rationale.** The frame converts "make it better" into constraints that survive review. Without it, choices are defended by taste and reversed by preference; with it, a reviewer asks "which frame line does this serve" instead of "do I like it". The reference world line is what later prevents template defaults, because it forces visual language to come from the subject's materials rather than from other websites.

**Verification.** Read the frame block: six lines present, each concrete (nouns for subject and audience, one action for JOB). Then pick three decisions in the build and name the frame line each serves; a decision no line owns is scope creep.

**Good:**

```text
SUBJECT: tide forecast board for small-boat crews
AUDIENCE: skipper, one-handed on a dock, pre-dawn
JOB: judge whether the next 6 hours are safe to launch
TONE: tide-table precise, signal-flag urgent, harbor calm
```

**Bad:**

```text
SUBJECT: modern dashboard for everyone
TONE: clean, minimal, professional
```

**Edge cases.** A supplied brief may already answer some lines; record only deltas and contradictions rather than restating the brief back as the frame. Multi-surface products get one product-level frame plus a one-line frame per surface, and each surface's JOB must differ or the surfaces will converge into copies of each other.

---

### R-DSN-02. Derive visual language from a named artifact

**Statement.** Every visual choice that departs from platform convention SHOULD trace to a real-world artifact from the subject's domain, and the artifact SHOULD be named in a code comment or spec note. A choice whose artifact cannot be named MUST be treated as a suspected default and revised during CRITIQUE.

**Rationale.** Artifacts carry materials, density conventions, and vocabulary that generate coherent detail; other websites only carry trends. Naming the artifact makes a choice reviewable and reusable by the rest of the team, and it is the cheapest test for generated output: "can you point at the thing in the world this came from?"

**Verification.** For each non-conventional choice, ask what the artifact is; an unanswerable choice gets checked against the fingerprint list (F1..F10 in [anti-default.md](../references/anti-default.md)) and replaced from the subject's world during the critique pass.

**Good:**

```css
/* Artifact: signal flags - red reserved for "late" and nothing else */
--danger:#b3261e;
/* Artifact: tide-table rules - hairlines group rows, not cards */
--line:#b9c9d6;
```

**Bad:**

```css
--accent:#7c3aed; /* looks techy */
--radius:12px;    /* default */
```

**Edge cases.** The brief may explicitly request a known pattern; the brief wins and the artifact line records that the pattern was requested. Pure utility surfaces with no material culture (a settings table) earn character through tabular figures, honest density, and copy, not through ornament pretending to be heritage.

---

### R-DSN-03. One job per screen, one primary action per view

**Statement.** Every screen MUST state its single job in one sentence before layout begins, and a viewport MUST NOT contain two or more competing primary-styled actions. Secondary actions continue to exist but render quieter than the primary.

**Rationale.** Attention follows prominence, so split prominence splits the user: choice time rises and the wrong action wins (Hick, Fitts). The squint test makes this inspectable - one thing should win, a second follows, the rest recedes. Screens that genuinely serve two jobs are two screens that were merged too early.

**Verification.** Blur the render or squint: exactly one element wins. Count buttons carrying primary styling in one viewport: one. If a flow seems to need two, split the view or demote one action to secondary and re-run the test.

**Good:**

```jsx
<div className="actions">
  <button className="btn-primary">Publish release</button>
  <button className="btn-quiet">Save draft</button>
</div>
```

**Bad:**

```jsx
<button className="btn-primary">Publish release</button>
<button className="btn-primary">Save draft</button>
```

**Edge cases.** Dashboards legitimately contain many entry points; their job is "answer whether anything is wrong", so the primary is the anomaly surface rather than a button (entry point section 12). Wizards carry one primary per step. Destructive primaries require the confirmation ladder of R-DSN-29 and a named object in their label (R-DSN-47).

---

### R-DSN-04. Tone is three subject adjectives

**Statement.** TONE MUST be recorded as three adjectives drawn from the subject's world and MUST NOT default to generator vocabulary ("modern, clean, minimal", "sleek", "professional"). Copy, palette, and motion decisions SHOULD be checkable against the three adjectives.

**Rationale.** The default adjectives are content-free: every generated page claims them, so they cannot steer a single decision. Subject adjectives do steer. "Auditable" pushes toward visible provenance and tabular figures; "calm under weather" pushes toward slow motion and muted alerts; "signal-flag urgent" reserves the loudest color for the true emergency.

**Verification.** For each adjective, name one build decision it changed. An adjective that changed nothing is decoration; replace it with one that will. Then read the three adjectives against the domain presets (entry point section 12) to confirm no preset conflict is being papered over.

**Good:**

```text
TONE: tide-table precise, signal-flag urgent, harbor calm
```

**Bad:**

```text
TONE: sleek, modern, user-friendly
```

**Edge cases.** Regulated domains (fintech, health) keep trust adjectives even when the brief asks for "exciting"; resolve that through conflict C-07 in [ux-law-conflicts.md](../laws/ux-law-conflicts.md) and record the resolution. Playful domains may let personality dominate, but the clarity rules of Parts E and G still apply without exception.

---

### R-DSN-05. Constraints and accessibility level are frame lines

**Statement.** The frame MUST record stack, deadline, data sensitivity, and the accessibility level, with WCAG 2.2 AA as the default when the brief is silent. Delivery MUST state what was not verified (devices, screen reader, slow network, server-side behavior).

**Rationale.** Constraints are where tradeoffs get decided, and unstated constraints are rediscovered as rework during audit. An unstated a11y level lets "we can fix contrast later" survive to production, where it is ten times the work. The unverified list is honesty at handoff: it tells the next person where the risk lives instead of implying a check that never happened.

**Verification.** Four constraint lines are present in the frame. The delivery contains an explicit "not verified" list naming the checks that were skipped and why. Grep the delivery notes for the level: "WCAG 2.2 AA" or the brief's recorded override.

**Good:**

```text
CONSTRAINTS: React 18, two weeks, carries patient IDs, WCAG 2.2 AA
NOT VERIFIED: screen reader pass, real-device zoom, server rendering
```

**Bad:**

```text
CONSTRAINTS: whatever, make it fast
```

**Edge cases.** A brief demanding "AAA everywhere" gets scoped instead of accepted wholesale: AAA on the highest-risk surfaces first, recorded as an exception with a revisit condition. Platform presets (email at 600px, mobile HIG) count as constraints and are copied into the frame verbatim, not paraphrased into vagueness.

---

### R-DSN-06. Declare the platform contract before component decisions

**Statement.** The platform contract (web, iOS HIG, Material 3, email table layout, or a named hybrid) MUST be chosen during FRAME, and component conventions MUST follow it. Brand deviations SHOULD be scoped to the signature move (R-DSN-55), not scattered across primitives.

**Rationale.** Users bring expectations from the platform they are on (Jakob), and mixed conventions - a web back link inside an iOS-style sheet, native pickers replaced by custom ones without cause - produce uncanny interfaces that read as generated. Choosing the contract early also settles argument-prone details (navigation placement, back behavior, pickers, gestures) at the moment they are cheapest to settle.

**Verification.** The frame names the contract. Component inventory spot-check: navigation location, back behavior, date and time picking, and gesture equivalents match the contract unless a deviation is scoped and labeled in the spec.

**Good:**

```jsx
// Platform: web. Back is browser history; show a breadcrumb, not a fake chevron.
<nav aria-label="Breadcrumb">
  <ol><li><a href="/fleet">Fleet</a></li><li>Vessel 12</li></ol>
</nav>
```

**Bad:**

```jsx
// iOS-style back chevron wired to history on the web
<button onClick={() => history.back()}>&#8249; Back</button>
```

**Edge cases.** Cross-platform web apps adopt web conventions for shared components and record per-platform deltas in one place. Brand overrides may change voice and visuals, not gestures or system affordances; a gesture without a visible alternative also fails R-DSN-46, and habituation arguments are handled by C-19 and C-20 in the conflict manual.

---

<a id="part-b-design-tokens"></a>

## Part B. Design tokens (R-DSN-07..14)

Tokens are the system's constitution: defined once, consumed everywhere, auditable by grep. These rules govern definition order, the ban on raw literals, computed contrast, meaning beyond color, dark-mode construction, derived states, scale discipline, and the global defaults every theme must carry. Entry point section 2 gives the shape; [tokens.md](../references/tokens.md) gives six filled worlds.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-07 | MUST | Token block defined and committed before markup |
| R-DSN-08 | MUST NOT | No raw colors, spacing, radii, or durations in components |
| R-DSN-09 | MUST | Contrast computed, not eyeballed, in both themes |
| R-DSN-10 | MUST | Meaning never carried by color alone |
| R-DSN-11 | MUST | Dark mode is a surface-ramp redesign |
| R-DSN-12 | SHOULD | Interactive variants derived from base tokens |
| R-DSN-13 | MUST | One spacing scale, one radius family, three depth tiers |
| R-DSN-14 | MUST | Global defaults shipped with every theme |

---

### R-DSN-07. Tokens are defined before markup

**Statement.** The token block (color, type, space, shape, depth, motion, layers) MUST be written before the first component rule, and every value a component consumes MUST resolve to a token name. Filling the block from the subject's world, not from a remembered palette, is part of the rule.

**Rationale.** Tokens defined after the fact become a cleanup of choices already made, and that cleanup never converges. Writing them first forces palette, scale, and motion to be decided as one system, which is what makes unrelated screens feel related. It also gives every later audit a fixed target: a value that is not in the block is a finding, not a judgment call.

**Verification.** Read the stylesheet top-down: the `:root` block precedes the first rule that consumes it. Grep the component layer for hex codes, pixel paddings, and millisecond durations; the count is zero outside the token block.

**Good:**

```css
:root{ --ink:#1c1917; --s2:.5rem; --dur-2:220ms; }
.button{ color:var(--ink); padding:var(--s2); transition-duration:var(--dur-2); }
```

**Bad:**

```css
.button{ color:#1c1917; padding:8px; transition:200ms; }
```

**Edge cases.** A single-file page keeps tokens at the top of the same file; "before markup" means before component CSS, not before the HTML skeleton. Legacy codebases migrate by tokenizing the most duplicated values first, then forbidding new literals; the migration order is by duplication count, not by folder.

---

### R-DSN-08. No raw literals in component code

**Statement.** Component code MUST NOT contain raw colors, ad hoc spacing values, ad hoc radii, or ad hoc durations. A genuinely new value MUST be added to the token block with a role comment first; state variants are derived per R-DSN-12 rather than hand-picked.

**Rationale.** Raw literals are how systems rot: each one is a decision someone made twice, slightly differently. The token block exists so that change is one edit and review is one diff. Inline literals also defeat theme switching, because they do not participate in the ramp or the dark redesign.

**Verification.** Sweep the component layer: `#[0-9a-fA-F]{3,8}`, `rgb(`, `hsl(`, `padding:\s*\d+px`, `transition:[^;]*\dm?s`. Every hit is either a token definition or a finding. Radius and shadow strings count as literals too.

**Good:**

```css
.chip{ border-radius:var(--r-sm); padding:var(--s1) var(--s2); }
.chip--warn{ color:var(--warn-ink); border-color:var(--warn); }
```

**Bad:**

```css
.chip{ border-radius:6px; padding:4px 8px; }
.chip--warn{ color:#8a5a00cc; border-color:#8a5a00; }
```

**Edge cases.** Computed environment values belong in tokens: define `env(safe-area-inset-*)` consumers and `clamp()` fluid steps once in `:root`. Third-party libraries get wrapped, not patched inline; map their CSS variables onto yours in one adapter file.

---

### R-DSN-09. Contrast is computed, never eyeballed

**Statement.** Body text MUST reach 4.5:1 or better against its surface; large text (24px regular or 18.66px bold and up), UI boundaries, meaningful icons, and focus indicators MUST reach 3:1 against adjacent colors. The numbers MUST be computed, and the computation MUST cover both themes and every state pair that can co-occur.

**Rationale.** Contrast perception is unreliable: screens lie, ambient light lies, and dark mode lies most of all. Computation is reproducible and reviewable, which converts an aesthetic argument into a number. Adjacent-color pairs (ink on tinted chips, focus ring against both surface and page) are where eyeballing fails quietly.

**Verification.** Compute every ink/surface pair with a script or tool for both themes and record the pass. Live check: toggle dark mode and forced colors, recompute the pairs that changed, and check the focus ring against the surface it sits on, not against the page background.

**Good:**

```js
const ratio = contrast("#1c1917", "#fffefb"); // 15.6:1
if (ratio < 4.5) throw new Error("ink/surface fails: " + ratio.toFixed(2));
```

**Bad:**

```css
color:#9ca3af; /* looks fine on white; computes to 2.5:1 - fails */
```

**Edge cases.** Alpha-blended inks are computed after blending onto the actual surface, not from the raw rgba values. Text over gradients is checked at the worst stop, not the average. A brand color that cannot pass gets a darker accessible variant or a chip treatment, never an exception note.

---

### R-DSN-10. Meaning is never carried by color alone

**Statement.** Every state or category that color encodes MUST also be encoded by text, icon, shape, or position within the same region. Red error, amber warning, and green success each carry a non-color cue; chart series carry labels or patterns, not only hues.

**Rationale.** Roughly one in twelve men has a color vision deficiency, forced-colors mode strips the palette entirely, and screenshots circulate in grayscale. Color is the fastest channel and the most fragile one; the non-color cue is what survives every channel. This is WCAG 1.4.1, and it also simply makes interfaces legible when tired.

**Verification.** Render a grayscale screenshot (`filter: grayscale(1)`) of every stateful view: meaning must survive. Run an axe scan plus a manual pass on badges, alerts, form errors, and chart legends.

**Good:**

```html
<span class="badge badge-error">
  <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M8 4v5M8 11.5v.5"/></svg>
  Failed
</span>
```

**Bad:**

```html
<span class="badge badge-error"></span> <!-- red dot means "failed" -->
```

**Edge cases.** Charts and maps pair color with pattern, direct label, or annotation; a legend alone does not rescue a comparison the reader is doing in text. Position counts as a cue only when it is stable across states, not when it depends on sort order.

---

### R-DSN-11. Dark mode is a surface-ramp redesign, not an inversion

**Statement.** A dark theme MUST redefine every color token, MUST NOT be produced by inverting light values, MUST NOT use pure `#000` backgrounds or `#fff` body text, and MUST separate surfaces by lightness steps with saturation lowered as surfaces darken. `color-scheme: dark` MUST be set on `:root`.

**Rationale.** Inversion keeps hue relationships that were designed for paper, so shadows, tints, and accents all read wrong. Pure black maximizes halation around text and pure white vibrates. Lightness steps are how dark interfaces express elevation, because shadows barely register on dark surfaces; desaturation keeps accents from glowing.

**Verification.** Count redefined tokens: all color tokens, both themes. Check background values are not `#000` and body ink is not `#fff`. Recompute contrast per R-DSN-09. Spot-check elevation: a modal must separate from the page by a visible surface step, not by shadow alone.

**Good:**

```css
@media (prefers-color-scheme: dark){ :root{ color-scheme:dark;
  --bg:#0a1a26; --surface:#12242f; --surface-2:#1b3242; --ink:#dbe9f2; } }
```

**Bad:**

```css
@media (prefers-color-scheme: dark){ :root{ --bg:#000; --ink:#fff; } }
```

**Edge cases.** A manual theme toggle needs both a stored preference and the system default, plus a no-flash default to the system scheme. Images, charts, and brand marks designed for light need dark variants or scrims; check logo contrast specifically, since brand colors are the usual failure.

---

### R-DSN-12. Interactive variants are derived, not invented

**Statement.** Hover, active, focus, and disabled variants SHOULD derive from base tokens via `color-mix()` or defined overlay tokens rather than new hand-picked colors. Disabled MUST be a distinct token pair with a reason, not an opacity guess repeated inline.

**Rationale.** Derived states keep families consistent across themes and make the whole ramp move when the base moves. Hand-picked per-state hexes diverge component by component and quietly fail contrast. Opacity-as-disabled is a particular offender: it inherits whatever is underneath, often landing below the contrast floor while looking "designed".

**Verification.** Each interactive component's states reference derived tokens or named state tokens; recompute contrast for every derived pair in both themes. Grep for `opacity:` inside disabled styles; replace hits with explicit token pairs unless a documented reason exists.

**Good:**

```css
.btn:hover{ background:color-mix(in oklab, var(--accent) 88%, var(--bg)); }
.btn:disabled{ background:var(--surface-2); color:var(--ink-soft); }
```

**Bad:**

```css
.btn:hover{ background:#2563ebcc; }
.btn:disabled{ opacity:.4; }
```

**Edge cases.** Engines without `color-mix()` need a static fallback token or an `@supports` guard. Alpha overlays on textured or image surfaces shift hue unpredictably; verify against the actual surface, and prefer solid derived colors there.

---

### R-DSN-13. One spacing scale, one radius family, three depth tiers

**Statement.** Spacing MUST come from one scale (4px base); radii MUST form a small family whose values scale with element size and nest correctly (inner radius = outer radius minus padding); depth MUST use at most three elevation tiers whose meaning is "closer to the user". One value everywhere and five near-identical values are both findings.

**Rationale.** Uniform radius and shadow are the template fingerprint (F3 in [anti-default.md](../references/anti-default.md)); hierarchy needs variation to exist. The nesting formula prevents the double-rounding that reads as carelessness at corners. Elevation that means nothing trains users to ignore depth, which is expensive when a modal actually needs it.

**Verification.** Enumerate radius and shadow values; the list is short and each entry has a role. Inspect nested corners on cards, modals, and chips. Check the elevation logic: overlay rises above sticky, sticky above content, and nothing decorative floats without a layer.

**Good:**

```css
--r-sm:4px; --r-md:8px; --r-lg:14px; /* scales with element size */
.card{ border-radius:var(--r-md); }
.card__media{ border-radius:calc(var(--r-md) - 1px); }
```

**Bad:**

```css
.card, .card__media, .modal, .badge { border-radius:12px; }
```

**Edge cases.** Tiny elements (badges, tags) take the small radius even inside large ones; the subtraction formula breaks below roughly 4px of padding, so snap to the next smaller radius instead of computing a 1px radius. Dense data tables legitimately sit at radius 0-2px; that is a role, not an oversight.

---

### R-DSN-14. Every theme ships its global defaults

**Statement.** Every theme MUST include, shipped with the tokens and not left to per-component chance: `color-scheme` on `:root`, the reduced-motion neutralization block, a forced-colors focus rule, a z-index scale (sticky, overlay, toast), and `::selection`, `caret-color`, and `accent-color` styling. Components consume these; none of them is re-decided locally.

**Rationale.** These globals are invisible until missing: native controls mismatch the theme without `color-scheme`, motion injures without the reduced block, focus disappears in forced colors, z-index fights start the first time two features both pick 999. Shipping them once, next to the tokens, is what makes them actually exist everywhere.

**Verification.** Grep the theme file for `color-scheme`, `prefers-reduced-motion`, `forced-colors`, `::selection`, `accent-color`, and the z-scale custom properties; all present. Grep components for raw z-index numbers; they must consume the scale instead.

**Good:**

```css
:root{ color-scheme:light dark; --z-sticky:10; --z-overlay:100; --z-toast:1000; }
::selection{ background:color-mix(in oklab, var(--accent) 30%, transparent); }
@media (forced-colors: active){ :focus-visible{ outline:2px solid CanvasText; } }
```

**Bad:**

```css
.modal{ z-index:9999; } /* and the toast uses 99999 */
```

**Edge cases.** The reduced-motion block neutralizes durations but must not remove functional feedback; the parity requirement is R-DSN-38. In forced colors, restore boundaries with system colors (`CanvasText`, `ButtonBorder`) rather than re-applying the light palette.

---

<a id="part-c-typography"></a>

## Part C. Typography (R-DSN-15..20)

Type is the loudest single voice in an interface and the cheapest place to look generated. These rules govern family choice, scale construction, measure and leading by role, numeric alignment, weight discipline, and the micro-details that read as care when present and as template output when absent. Entry point section 3 sets the values; here they become checks.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-15 | MUST | One family, or two distinct, chosen for the subject |
| R-DSN-16 | MUST | Fluid scale bounded and used as written |
| R-DSN-17 | MUST | Measure 45-75ch; line-height by role |
| R-DSN-18 | MUST | Tabular numerals in aligning or updating numbers |
| R-DSN-19 | SHOULD | Three weights; display tightened; body untracked |
| R-DSN-20 | SHOULD | Micro-details shipped with the type system |

---

### R-DSN-15. One family, or two clearly distinct, chosen for the subject

**Statement.** Typography MUST use one family or two that are clearly distinct in role (display against body, or a mono for data), and the family MUST be chosen for the subject rather than reused from the last project. Fonts are self-hosted or system stacks, load with `font-display: swap`, and total at most two font files.

**Rationale.** The family name is the fastest thing a reviewer reads; the same safe sans on every project is the Inter sandwich (F1). Subject choice is also free: a ledger tool earns a tabular numeric face, a ferry app a timetable grotesk. The two-file cap and swap loading exist because beautiful type that flashes invisible or blocks render is a defect, not a style.

**Verification.** Count `@font-face` blocks and network font requests: two or fewer, with `font-display: swap` on each. Families in use: one or two, with distinct declared roles. The "why this family" answer references the subject, not habit.

**Good:**

```css
--font-display:"Iowan Old Style",Georgia,serif; /* ledger world: printed forms */
--font-body:system-ui,sans-serif;
@font-face{ font-family:"Display"; src:url("display.woff2") format("woff2"); font-display:swap; }
```

**Bad:**

```css
--font-display:Inter; --font-body:Inter; --font-mono:"Roboto Mono";
```

**Edge cases.** A mandated corporate face is a constraint, not a verdict: pair it with a subject-chosen mono or display accent and get character from weights, features, and spacing. Scripts beyond Latin need subsetting and `unicode-range`, counted against the two-file budget or explicitly excepted in the frame.

---

### R-DSN-16. The type scale is fluid, bounded, and used as written

**Statement.** Type sizes MUST come from defined fluid steps (clamp with a floor, a fluid midpoint, and a ceiling); the ratio MUST be 1.2-1.333 for apps and 1.25-1.5 for editorial; components MUST NOT introduce off-scale sizes for emphasis, and steps MUST be named by role or index, not by pixel value.

**Rationale.** Off-scale sizes multiply: each "slightly bigger" heading is a fork of the scale that the next designer will fork again. Fluid steps remove the mobile-to-desktop jump by making size a function of viewport, and bounded ratios keep hierarchy legible - a 1.6 ratio in an app makes every label scream to compete.

**Verification.** Enumerate `font-size` declarations: all resolve to step tokens. Check each clamp's floor renders correctly at 320px and its ceiling stops growing before the layout breaks. Count distinct sizes in a screenshot; they should match the step list.

**Good:**

```css
--step-2:clamp(1.6rem, 1.3rem + 1.4vw, 2.4rem);
h2{ font-size:var(--step-2); line-height:1.15; }
```

**Bad:**

```css
h2{ font-size:1.72rem; }
@media (min-width:768px){ h2{ font-size:2.1rem; } }
```

**Edge cases.** Long-word languages and CJK need an earlier wrap point: test step-3 headlines at 320px with the longest real string. Line-height belongs to the same decision as the step (R-DSN-17); define both in one place so a step change does not orphan its leading.

---

### R-DSN-17. Measure and line-height are set by role

**Statement.** Reading measure MUST be 45-75 characters (hard max 80) and enforced by a measure wrapper, not by the viewport; line-height MUST be set by role: headings 1.05-1.25, sans body 1.4-1.6, serif body 1.55-1.7. Full-width paragraphs on wide containers MUST NOT ship.

**Rationale.** Measure and leading are the two variables that decide whether long text gets read. Past 75 characters the eye loses its return line; below 45 it chops phrases. Leading that matches the measure's density keeps lines separable, and heading leading that is too loose disconnects a two-line title into two sentences.

**Verification.** Compute measure as container width divided by font-size in ch-equivalents at 375px and 1440px: within range. Check line-height per role in the stylesheet. Verify no paragraph exceeds 80 characters at any breakpoint, including inside cards and modals.

**Good:**

```css
.prose{ max-width:68ch; }
.prose p{ line-height:1.6; }
.prose h2{ line-height:1.15; }
```

**Bad:**

```css
.prose p{ width:100%; line-height:1.15; }
```

**Edge cases.** Tables, code blocks, and data grids are exempt from the 75ch cap; they scroll, wrap by cell, or justify the exception in the spec. CJK and long-word languages read best near 30-45 characters, so localized layouts may tighten the cap and should record the number.

---

### R-DSN-18. Tabular numerals wherever numbers align or update

**Statement.** Contexts where digits line up or change in place - tables, prices, dashboards, timers, meters, countdowns - MUST use tabular figures (`font-variant-numeric: tabular-nums` or a mono face). Proportional figures remain the default for running prose and display headlines.

**Rationale.** Proportional digits jitter when values update, which reads as instability even when the data is stable; columns of prices misalign on the decimal, and the misalignment compounds row by row. Alignment is also part of the ledger-world signature: money and measurements that line up are the difference between a tool and a decoration.

**Verification.** Render a column of updating numbers: edges must not shift. Check `font-variant-numeric` on the table, price, and KPI containers. Verify prose did not inherit tabular figures globally, which makes paragraphs look letter-spaced.

**Good:**

```css
td.num, .price, .kpi-value{ font-variant-numeric:tabular-nums; }
```

**Bad:**

```css
/* price table left in proportional figures */
.price{ font-weight:600; }
```

**Edge cases.** Some display faces ship without a tabular set; the mono face covers data contexts in those cases, which is the legitimate second family of R-DSN-15. Do not fake alignment with letter-spacing hacks, and remember thousands separators and currency symbols count toward alignment too.

---

### R-DSN-19. Three weights maximum, display tightened, body never tracked

**Statement.** At most three weights per family SHOULD ship (regular, medium, bold by role). Large display MAY tighten tracking slightly (about -0.01em to -0.02em). Body text MUST NOT receive positive letter-spacing, and ALL-CAPS micro labels are governed by R-DSN-54, not solved by tracking here.

**Rationale.** Weight inflation destroys the hierarchy it pretends to build: when everything is semibold, nothing is. Tightened display tracking is optical correction, not style - large sizes need less air between letters. Tracked-out body text and letterspaced caps on every heading are two of the loudest generated tells, and neither survives a readability argument.

**Verification.** Count `font-weight` values per family: three or fewer. Grep body paragraphs for positive `letter-spacing`: none. Display tracking within the stated range. Screenshot squint test: hierarchy still reads with weights alone.

**Good:**

```css
h1{ letter-spacing:-0.015em; }
p{ letter-spacing:normal; }
```

**Bad:**

```css
p{ letter-spacing:.04em; }
.eyebrow{ letter-spacing:.2em; text-transform:uppercase; }
```

**Edge cases.** Families with real optical sizes correct themselves: set `font-optical-sizing: auto` instead of manual tracking. Variable fonts tempt a fourth weight "just for this section"; treat that as a finding. Caps labels that carry real data (table headers) are formatting, not eyebrows, and may letter-space modestly.

---

### R-DSN-20. Typographic micro-details are part of done

**Statement.** Headings SHOULD use `text-wrap: balance`; paragraphs SHOULD use `text-wrap: pretty` where supported; quotation marks, dashes, and units MUST be typographically correct (curly quotes, en dash for ranges, em dash for breaks, non-breaking space before units); pull quotes SHOULD hang their punctuation.

**Rationale.** These are the details people feel without being able to name: a heading that never ends with a orphaned word, a unit that never sits alone on the next line, quotes that read as edited text rather than raw input. Their absence is invisible individually and unmistakable in aggregate - it is the difference between set type and typed text.

**Verification.** Read the render line by line at 375px: no orphaned heading words, no unit stranded on its own line, curly quotes throughout, ranges en-dashed. Check `text-wrap` declarations on heading and paragraph defaults.

**Good:**

```css
h2{ text-wrap:balance; }
p{ text-wrap:pretty; }
/* markup: 30&nbsp;kg keeps the unit with its number */
```

**Bad:**

```html
<p>It's rated at 30
kg nominal.</p> <!-- straight quote, split unit -->
```

**Edge cases.** `text-wrap` support is progressive: it is an enhancement, never a layout dependency, so nothing breaks where unsupported. Compact UI chips may drop the non-breaking space only when the whole chip wraps as a unit; otherwise the unit stays glued. Hanging punctuation applies to pull quotes and blockquotes, not to body paragraphs.

---

<a id="part-d-layout-and-responsive"></a>

## Part D. Layout and responsive (R-DSN-21..26)

Layout rules exist because most layout bugs are structural, not stylistic: content that breaks at one width, boxes that mimic grouping, text that spans the horizon. These rules govern the mobile-first base, intrinsic structure, grouping honesty, alignment decisions, space reservation, and viewport correctness. Entry point section 4 holds the pattern table; [gestalt.md](../laws/gestalt.md) holds the grouping evidence.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-21 | MUST | Mobile-first base; breakpoints named by content failure |
| R-DSN-22 | SHOULD | Intrinsic layout: grid, minmax, container queries |
| R-DSN-23 | MUST | Proximity before borders; structure encodes information |
| R-DSN-24 | MUST | Reading text start-aligned; centering earned |
| R-DSN-25 | MUST | Space reserved for media and async content |
| R-DSN-26 | MUST | dvh, safe areas, scroll-margin handled correctly |

---

### R-DSN-21. Mobile-first with breakpoints named by content failure

**Statement.** Base styles MUST target the smallest supported viewport (320px), and breakpoints MUST be added only when content demonstrably breaks, named after the failure they fix. Breakpoints MUST NOT be named after devices. Rendering at 320px MUST NOT produce horizontal scroll.

**Rationale.** Device-named breakpoints fossilize: hardware changes, content does not, so the honest trigger is where the content fails. A 320px base catches overflow, wrapped buttons, and cramped grids while changes are still cheap, and it doubles as the reflow target for zoom (WCAG 1.4.10), so the mobile pass and the accessibility pass share work.

**Verification.** Render 320, 375, 768, and 1440px; no horizontal scroll at any of them. Each media query in the stylesheet carries a comment naming the failure it fixes. Grep for device names in media queries; none.

**Good:**

```css
@media (min-width:48em){ /* nav fits beside logo without wrapping */ }
```

**Bad:**

```css
@media (min-width:768px){ /* iPad */ }
```

**Edge cases.** 320px is also the 400%-zoom equivalent of a 1280px screen, so passing 320px passes reflow for text-heavy pages. Ultra-wide displays (2560px and up) need a maximum measure, not a stretched grid. Fixed minimum widths inside components defeat the whole rule; check for them during audit.

---

### R-DSN-22. Intrinsic layout: grid, minmax, container queries

**Statement.** Layout SHOULD be built from CSS grid with `minmax()` and `auto-fit`, flexbox for linear runs, and container queries for component-level adaptation. Fixed-width component columns MUST NOT replace fluid tracks. Media queries handle page structure; container queries handle component structure.

**Rationale.** Intrinsic layouts absorb content change without new code: a grid of `minmax(min(100%, 18rem), 1fr)` reflows from one to many columns as space allows, while a fixed 300px card produces overflow or dead space. Container queries fix the problem media queries cannot see - the same component living in a sidebar, a card, and a full-width row - and they encode the component's own responsiveness where it belongs.

**Verification.** Resize between breakpoints: components reflow continuously rather than jumping. Narrow the container at constant viewport: components adapt. Grep for fixed widths inside grid children; replace with tracks or min/max constraints.

**Good:**

```css
.cards{ display:grid; gap:var(--s4);
        grid-template-columns:repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); }
```

**Bad:**

```css
.cards > *{ width:300px; }
```

**Edge cases.** `auto-fit` stretches the last lonely card to full width; cap it with `max-width` or use `auto-fill` when the empty-track look is wrong. Container queries need `container-type` on the correct ancestor, or they measure the wrong box; verify with one deliberate narrow-container test.

---

### R-DSN-23. Proximity before borders, structure encodes information

**Statement.** Grouping MUST be achieved by proximity and shared alignment first, then by one tier of borders or surfaces where the grouping is real. Borders, dividers, and numbering MUST encode actual structure: numbering appears only on true sequences, and dividers only where groups would otherwise be misread.

**Rationale.** Border-heavy layouts add boxes without adding meaning (the common-region overuse resolved in C-13), and every box competes with the content it contains. Fake structure is worse than no structure: parallel features numbered 01, 02, 03 imply an order that does not exist and mislead as soon as one item is removed or reordered.

**Verification.** Temporarily remove all borders and surfaces: groups must still read from spacing and alignment alone; what remains ambiguous is the legitimate job of the one border tier. Check numbering: if skipping item 2 does not make item 3 wrong, it is not a sequence; unnumber it.

**Good:**

```html
<section class="filters">
  <h3>Range</h3> <div>...range controls...</div>
  <h3>Ports</h3> <div>...port checkboxes...</div>
</section> <!-- grouping by spacing; one divider between the two groups -->
```

**Bad:**

```html
<div class="card">01. Range filters</div>
<div class="card">02. Port filters</div> <!-- parallel, not sequential -->
```

**Edge cases.** Dense operational tables legitimately use more rules and borders; the rule governs reading and marketing surfaces harder than data tools. Cards themselves are a legitimate tier when the card is the grouping unit - the finding is decoration that mimics structure, not structure itself.

---

### R-DSN-24. Alignment is a decision, not a default

**Statement.** Reading text MUST be start-aligned (logical, so RTL mirrors for free); centering SHOULD be reserved for short, singular statements; mixed alignment within one section MUST be justified by hierarchy, and column edges SHOULD align across sections on a shared grid.

**Rationale.** Start-aligned text gives the eye a fixed return point and keeps word spacing even; centered paragraphs force a new search per line, which doubles reading effort on anything longer than a sentence. Consistent columns let the reader predict where content appears next, which is why alignment drift reads as noise even when each individual offset looks harmless.

**Verification.** Scan sections: reading text is start-aligned; centered text is short and singular; column edges match across consecutive sections (grid columns, not eyeballed pixels). Check `text-align: center` occurrences and justify each one in a sentence.

**Good:**

```css
.prose p{ text-align:start; }
.hero h1{ text-align:center; } /* one sentence, one action */
```

**Bad:**

```css
.prose p{ text-align:center; } /* three-line paragraphs */
```

**Edge cases.** Numbers in tables align on the decimal via tabular figures and end-alignment in LTR (start-alignment is for text, end for numeric columns). Vertical scripts and RTL layouts are handled for free by logical properties; physical `text-align: left` is the bug this rule exists to catch.

---

### R-DSN-25. Reserve space for media and async content

**Statement.** Images, video, embeds, and late-loading regions MUST have space reserved: explicit `width`/`height`, `aspect-ratio`, or a sized skeleton that matches the final layout. Layout MUST NOT shift when content arrives.

**Rationale.** Layout shift is both a performance metric and a trust signal: a page that moves under the reader's finger teaches them to distrust every click. Skeletons that collapse to a different height than the content they replace announce "generated" faster than any styling choice, and the shift they cause breaks scroll position mid-read.

**Verification.** Run a Lighthouse pass: CLS near zero. Throttle the network and watch load-in: nothing below the loading region moves. Overlay skeleton against final content: geometry matches. Grep for `img` tags missing dimension attributes or CSS `aspect-ratio`.

**Good:**

```html
<img src="chart.png" width="640" height="360" alt="Landings per week, 2024"
     style="aspect-ratio:16/9; object-fit:cover;">
```

**Bad:**

```html
<img src="chart.png" alt="chart"> <!-- reserves nothing -->
```

**Edge cases.** Dynamic-height feeds reserve space per item via `min-height` or `content-visibility`, not a fixed page height that lies. Ads and third-party embeds are the worst offenders; contain them in fixed-aspect frames with their own reserved slot, and let the frame fail rather than the page.

---

### R-DSN-26. Viewport units and safe areas handled correctly

**Statement.** Full-height surfaces MUST use `100dvh` (with a `100vh` fallback where legacy support requires it); fixed bars MUST extend into safe areas via `env(safe-area-inset-*)` padding; anchor targets under sticky headers MUST set `scroll-margin-top`; horizontal overflow MUST NOT be created by `100vw` or by fixed-width children.

**Rationale.** `100vh` under mobile browser chrome leaves the bottom of the surface - often the action bar - permanently unreachable. Safe-area insets are the difference between a button on the home indicator and a button under it. `100vw` includes the scrollbar on Windows, producing exactly the horizontal scroll the layout was trying to avoid.

**Verification.** Test on a mobile viewport with a dynamic toolbar (real device or emulation): the action bar stays reachable and visible. Click a `#section` anchor: the heading lands clear of the sticky header. At 100% zoom on a desktop browser with visible scrollbars: no horizontal scrollbar appears.

**Good:**

```css
.hero{ min-height:100dvh; }
.actionbar{ padding-bottom:env(safe-area-inset-bottom); }
section[id]{ scroll-margin-top:5rem; }
```

**Bad:**

```css
.hero{ height:100vh; }
.actionbar{ position:fixed; bottom:0; } /* no inset, under the home bar */
```

**Edge cases.** The keyboard shrinks `dvh` mid-interaction; avoid keying critical layout to that change - sticky bottom sheets absorb it better. Desktop layouts that jump when the scrollbar appears use `scrollbar-gutter: stable`. Print and email contexts have no viewport; degrade to explicit dimensions rather than inheriting unit rules.

---

<a id="part-e-interaction-and-state"></a>

## Part E. Interaction and state (R-DSN-27..34)

States are where interfaces actually fail: demos run on fast networks with short names, production does not. These rules govern the state matrix, feedback timing, optimism and undo, forms, async architecture, cardinality edges, URL state, and the awkward realities. Entry point section 5 gives the logic; the [state encyclopedia](../references/ui-state-encyclopedia-part-01.md) gives all 45 states with designs.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-27 | MUST | Full state matrix per component |
| R-DSN-28 | MUST | Feedback timing ladder; progress never lies |
| R-DSN-29 | SHOULD | Optimistic when reversible; undo when destructive |
| R-DSN-30 | MUST | Forms: label, validate, explain, preserve |
| R-DSN-31 | MUST | Async modeled as a state machine |
| R-DSN-32 | MUST | Empty, zero, and extreme cardinality carry the action |
| R-DSN-33 | MUST | Shareable state lives in the URL |
| R-DSN-34 | MUST | Awkward realities each have a designed answer |

---

### R-DSN-27. The state matrix is the component contract

**Statement.** Every interactive component MUST define all of: default, hover, focus-visible, active, disabled, loading, empty, error, success. Data views add partial, stale, and offline. A state that cannot occur MUST be documented as absent; a state that can occur and has no design makes the component incomplete.

**Rationale.** Components are used by the system in states the designer did not screenshot, and the states nobody designed are where products feel broken. The matrix is also the contract that survives handoff: without it, "the table in offline mode" is rediscovered under deadline as a gray box. Disabled that explains why is a teaching moment; disabled that is merely gray is a dead end.

**Verification.** Per component, list states with a designed answer, mapped to the coverage checklist in [volume 8](design-system-and-accessibility.md) and STATE-01..45 in the encyclopedia. Force each condition in a real run: "we never hit that state" is a claim, not a design. Absent states have a documented reason.

**Good:**

```jsx
// Button contract: default, hover, focus-visible, active, loading,
// disabled (with reason prop), success. Verified in Storybook states.
<button disabled={reason && "No templates yet - create one first"}>
```

**Bad:**

```jsx
<button disabled={busy}>Submit</button> <!-- gray, silent about why -->
```

**Edge cases.** Composite components inherit states together: a disabled form disables its fields, its submit, and its live announcements as one move. Batch operations need partial success (STATE-15), not a single spinner that erases which items failed. Read-only modes (STATE-39) preserve access while disabling mutation.

---

### R-DSN-28. The feedback timing ladder governs response

**Statement.** Interaction feedback MUST follow the ladder: under 100ms feels instant (press state); 100ms to 1s shows the state change; over 1s shows honest progress; over 10s offers cancel and backgrounding. Perceived latency SHOULD stay under roughly a second via optimistic or skeleton patterns, and progress MUST NOT lie about duration or completion.

**Rationale.** The response-time bands are old, stable findings: under 100ms reads as cause and effect, past 1s attention wanders, past 10s the user plans an exit. Doherty's threshold rewards sub-400ms system responses, but fake progress converts waiting into distrust (C-11) - a bar that completes and then waits is remembered longer than the wait itself.

**Verification.** Instrument real timings per action (p50 and p95) and check the ladder band by band. A 60ms operation shows no spinner (it flashes); a 2s operation shows progress with units; a 12s operation is cancellable. Skeletons match the final data shape.

**Good:**

```css
.btn:active{ transform:translateY(1px); } /* instant press state */
.btn[data-busy="true"] .spinner{ display:inline-block; } /* past 100ms */
```

**Bad:**

```js
// spinner shown for a 60ms fetch, then again "100%" for 8 more seconds
setProgress(100); await slowFinalize();
```

**Edge cases.** Optimistic UI needs the rollback design of R-DSN-29 or it is lying faster. Unknown-duration work prefers determinate progress where computable; a genuinely indeterminate indicator must not fake percentages. Background completion after cancel restores or discards cleanly (STATE-21, STATE-22).

---

### R-DSN-29. Optimistic where reversible, undo where destructive

**Statement.** Reversible actions SHOULD update immediately and roll back on failure with the user's content intact. Destructive or irreversible actions SHOULD use an undo window (with the data actually retained) in preference to modal confirmations; modal confirmation is reserved for consequential actions with blast radius beyond one item. Double submission MUST be disabled during flight.

**Rationale.** Confirmations tax every repetition of a safe action; undo taxes only the rare mistake and preserves flow - and because endings weigh most in memory (Peak-End), a recoverable mistake is remembered as competence. The Fitts-versus-security tension resolves by distance and recovery, not by friction (C-03). Double-submit is the classic duplicate-charge bug and needs no design creativity, only a guard.

**Verification.** Click submit twice fast: exactly one request. Delete shows undo with a countdown and restorable data; confirm dialogs exist only on cascade-level actions. Sever the network after an optimistic write: rollback restores the previous state and says so.

**Good:**

```jsx
addItemOptimistic(item);           // UI updates now
try { await save(item); toast("Item added", { undo: restoreItem }); }
catch { rollback(item); toast("Could not save - kept your list"); }
```

**Bad:**

```jsx
onClick={() => { if (confirm("Delete?")) api.del(id); }} // fires n times, no undo
```

**Edge cases.** Undo is impossible in some domains - an email delivered to an external server cannot be recalled, so that flow confirms with recipient visibility instead. Undo windows need a stated duration and an end-of-window state (STATE-28). Destructive confirmation repeats the object and count (R-DSN-47), never a bare "Are you sure?".

---

### R-DSN-30. Forms: label, validate, explain, preserve

**Statement.** Every input MUST have a visible label (a placeholder is not a label); validation runs on blur, then on change after the first error; error text says what happened and how to fix it, sits adjacent to the field, and links via `aria-describedby`; input MUST be preserved on failure; `type`, `autocomplete`, `inputmode`, and `enterkeyhint` MUST be correct; submit MUST be guarded during flight.

**Rationale.** The visible label is the persistent contract; placeholder-only labels vanish at focus and fail recall, memory, and translation. Preservation prevents rage-retype, the single most expensive user penalty in forms. Correct attributes summon the right mobile keyboard, let password managers work, and cost one line of code each - the highest-leverage accessibility in the product.

**Verification.** Keyboard-only pass through the form. Trigger each error: message adjacent, linked by id, specific about cause and fix. Submit against a failing endpoint: input preserved. Inspect attributes per field: correct `type`, `autocomplete`, `inputmode`, `enterkeyhint`.

**Good:**

```html
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email" inputmode="email"
       aria-describedby="email-err">
<p id="email-err" hidden>That address has no @. Check for a typo.</p>
```

**Bad:**

```html
<input placeholder="Email" onblur="alert('Invalid')"> <!-- vanishes, shouts, clears -->
```

**Edge cases.** Blur validation must not fire while the user is mid-typing a correct value; validate on blur first, on change only after the first error (the Postel conflict C-05 decides leniency per field). Multi-step forms preserve across steps (STATE-33). Server-side errors merge with client messages without duplicating ids.

---

### R-DSN-31. Async logic is a state machine, not stacked booleans

**Statement.** Asynchronous flows MUST be modeled as explicit states (idle, loading, success, error, retrying) from a single source of truth. Boolean flags that overlap - `isLoading && isError && !isSuccess` - MUST NOT encode the same state twice, and UI MUST derive from state rather than state deriving from UI.

**Rationale.** Stacked booleans produce impossible states that each render half a fix, and the impossible states are exactly where users sit when something has gone wrong. A state machine makes illegal states unrepresentable, makes the retry path explicit instead of discovered, and gives the audit a single place to verify coverage (R-DSN-27's matrix maps to it directly).

**Verification.** Enumerate the states of one real flow; every UI branch maps to exactly one state. Grep for `isLoading`/`isError`/`isSuccess` triples and refactor hits into a status union. Timeout and retry transitions exist and are tested.

**Good:**

```js
// status: 'idle' | 'loading' | 'success' | 'error'
const view = {
  idle: <Empty onAction={load} />,
  loading: <TableSkeleton rows={8} />,
  success: <Table rows={data} />,
  error: <ErrorState onRetry={load} />,
}[status];
```

**Bad:**

```js
if (isLoading && !isError && !isSuccess) { /* ...six branches like this... */ }
```

**Edge cases.** Parallel requests need per-key status (a map by id), not one global flag that erases which item failed. Streaming outputs (STATE-41) add a streaming state with cancel. Optimistic writes layer a pending state on top of success, not a second boolean dimension.

---

### R-DSN-32. Empty, zero, and extreme cardinality carry the action

**Statement.** Empty states MUST say what belongs here and provide the action that fills it; zero search results MUST offer filter reset or query widening; collections MUST be verified at 0, 1, and 10,000 items, with labels that pluralize correctly, pagination or virtualization that engages, and counts formatted through `Intl`.

**Rationale.** Empty is the first thing a new user sees and the cheapest place to teach; a gray dash wastes the one moment attention is guaranteed. Zero results without an exit strand the user in their own filter choices. Cardinality extremes are physics, not edge cases: a table with 10,000 DOM nodes is a bug regardless of how it was populated.

**Verification.** Seed each collection with 0, 1, and a large set; screenshot all three. Check pluralization ("1 item", not "1 items"), overflow behavior, and count formatting. Every empty state names the content that belongs and carries a primary action.

**Good:**

```jsx
{items.length === 0 && (
  <EmptyState title="No voyages yet" action={<button>Add first voyage</button>} />
)}
```

**Bad:**

```jsx
{items.length === 0 && <div className="muted">-</div>}
```

**Edge cases.** First-run empty differs from cleared-filter empty: different copy, same component, both designed. Very large sets need search or virtualization, not pagination theater over 10,000 nodes. Negative and NaN counts are rendering bugs, not states to design for - fix the source.

---

### R-DSN-33. The URL is part of the state

**Statement.** State the user would share, bookmark, or return to - filters, tabs, sort, page, step - MUST live in the URL; back and forward MUST work through app-initiated view changes; the current location MUST always be evident in the interface itself.

**Rationale.** The URL is the oldest deep-linking contract and still the best one: support tickets become reproducible when "send me your link" works, and back-button trust is how users explore risky filters. Location evidence is orientation - a user who cannot say where they are cannot say where to go, and every breadcrumb exists for the moment the back button is not enough.

**Verification.** Apply filters, copy the URL into a fresh tab: the view restores exactly. Walk a wizard backward: each step returns with its data. The nav or breadcrumb highlights the current page without JS-dependent styling. `document.title` reflects the view.

**Good:**

```js
const params = new URLSearchParams({ tab, sort, page });
history.replaceState(null, "", `?${params}`); // in-page changes stay shareable
```

**Bad:**

```js
const [tab, setTab] = useState("overview"); // refresh wipes the user's place
```

**Edge cases.** Volatile state (cursor position, open dropdown) stays local; do not pollute the URL with it. Long filter sets need an encoding that survives reordering. Server-rendered apps sync URL and store for in-page changes without double-loading; hash-based state is the fallback only where the platform forbids history APIs.

---

### R-DSN-34. The awkward realities are designed for

**Statement.** Every flow MUST have a designed answer for: slow network, offline, expired session, double click, back button mid-flow, very long names, and 200% zoom. The answer may be small; "not designed" is the only wrong answer. Each condition maps to a numbered state in the encyclopedia (STATE-11..14, 18, 19, 43).

**Rationale.** These conditions are when trust is tested, because they are when the system's promises are under strain: the demo never hits them, production always does. Calm, specific answers to them are also cheap - a banner, a preserved draft, a timestamped stale notice - compared to the support cost of their absence.

**Verification.** Run the flow with network throttling and an offline toggle; use a 60-character name; press back mid-submit; let the session expire on a draft. Each condition produces a visible, calm response - not a spinner forever, not a form dump, not an overlap.

**Good:**

```jsx
{offline && <Banner tone="info">Offline - showing saved data from 14:02. Retry</Banner>}
```

**Bad:**

```jsx
{offline && <Spinner forever />} <!-- no data, no way out, no words -->
```

**Edge cases.** Match severity to blast radius: a blanket modal for every condition is itself an awkward reality. Display-only data degrades gracefully (stale with a timestamp beats blocking); mutating flows fail safely with preservation (STATE-11, STATE-13). Long names clip via truncation rules with expansion, never by overlapping the avatar row.

---

<a id="part-f-motion"></a>

## Part F. Motion (R-DSN-35..38)

Motion is attention spent, so it needs a budget, a reason, and an off-switch. These rules govern purposefulness, orchestration, the compositor-safe system, and the reduced-motion parity contract. Entry point section 6 sets the durations; the conflict manual's C-11 governs the honesty boundary.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-35 | MUST | Motion answers an action or directs attention |
| R-DSN-36 | SHOULD | One orchestrated moment, not per-section effects |
| R-DSN-37 | MUST | Transform and opacity only; durations from tokens |
| R-DSN-38 | MUST | Reduced motion keeps the information, drops the movement |

---

### R-DSN-35. Motion answers an action or directs attention

**Statement.** Every animation MUST be attributable to an action (feedback) or an attention target (wayfinding). Decorative loops, autoplay with sound, and motion running longer than 5 seconds without a pause control MUST NOT ship.

**Rationale.** Motion costs attention on every frame it runs; when it explains cause and effect or points at the thing that changed, it pays for itself. When it decorates, it charges rent forever - and looping decoration is the most expensive kind, because it never stops charging. WCAG 2.2.2 (pause, stop, hide) makes the 5-second rule an obligation, not a preference.

**Verification.** List every animation with its trigger; entries whose answer is "it looks alive" get removed. Check pause controls on anything long or looping. Grep for autoplaying media with sound; none ships.

**Good:**

```css
.row[data-inserted="true"]{ animation:row-in var(--dur-2) var(--ease-out) 1; }
/* row highlights once on insert - attention paid to a real event */
```

**Bad:**

```css
.hero-blob{ animation:pulse 3s infinite; } /* decoration on a meter */
```

**Edge cases.** Celebration is legitimate at completion milestones (STATE-25) but rare and skippable. Ambient background motion must be pausable and disabled under reduced motion. Sound never autoplays; if audio carries meaning, it carries a visible control too.

---

### R-DSN-36. One orchestrated moment, not scattered effects

**Statement.** A page SHOULD spend its motion budget on one orchestrated moment - a load sequence, one reveal, one view transition. Repeated per-section effects (fade-slide-up on every block) MUST NOT ship, and stagger SHOULD be limited to a small sibling set with a short total window.

**Rationale.** One choreographed moment reads as intention; ten identical ones read as a template, and each one trains the user to ignore the next. Attention is a budget: the page that spends it everywhere has none left where it matters. The orchestrated moment is also where craft shows - it is the difference between animation and choreography.

**Verification.** Scroll the full page: effects do not repeat per section. Name the one moment in a single sentence ("the tide chart draws in on load"); if you need three sentences, there are too many. Check the stagger window against the duration bands of R-DSN-37.

**Good:**

```css
.hero-chart path{ animation:draw var(--dur-3) var(--ease-out) 1 both; }
/* one draw-in on load; the rest of the page is still */
```

**Bad:**

```css
section > *{ animation:fade-up .6s both; } /* every section, every visit */
section > *:nth-child(2){ animation-delay:.15s; }
```

**Edge cases.** Scroll-driven storytelling is a legitimate exception when the scroll itself is the content; even then, reduced motion receives the full content immediately (R-DSN-38). Page transitions via the View Transitions API count as the one moment for that page - budget by page, not by element.

---

### R-DSN-37. The motion system animates transform and opacity only

**Statement.** Durations and easing MUST come from tokens (micro 100-150ms, element 200-300ms, page 350-500ms; ease-out into place, ease-in out). Animations MUST run on `transform` and `opacity` only; layout properties (`top`, `left`, `width`, `height`, `margin`) MUST NOT be animated on interactive paths. `will-change` MUST be applied sparingly and removed after.

**Rationale.** Compositor-owned properties keep motion off the layout thread, which is the difference between smooth and janky on mid-range phones. Token durations keep the system coherent and make the reduced-motion swap a one-line global override. Animated layout properties reflow the page on every frame, and the cost lands exactly on the users with the least capable devices.

**Verification.** Trace the main transition in devtools performance: no layout or paint storms. Enumerate animated properties: transform and opacity only. Check every duration against its band and every easing against the token set; `will-change` count is small and cleaned up on animation end.

**Good:**

```css
.drawer{ transition:transform var(--dur-3) var(--ease-out); }
.drawer[data-open="false"]{ transform:translateX(-100%); }
```

**Bad:**

```css
.drawer{ transition:height .3s, margin .3s, left .3s; }
```

**Edge cases.** Accordions that must animate height use the `grid-template-rows: 0fr -> 1fr` technique or measured transforms, not raw `height`. SVG stroke drawing is paint-heavy; reserve it for the one orchestrated moment of R-DSN-36. Long lists animate entry on the first screenful only; below the fold, content appears without ceremony.

---

### R-DSN-38. Reduced motion ships with a non-motion equivalent

**Statement.** `prefers-reduced-motion` MUST be honored globally, and the reduced path MUST preserve the information the motion carried: state change, spatial origin, progress. Freezing an animation that was the only carrier of meaning is a failed reduction.

**Rationale.** Vestibular disorders make large movement a health issue, which is why the preference exists in every OS. But the point of reduction is comfort, not information loss: a user who gets no loading status because the spinner froze has been given a quieter defect. Parity keeps the interface equal for both audiences, which is the accessibility floor (conflict manual section 2) applied to motion.

**Verification.** Toggle the OS-level setting (not only devtools emulation) and run the primary flow: content complete, no essential cue lost. A reveal that hid content now shows it; a spinner becomes a text status; a drawer that slid now appears with focus moved into it.

**Good:**

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{ animation-duration:.01ms !important; transition-duration:.01ms !important; }
  .loading::after{ content:"Loading - this can take about a minute"; }
}
```

**Bad:**

```css
@media (prefers-reduced-motion: reduce){ .loading::after{ content:none; } }
```

**Edge cases.** Scroll-snap, parallax, and autoplaying carousels disable under reduce. View Transitions need the same guard around their animations. The global neutralization block lives in the theme (R-DSN-14), so per-component reduce styles are the exception for parity fixes, not the mechanism.

---

<a id="part-g-accessibility"></a>

## Part G. Accessibility (R-DSN-39..46)

Accessibility is the non-negotiable floor: no rule elsewhere in this catalog, and no conflict resolution in the manual, may lower it. These rules govern semantics, structure, keyboard, targets, alternatives, announcements, display modes, and the three prohibitions (hover-only, drag-only, re-entry). [accessibility.md](../laws/accessibility.md) holds the full WCAG mapping and testing method.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-39 | MUST | Native semantics first; ARIA only to fill gaps |
| R-DSN-40 | MUST | One h1; no skipped levels; labeled landmarks |
| R-DSN-41 | MUST | Keyboard-complete; focus visible and managed |
| R-DSN-42 | MUST | Targets 24px minimum, 44px on touch |
| R-DSN-43 | MUST | Text alternatives correct in context |
| R-DSN-44 | MUST | Async change announced via live regions |
| R-DSN-45 | MUST | Zoom, reflow, forced colors supported |
| R-DSN-46 | MUST | No hover-only, no drag-only, no redundant entry |

---

### R-DSN-39. Semantic HTML first, ARIA only to fill gaps

**Statement.** Native elements MUST be preferred for their built-in behavior: `button`, `a`, `label`, `select`, `dialog`, `details`, `popover`. ARIA SHOULD be added only to fill real gaps, and custom roles MUST NOT be used to restyle an element whose native semantics were dropped.

**Rationale.** Native elements carry keyboard handling, announcements, and platform behavior for free, and they stay correct as platforms improve. Wrong ARIA is worse than no ARIA because it makes a specific false promise to assistive technology - a `role="button"` div that ignores Space is a promise broken in front of the user who most needed it kept.

**Verification.** Element inventory: interactive things are native, or they replicate the full role, state, and keyboard contract of what they replaced. An axe scan is clean. A screen-reader spot check runs over the three primary flows, not just the homepage.

**Good:**

```html
<button type="button" onclick="save()">Save changes</button>
<dialog id="confirm">...</dialog> <!-- showModal() gives trap + Esc + return -->
```

**Bad:**

```html
<div class="btn" role="button" onclick="save()">Save changes</div>
```

**Edge cases.** Listbox and combobox patterns are legitimate custom work, but they carry a large contract (`aria-expanded`, `aria-activedescendant`, roving tabindex); copy them from the ARIA Authoring Practices Guide rather than improvising. When native and brand conflict, native wins the behavior and brand wins the paint.

---

### R-DSN-40. Heading and landmark structure is valid

**Statement.** Each view MUST have exactly one `h1`; heading levels MUST NOT skip; landmarks (`header`, `nav`, `main`, `aside`, `footer`) MUST be used with their proper roles, and each SHOULD be labeled when more than one of its kind exists. Visual size MUST NOT determine heading level.

**Rationale.** Screen-reader users navigate by headings and landmarks the way sighted users navigate by layout: skipping levels fabricates false structure, two `h1`s flatten the outline, and three unlabeled navs are announced as "navigation, navigation, navigation". The heading outline is also the cheapest honest test of information architecture - if the outline is wrong, the page's logic is wrong.

**Verification.** Extract the heading outline (bookmarklet or devtools): it reads as the page's true outline with one `h1` and no jumps. List landmarks: short, labeled when repeated, exactly one `main`. Compare outline against visual hierarchy; mismatches get fixed in markup, not in font sizes.

**Good:**

```html
<main aria-labelledby="page-title">
  <h1 id="page-title">Fleet status</h1>
  <h2>Vessels underway</h2>
  <h2>In harbor</h2>
</main>
```

**Bad:**

```html
<h1 class="brand-small">Harborline</h1> <!-- brand as h1 -->
<h4>Vessels underway</h4>               <!-- level chosen by CSS, jumped -->
```

**Edge cases.** Modal dialogs own their internal heading levels when open; verify focus and announcement, not document order. Long reference pages may legitimately hold many `h2` sections. Widgets with visible small titles use CSS for size; the level follows structure, always.

---

### R-DSN-41. Keyboard-complete with visible, managed focus

**Statement.** Every function MUST be reachable and operable by keyboard in a logical order; focus MUST be visible (`:focus-visible` ring at 3:1 or better against adjacent colors); `outline: none` MUST NOT ship without a replacement; dialogs MUST trap focus, close on Esc, and return focus to their trigger; a skip link SHOULD be the first tab stop on pages with repeated navigation.

**Rationale.** Keyboard is the base assistive path - voice control, switch access, and screen readers all sit on it - so keyboard-complete is the cheapest broad accessibility win available. Invisible focus strands users mid-page with no idea where they are, and unmanaged dialog focus leaks keystrokes into the background the dialog was supposed to cover.

**Verification.** Unplug the mouse and complete the primary flow end to end. Screenshot the focus ring at each stop: visible, 3:1, never clipped by overflow. Open and close a dialog: focus lands inside on open, returns to the trigger on close, Esc works. First Tab shows the skip link.

**Good:**

```css
:focus-visible{ outline:2px solid var(--focus); outline-offset:2px; }
:focus:not(:focus-visible){ outline:none; } /* mouse users keep clean paint */
```

**Bad:**

```css
*{ outline:none; } /* nothing replaced it */
```

**Edge cases.** Toolbars and grids use roving tabindex rather than a hundred tab stops. Scroll containers need `tabindex="0"` plus an accessible name to be keyboard-reachable at all. `:focus-visible` does not fire on pointer clicks by design; do not force ring styles on `:focus` for pointer users, and do not confuse the two pseudo-classes in review.

---

### R-DSN-42. Target size floor: 24px minimum, 44px on touch

**Statement.** Pointer targets MUST be at least 24x24 CSS pixels (WCAG 2.5.8), except inline text links and cases where the standard's spacing exception genuinely applies. Touch-primary surfaces SHOULD provide 44x44 pixels. The visual affordance SHOULD not be smaller than the hit area, and adjacent targets SHOULD have separation.

**Rationale.** Error rates climb as targets shrink, steepest for one-handed use and motion (Fitts: distance and size are the two levers). The 24px floor is the standard's minimum, but it is a floor; touch keyboards overshoot, and the 44px recommendation exists because thumb input is not mouse input. Hit area and painted area may differ; the hit area is the one that counts.

**Verification.** Measure every icon button, checkbox, pagination dot, and close control: 24px minimum via size or padding. Test one-handed at 375px on a real device where possible. Grep for negative-margin hit areas; replace with padding or pseudo-element expansion.

**Good:**

```css
.icon-btn{ inline-size:44px; block-size:44px; } /* hit area first */
.icon-btn svg{ inline-size:20px; }              /* paint smaller than target */
```

**Bad:**

```css
.dot{ width:14px; height:14px; margin:0; } /* pagination dots, no slop */
```

**Edge cases.** Dense data tables use the 24px floor with the spacing exception documented per cluster. Nested targets (row link plus row action) must not let the outer target accidentally fire the inner; give actions their own padding and stop propagation deliberately. Two-finger and stylus input follow the same floor.

---

### R-DSN-43. Text alternatives are correct, not merely present

**Statement.** Meaningful images MUST have alt text that conveys their purpose in context; decorative images MUST have `alt=""` and be hidden from assistive technology; icon-only controls MUST have accessible names; meaningful inline SVG MUST declare `role="img"` and a title when meaningful. Text MUST NOT be baked into images where real text is possible.

**Rationale.** Alt text that says "image" or repeats the caption is noise with the cost of speech; the name is what the user hears, so it should carry the meaning, not the file. Icon-only controls announce as "button" without a name - unidentifiable at the exact moment they are being decided on. Baked-in text breaks zoom, translation, search, and screen readers in one stroke.

**Verification.** Dump the accessibility tree: no empty-name interactive controls. Read alt text in context and confirm it makes sense spoken ("Landings per week, 2024", not "chart.png"). Images of text are limited to logos; charts carry adjacent text alternatives.

**Good:**

```html
<button aria-label="Close dialog">
  <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>
</button>
```

**Bad:**

```html
<img src="q3-revenue.png" alt="image">
```

**Edge cases.** Complex images (charts, diagrams) take a short alt plus an adjacent text alternative - a table or summary - not a 200-word alt string. Linked images describe the destination, not the picture. Icon fonts need explicit hiding or naming; their glyphs are otherwise announced as unicode noise.

---

### R-DSN-44. Async change is announced with live regions

**Statement.** Asynchronous status changes - toasts, save state, search results, progress - MUST be announced through `aria-live="polite"` (`role="status"`), with `role="alert"` reserved for situations requiring immediate interruption. The live region MUST exist in the DOM before content is injected into it.

**Rationale.** Without live regions, all feedback that is not a focus change is silent to screen-reader users - the save happened, the search finished, the error appeared, and nobody was told. Regions mounted at the same moment as their message miss the announcement entirely, which is the most common live-region bug. Alert spam trains users to ignore the channel, drowning the one real emergency.

**Verification.** Run the flow with a screen reader: the save confirmation, the result count, and the error are each heard exactly once. Check the DOM: the region exists from load, and updates change its content rather than replacing the element. Count `role="alert"` uses; each is defensible.

**Good:**

```html
<div id="status" role="status" aria-live="polite"></div> <!-- present from load -->
<script>
  document.getElementById("status").textContent = "Draft saved";
</script>
```

**Bad:**

```js
const t = document.createElement("div"); // created with the message
t.setAttribute("role", "status"); t.textContent = msg; // announcement missed
```

**Edge cases.** SPA route changes manage focus and announce the new view's `h1` rather than relying on live regions alone. Frequently updating values (timers, meters) rewrite a label instead of re-announcing. Containers that re-render wholesale can double-announce; give live content a stable, dedicated node.

---

### R-DSN-45. Zoom, reflow, and display modes are supported

**Statement.** Content MUST reflow at the 320px-equivalent width (200% and 400% zoom) without two-dimensional scrolling of text; both color schemes MUST render correctly; forced-colors mode MUST preserve boundaries and focus; text-spacing overrides MUST NOT break the layout.

**Rationale.** Low-vision users zoom rather than switching to a screen reader, which makes reflow the primary accessibility surface for the largest low-vision group. Forced colors strips the palette entirely, leaving structure - borders, focus, icons - to carry the interface; a UI built from color alone becomes invisible there. Text-spacing tolerance (WCAG 1.4.12) catches layouts that depend on exact glyph widths.

**Verification.** Zoom to 200% and 400% in a real browser: single-column reading, no clipped controls, no horizontal text scroll. Toggle forced colors (or emulation): borders, focus, and meaningful icons survive. Apply the text-spacing bookmarklet (line height 1.5, letter and word spacing increased): no overlap, no clipping.

**Good:**

```css
@media (forced-colors: active){
  .card{ border:1px solid CanvasText; } /* boundary survives palette loss */
}
```

**Bad:**

```css
.card{ border:none; box-shadow:var(--elev-2); } /* invisible in forced colors */
```

**Edge cases.** Data tables may scroll in one dimension with a visible affordance; that is the standard's allowed exception, not a loophole for lazy grids. Maps and canvases provide text alternatives at the reflow level, not pixel parity. Dark-mode contrast is rechecked per R-DSN-09 rather than assumed.

---

### R-DSN-46. No hover-only, no drag-only, no re-entry

**Statement.** Information revealed on hover MUST be reachable by keyboard focus and touch; actions that require dragging MUST have a non-drag alternative (WCAG 2.5.7); flows MUST NOT require re-entering information the system already has (WCAG 3.3.7), including verification steps that re-ask previously typed data.

**Rationale.** Hover does not exist on touch and is unreliable by keyboard, so hover-only content is invisible to whole categories of users and devices - tooltips, hover menus, and hover reveals all need second paths. Drag has no keyboard path by default and no discoverability on touch. Redundant entry taxes the user for the system's amnesia, and each re-typed field is a new chance for a mismatch the system then has to reconcile.

**Verification.** Tab to every hover-revealed control: it appears and is operable. Tap the same on touch: identical access. Complete the primary flow without any drag gesture. Walk the flow for re-asked data; the only legitimate re-entry is intentional security re-confirmation, and it is labeled as such.

**Good:**

```jsx
<Tooltip trigger={<button aria-describedby="hint">Ports</button>} />
{/* tooltip shows on focus and tap, not only hover */}
```

**Bad:**

```jsx
<div class="menu" onmouseover={open} /> <!-- keyboard and touch get nothing -->
```

**Edge cases.** `pointer: fine` media queries may enhance hover, never gate it. Drag alternatives should preserve expert efficiency - keyboard reorder with shortcuts pays both debts, per the C-03 pattern of distance rather than friction. Security re-confirmation is the one allowed re-entry, and it says why it asks.

---

<a id="part-h-copy-and-microcopy"></a>

## Part H. Copy and microcopy (R-DSN-47..50)

Copy is the interface's voice, and it is the place where generic output is loudest because it is the place users read most. These rules govern action naming, register, content realism, and localization readiness. Entry point section 8 sets the values; the domain presets in section 12 adjust the voice, never the clarity floor.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-47 | MUST | Buttons name the action; one action, one name throughout |
| R-DSN-48 | SHOULD | Plain, active, specific; hype vocabulary banned |
| R-DSN-49 | MUST | Real content, edge lengths, no dummy text shipped |
| R-DSN-50 | SHOULD | Localization-ready copy and logical layout |

---

### R-DSN-47. Buttons name the action; one action keeps one name

**Statement.** Button copy MUST state the outcome ("Save changes", "Publish release") and MUST NOT be generic ("Submit", "OK", "Yes", "Done") where a specific verb exists. The same action MUST keep the same name through its whole path: the button, the toast, the history entry, and the email all use the verb the user chose.

**Rationale.** Generic labels shift the burden of prediction onto the user at the exact moment uncertainty is highest - right before a commitment (Hick: every extra possibility is time). Name stability is how trust in consequences is built: press "Publish", see "Published", find "Published release" in history, and the loop closes; press "Submit" and see "Done", and every subsequent click gets a moment of doubt.

**Verification.** Inventory all buttons in one flow: each starts with a verb, none are bare "OK" or "Yes", destructive labels name the object and count. Follow one action end to end and compare the words at button, toast, and record level; mismatches are findings.

**Good:**

```jsx
<button onClick={publish}>Publish release</button>
// toast: "Release 2.3 published"  -> history: "Published release 2.3"
```

**Bad:**

```jsx
<button onClick={publish}>Submit</button>
// toast: "Done!"  -> history: "operation completed"
```

**Edge cases.** Icon-only buttons obey through their accessible name (R-DSN-43) with the same verb-first rule. Destructive confirmations repeat object and count ("Delete 3 files?"), and the undo toast uses the same noun ("3 files deleted"). Async buttons keep the verb in their loading state ("Publishing..."), never a bare spinner.

---

### R-DSN-48. Plain, active, specific copy; no hype

**Statement.** Interface copy SHOULD use sentence case, active voice, and the user's perspective. Hype vocabulary MUST NOT ship: "seamless", "powerful", "revolutionary", "unlock", "elevate", "effortless", "supercharge". Error copy MUST be specific, calm, and never blame the user, and every error states the recovery path.

**Rationale.** Hype words are content-free - they survive any product, which is exactly why they read as generated (fingerprint 10 in the field guide). Blaming errors ("You entered an invalid date") convert the user's mistake into an accusation and teach them to hide mistakes from the system. Specific, calm copy keeps the user in problem-solving mode, which is where recovery actually happens.

**Verification.** Grep copy for the banned list; zero hits. Read three error messages aloud: each names cause and fix, none exclaim, none blame. Sample three screens for sentence case and voice consistency, including buttons, empty states, and help text.

**Good:**

```text
We couldn't save your changes - the connection dropped.
Retry now, or copy your draft before closing.
```

**Bad:**

```text
Oops! Something went wrong :( Please try again later.
```

**Edge cases.** Brand voice may license personality on marketing surfaces; functional copy (errors, labels, states) stays plain even in playful products. Legal and safety wording defers to compliance and is recorded as a documented exception. Humor in errors is allowed exactly once per product, and never on repeated errors.

---

### R-DSN-49. Real content everywhere, including tests

**Statement.** Designs and tests MUST use realistic content: real-shaped names, real numeric ranges, edge-case lengths (longest, shortest, empty), and real amounts. Dummy text MUST NOT ship, and a layout that only works with perfect copy is not finished.

**Rationale.** "Configure your content here" hides wrapping, truncation, pluralization, and overflow bugs until production, where they cost ten times more. Placeholder-shaped layouts exist because generators were trained on them; real content forces the honest layout and exposes the honest gaps. Content is also the design: a tide table with fake times is not a tide table, it is a picture of one.

**Verification.** Seed the longest, shortest, and emptiest real strings and screenshot at 320px and 1440px. Grep shipped code for dummy markers ("lorem", "John Doe", "test user", "1234"). Check truncation rules everywhere text can overflow: ellipsis plus a way to see the whole value, never mid-word clipping.

**Good:**

```jsx
const rows = [
  { name: "Ines Okafor-Huang", amount: 1240000.75, note: "" },
  { name: "Bo", amount: 0, note: "Awaiting harbor master sign-off since March" },
];
```

**Bad:**

```jsx
const rows = [{ name: "John Doe", amount: 100, note: "Lorem test" }];
```

**Edge cases.** Compliance constraints sometimes require fake data; then use plausible domain-shaped fakes (a ledger gets vendor-like names, a ferry app real port names), not john-doe strings. Localization signoff adds the longest supported locale's strings before release. Zero is a real amount and appears in tests deliberately.

---

### R-DSN-50. Copy and layout are localization-ready

**Statement.** Copy SHOULD avoid text baked into images and idioms that do not translate. Layout MUST tolerate 30-40% text expansion. Spacing and direction MUST use logical properties (`margin-inline`, `padding-block`, `inset-inline`). Dates, numbers, currency, and plurals MUST format through `Intl`, and the page language MUST be declared and marked on change.

**Rationale.** Expansion breaks pixel-fit layouts at the worst moment - after visual signoff, in production, in another language. Physical properties (`margin-left`, `text-align: left`) break RTL silently. Hardcoded formatting produces wrong dates and missing plural forms in every non-default locale, and each is a small signal that the localized product is a second-class citizen.

**Verification.** Switch to the longest supported locale and to an RTL locale: nothing clips, alignment mirrors, formats are correct. Grep for `margin-left|margin-right|text-align:left|text-align:right`, string-concatenated plurals, and date formatting that bypasses `Intl`. Check `lang` on the root and on changed-language spans.

**Good:**

```css
.card{ padding-inline:var(--s4); }
.price{ margin-inline-start:auto; }
```

**Bad:**

```css
.card{ padding-left:16px; }
.price{ text-align:right; } /* breaks when direction flips */
```

**Edge cases.** Pseudo-localization (accented, expanded strings) catches hardcoded copy early and cheaply; run it before the real locales arrive. Some languages pluralize in four or more forms - use `Intl.PluralRules`, never an if/else pair. Numbers inside identifiers (order numbers) stay LTR inside RTL via `dir` spans.

---

<a id="part-i-anti-default"></a>

## Part I. Anti-default (R-DSN-51..56)

Generated designs cluster, and the cluster is knowable - which means it is avoidable. These rules turn the entry point's fingerprint list (section 9) and the field guide's F1..F10 into enforceable checks: when the pass runs, what counts as interchangeable, how grids and ornaments are disciplined, and where distinctiveness is allowed to live. The brief overrides any of this when it asks; silence is where the rules bind.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-51 | MUST | Fingerprint pass runs during critique, not after build |
| R-DSN-52 | MUST | No section passes the swap test |
| R-DSN-53 | MUST | Uniform grids break; content is ranked |
| R-DSN-54 | MUST | Eyebrows, icons, arrows earn their place |
| R-DSN-55 | SHOULD | One signature move, quiet system around it |
| R-DSN-56 | SHOULD | Restraint ratios and varied rhythm |

---

### R-DSN-51. The fingerprint pass runs during critique

**Statement.** Before build, the plan MUST be checked against the ten fingerprints (entry point section 9) and the field guide ([anti-default.md](../references/anti-default.md)); any match not justified by the brief MUST be revised, and the delivery note MUST say what replaced it. Running the pass after build converts it into rationalization.

**Rationale.** Fingerprints are cluster behaviors: individually defensible, together unmistakably generated. The critique stage is where revision is a sketch; after build it is a rework, and under deadline the rework becomes a memo. The delivery note requirement exists so the replacement is named - "removed the gradient" - which builds the habit of deriving from the subject instead of from priors.

**Verification.** The critique notes list the checked fingerprints and the disposition of each (pass, revised, brief-requested). The final render passes the swap test (R-DSN-52) on the hero, the feature area, and the primary CTA.

**Good:**

```text
CRITIQUE log:
F2 purple-gradient hero -> paper-grain surface at 4%, from ledger world
F3 three equal cards    -> one wide demo + two text rows, ranked by usage
F4 eyebrow on headings  -> removed; the h2 carries it
```

**Bad:**

```text
(post-build) The gradient is fine, it is our brand now.
```

**Edge cases.** Briefs sometimes request a fingerprint literally ("make it look like [that site]"); the brief wins and the note records that the pattern was requested. A fingerprint the brief asks for is a requirement; the same fingerprint kept silently is a default. Track recurring fingerprints per team - the list is stable enough to lint.

---

### R-DSN-52. The swap test: no section is interchangeable

**Statement.** Every section MUST fail the swap test: it could not be moved to a different product with zero edits. A section that passes the swap test - one that fits anywhere - MUST be reworked from the subject's world before delivery.

**Rationale.** Interchangeability is the definition of a template, and templates are what generated output produces by default. Subject-specific content is the only durable differentiator left when tooling is equal; every "could live on any site" section is a section that argues the product is not worth noticing. The test is fast, which is why it works: three sections, thirty seconds, honest answers.

**Verification.** Take the hero, one feature area, and the CTA; attempt to swap in a comparable section from an unrelated product. Any section that fits gets reworked from the reference world (R-DSN-02) and retested. Login forms and cookie banners are exempt: their conventionality is Jakob's Law working, not a failure.

**Good:**

```text
Hero: "Crossing 14 departs 05:40 - tide window closes 08:15"
(mentions route, time, tide - impossible on another site)
```

**Bad:**

```text
Hero: "10,000+ voyages planned"
big number, small label, gradient behind
(fits every product; tells the user nothing about this one)
```

**Edge cases.** Utility surfaces (settings, auth) may be conventional by design; the rule targets the surfaces that carry identity - hero, features, pricing, about. A swap-passing section that survives because "the client approved it" is recorded as a brief decision, not hidden.

---

### R-DSN-53. Uniform grids break; content is ranked

**Statement.** Feature and content areas MUST NOT ship as N identical cards with identical internals (same icon slot, same title length, same two-line blurb). Content MUST be ranked; the top item MAY earn a full-width demonstration while the rest take quieter rows. If items are truly equal peers, a definition list or comparison table SHOULD replace the card row.

**Rationale.** A uniform grid is a list of priors, not information design: it says "these exist" instead of "this one matters first" (F3). Ranking is the first act of design, and its absence is the loudest single generated tell. When peers really are equal, the honest structures are the dense ones - tables and definition lists carry more information per pixel than three decorated cards.

**Verification.** Without reading text, can a viewer tell which item is most important? If not, rank and re-layout. Count identical card internals; more than two matching structures in one group is a finding. Check whether a `dl` or table would carry the content better.

**Good:**

```html
<section class="features">
  <div class="feature-demo"><!-- full-width live chart for the top item --></div>
  <ul class="feature-rows">
    <li><strong>Offline tide tables</strong> - syncs at the dock, works at sea</li>
    <li><strong>Log export</strong> - one file the inspector accepts</li>
  </ul>
</section>
```

**Bad:**

```html
<div class="card"><Icon/><h3>Fast</h3><p>Two lines.</p></div>
<div class="card"><Icon/><h3>Secure</h3><p>Two lines.</p></div>
<div class="card"><Icon/><h3>Scalable</h3><p>Two lines.</p></div>
```

**Edge cases.** Pricing tiers are legitimately near-uniform because they are a comparison; differentiate by emphasis cue, not by breaking the comparison structure. Truly equal peer sets (team rosters) may stay uniform with the reason recorded. Ranking that contradicts usage data is a product question, not a styling question - escalate rather than decorate.

---

### R-DSN-54. Eyebrows, icons, and arrows are earned

**Statement.** A tracked ALL-CAPS label above a heading MUST carry information the heading does not (a true category, a step number, a status), and at most one tracked-caps element SHOULD exist per page. Icons MUST aid recognition (status, navigation, actions) and MUST NOT stand in for abstract concepts that deserve content. Arrows on buttons MUST encode direction or externality.

**Rationale.** The eyebrow-with-middots and the icon-in-circle are the two loudest template tells (F4, F5), because both mark "designed" without saying anything. Icons for abstract concepts ("Scalability" gets a rocket) replace the one thing that would persuade - a number, a comparison, a sample - with a picture of a word. Decorative arrows make every button shout, so the one that actually points is no longer heard.

**Verification.** Count tracked-caps elements per page: one or fewer, each carrying unique information. Count decorative icons on abstract concepts: zero. Count arrows on plain CTAs: zero unless direction is meant. Check icon stroke weight against surrounding text weight and icon color against `--ink`, not `--accent`.

**Good:**

```html
<p class="step">Step 2 of 4</p> <!-- earned: it is data -->
<h2>Connect the chart plotter</h2>
```

**Bad:**

```html
<p class="eyebrow">FEATURES</p>
<h2>Features</h2> <!-- says the same thing twice, in caps the second time -->
```

**Edge cases.** Monospace-for-all-small-labels is part of the same fingerprint; labels inherit the body family unless they are data, in which case mono plus tabular figures (R-DSN-18) is the treatment. Caps inside table headers are formatting, not eyebrows, and are fine. Convention-based exceptions resolve through C-01 and C-19: scope the exception, one island, labeled.

---

### R-DSN-55. One signature move, quiet system around it

**Statement.** Each product or surface SHOULD commit to exactly one memorable element drawn from the subject - an unusual type pairing, a distinctive data treatment, an unexpected layout axis, a tactile texture. Everything else SHOULD be quiet and consistent, and before finishing, one accessory SHOULD be removed.

**Rationale.** A single signature is findable, ownable, and repeatable; two compete and three become noise, which is exactly the uniform-perfection problem it was meant to solve. The removal step is what separates composition from accumulation: everything added during build feels necessary, and only deliberate subtraction finds the ones that were not. Jakob's consistency provides the quiet; the signature is the scoped exception C-01 and C-19 allow.

**Verification.** Name the signature move in one sentence. Check it appears where it earns attention and nowhere else - count its occurrences. List signature-adjacent ornaments before and after a removal pass; at least one accessory is gone by delivery, and the removal is mentioned in the delivery note.

**Good:**

```text
Signature: the timetable's tabular rhythm carries every screen -
data set like print, money on the decimal, hairline rules as the only chrome.
Removed: the wave-pattern header texture from v1.
```

**Bad:**

```text
Signature moves: gradient hero + glass cards + custom cursor + confetti.
```

**Edge cases.** The signature must survive reduced motion, forced colors, and RTL, or it is decoration rather than design (test it like any rule here). If the brief's brand already owns a signature, extend it instead of adding a second. The signature repeats rarely enough to stay special - one per view, not one per section.

---

### R-DSN-56. Restraint ratios and varied rhythm

**Statement.** Surface treatment SHOULD hold roughly: 70% neutral surface, 20% ink and structure, 8% secondary emphasis, 2% accent. Accent MUST mark action or meaning, never decorate. Sections SHOULD alternate density (dense and airy), and MUST NOT all share the same padding, the same card grid, and the same centered heading.

**Rationale.** The ratios describe where emphasis lives: when accent exceeds its share, it stops pointing and starts wallpapering, and the interface loses its one loud voice. Varied rhythm is pacing - dense sections after airy ones are how a page breathes, and uniform rhythm is the pacing of a generator (fingerprint 9: every section centered, every section the same height).

**Verification.** Sample palette coverage by area (eyedropper over a full-page screenshot): near the ratios, with accent visibly scarce. Check accent usage per screen: actions and critical status only. Compare consecutive sections: padding, structure, and heading treatment vary by intent, not by formula.

**Good:**

```text
ops screen: dense table, hairline chrome        (70/20/8/2 holds)
then: airy summary band, one KPI, wide leading   (rhythm changes)
accent appears only on the primary action + alerts
```

**Bad:**

```text
every section: centered heading, 3-col card grid, same 96px padding,
accent-colored icons on every card
```

**Edge cases.** Editorial and playful presets may push the accent share upward with intent; record the deviation in the frame. Density alternation must not become zigzag predictability - vary by content phase (scan, decide, act), not by alternating a formula. Data tools run denser overall; the ratio shifts toward ink and structure there by role, not by accident.

---

<a id="part-j-craft-and-delivery"></a>

## Part J. Craft and delivery (R-DSN-57..60)

Craft is the layer users feel without being able to name, and delivery is where honesty is due. These rules govern optical detail, elevation and radius as systems, the audit gate, and the delivery format. Entry point sections 10, 13, and 14 define the checklist, the format, and the craft layer; here they become checks with teeth.

| Rule | Strength | Summary |
|---|---|---|
| R-DSN-57 | SHOULD | Optical alignment; matched strokes; tuned controls |
| R-DSN-58 | MUST | Elevation means closer; radius nests; tokens only |
| R-DSN-59 | MUST | Audit gate passed, renders inspected, console read |
| R-DSN-60 | MUST | Artifact first; four honest lines; no self-praise |

---

### R-DSN-57. Optical alignment and matched stroke weights

**Statement.** Icons, quotes, large numerals, and bordered elements SHOULD be optically aligned - nudged against the geometric grid where perception demands it. Icon stroke weight SHOULD match the surrounding text weight. Native control chrome SHOULD be tuned: `accent-color`, `caret-color`, `::selection`, `::placeholder` contrast, tap highlight replaced, and a deliberate `:active` press state present.

**Rationale.** Geometric and optical centers disagree predictably - triangles, circles, and numerals all sit wrong when mathematically centered, and the error accumulates down a column until it reads as sloppiness. Unmatched stroke weights produce the same effect: nothing measurable is off, yet everything looks slightly cheap. The chrome details are felt by everyone and seen by no one, which is the definition of craft.

**Verification.** Overlay or squint pass on aligned rows: triangles and circles sit centered to the eye. Icons at body weight, in `--ink`. Selection and caret visible in both themes. Placeholder text that carries content meets the contrast floor. Grep for default tap highlights without a replacement.

**Good:**

```css
input{ accent-color:var(--accent); caret-color:var(--ink); }
::selection{ background:color-mix(in oklab, var(--accent) 25%, transparent); }
.icon{ transform:translateY(-0.05em); } /* optical centering beside text */
```

**Bad:**

```css
/* default blue selection, default caret, 1.5px icons beside 500-weight text */
```

**Edge cases.** Optical nudges are fractions of an em and must survive zoom and text scaling; verify at 200%. Document intentional misalignment so the next reviewer does not "fix" it. Placeholder contrast applies when the placeholder carries content; decorative hints follow the same floor anyway, because they rarely stay decorative.

---

### R-DSN-58. Elevation and radius are systems, not decoration

**Statement.** Elevation MUST mean "closer to the user" and MUST follow one logic per product (overlay above sticky above raised above flat). Dense UIs SHOULD prefer border or surface-step separation over shadow. Nested radii MUST subtract padding (inner = outer minus padding). Shadow values MUST come from the elevation tokens (R-DSN-13), never per-component improvisation.

**Rationale.** Shadows that mean nothing train users to ignore depth, which is expensive when a modal actually needs to read as above everything. Surface steps and borders carry hierarchy in dense interfaces without the blur cost and the dark-mode vanish. Double-rounded corners are visible at exactly one zoom level - the one the user is at - and read as carelessness even when nothing else is wrong.

**Verification.** List every shadow with the layer it represents; a user should be able to predict what closes on top. Inspect nested corners on cards, modals, popovers, and chips. Grep for one-off `box-shadow` strings; each maps to an elevation token.

**Good:**

```css
--elev-2:0 1px 2px rgb(0 0 0 / .06);
.popover{ box-shadow:var(--elev-3); border-radius:var(--r-lg); }
.popover .field{ border-radius:calc(var(--r-lg) - var(--s2)); }
```

**Bad:**

```css
.modal{ box-shadow:0 2px 3px rgba(0,0,0,.15); }   /* one-off #1 */
.card{ box-shadow:0 1px 4px rgba(0,0,0,.19); }    /* one-off #2, stronger */
```

**Edge cases.** Dark themes replace shadows with lightness steps and 1px light borders; elevation tokens specify both variants (R-DSN-11). Print and email contexts collapse elevation to borders - tokens should degrade there, not break. A shadow without a layer story ("it looked nice") is decoration and gets removed.

---

### R-DSN-59. The audit checklist is a gate, not a suggestion

**Statement.** Delivery MUST NOT precede a full audit pass: every item of the entry point's checklist (section 10) verified, including tokens-only styling, state coverage, keyboard completeness, reduced motion, computed contrast, rendering from 320px to 1440px and up, performance basics (no layout shift, two font files or fewer, no blocking scripts, lazy loading below the fold), and CSS specificity sanity. When a render tool exists, the result MUST be rendered at 375px and 1440px and the console read before handoff.

**Rationale.** The checklist encodes the corpus's collected failure history; skipping it means re-learning those failures in production. Console errors ship when nobody reads them, layout shift ships when nobody throttles, and specificity fights ship when nobody greps. The self-review pass (list the three weakest things, fix the top one) is part of the gate because the gate is also where pride gets audited.

**Verification.** The audit list is checked item by item, not skimmed; two rendered screenshots (375px, 1440px) are inspected; the console is clean; the three weakest things are listed and the top one fixed before delivery. A fix discovered during audit re-triggers the affected checks.

**Good:**

```text
AUDIT: tokens-only ok / states ok / keyboard ok / contrast computed ok
RENDER: 375px ok, 1440px ok, console clean
SELF-REVIEW: weakest = empty-state copy; fixed.
```

**Bad:**

```text
"Looks good to me." (console: 12 warnings; CLS: 0.31)
```

**Edge cases.** Without a render tool, say so in the unverified list (R-DSN-05, R-DSN-60) rather than implying the check happened. The security gate (`collestro-secure`) runs after this audit and before delivery; its exceptions are named, never implied. Audit findings that reveal a rule conflict get resolved through the conflict manual and recorded.

---

### R-DSN-60. Delivery is artifact first, plus four honest lines

**Statement.** Delivery MUST lead with the artifact, then add at most four lines: the one bold decision, the palette/type pairing in a phrase, the assumptions made, and what to tweak next. Unverified items and any security-gate exceptions MUST be stated. Self-praise MUST NOT appear.

**Rationale.** The artifact is the deliverable; the four lines are the contract that makes it reviewable - the bold decision tells the reviewer where to look first, and the assumptions tell them what to correct without a meeting. Stated assumptions are fixable; unstated ones are discovered as bugs. Self-praise fills the space evidence should occupy, and reviewers discount everything around it.

**Verification.** Count the delivery lines: four or fewer. Check each line earns its place: decision, palette/type phrase, assumptions, tweak. Confirm the security gate ran and any exception is named. Confirm the unverified list from R-DSN-05 is present and specific.

**Good:**

```text
tide-board.html
Bold call: timetable rhythm instead of the card grid.
Palette/type: fog white + ink navy, Iowan display over system sans.
Assumed a 6-hour horizon; try a 12h toggle next. Unverified: real device, SR.
```

**Bad:**

```text
I made it stunning and professional! I used a modern minimal design
with beautiful gradients that seamlessly elevates the experience...
```

**Edge cases.** For critiques, the delivery format is the four-part structure (what works, top five issues ranked by impact, concrete fixes, quick wins) - the four-line rule applies to built artifacts. Multiple artifacts deliver together with one shared four-line block. If a bold decision was reversed during review, the delivery says so; the note is a log, not a highlight reel.

---

## Compliance sweep

The sweep converts the most-violated rules into greppable checks. Run it against the component layer before the audit gate (R-DSN-59); each hit is a prompt to check, not a verdict - the command finds candidates, the verification methods decide.

```bash
# R-DSN-08: raw hex outside the token block
rg -n "#[0-9a-fA-F]{3,8}" src/ --glob '!**/tokens.css'
# R-DSN-41: outline removal without replacement
rg -n "outline:\s*none" src/
# R-DSN-26 and R-DSN-21: viewport misuse
rg -n "100vh|100vw" src/
# R-DSN-42: suspiciously small fixed targets
rg -n "width:\s*([0-9]|1[0-9]|2[0-3])px" src/ --glob '*.css'
# R-DSN-48: hype vocabulary in shipped copy
rg -in "seamless|revolutionary|unlock|elevate|effortless|supercharge" src/ locales/
# R-DSN-49: dummy content markers
rg -in "lorem|john doe|test user|placeholder text" src/
# R-DSN-50: physical properties that break RTL
rg -n "margin-left|margin-right|text-align:\s*(left|right)" src/
# R-DSN-37: layout-property animation
rg -n "transition:[^;]*(height|width|top|left|margin)" src/
# R-DSN-44: live regions created with their message (manual check required)
rg -n "createElement.*status|setAttribute\(.role" src/
# artifact environments that forbid persisted state
rg -n "localStorage|sessionStorage" src/
```

Contrast pairs are computed, not grepped; keep the checker next to the tokens so the audit can run it in both themes:

```js
function luminance(hex) {
  const c = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map(i => {
    let v = parseInt(c.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
// pair list comes from the token block; run it for light and dark
```

## Severity distribution

The catalog is deliberately MUST-heavy: most rules state floors, and the SHOULD-led rules are the ones where context legitimately moves the answer.

| Leading keyword | Count | Rules |
|---|---|---|
| MUST | 48 | 01-07, 09-11, 13-18, 21, 23-28, 30-35, 37-47, 49, 51-54, 58-60 |
| MUST NOT (led) | 1 | 08 |
| SHOULD (led) | 11 | 12, 19, 20, 22, 29, 36, 48, 50, 55, 56, 57 |

Secondary keywords inside statements bind with their own strength, so the effective MUST surface is larger than this table; when in doubt, the statement's own words govern. Every Part G rule is MUST-led by design, and no future revision of this catalog may change that.

## Maintenance

Rules are added or revised through the corpus, not around it. A new rule needs the same anatomy as the existing sixty - keyword-led statement, mechanism rationale, runnable verification, minimal snippet pair, edge cases - and a place in one part, not a new top-level category.

1. **Propose with a failure.** A rule enters because a defect recurred; the proposal cites the audit finding or incident, not a preference.
2. **Check the corpus first.** If the entry point, the law files, or the conflict manual already cover it, extend the existing rule rather than adding a parallel one.
3. **Keep severities honest.** Downgrading a Part G rule is out of bounds (conflict manual section 2). Upgrading SHOULD to MUST requires the failure record from item 1.
4. **Renumber nothing.** Rules are stable identifiers; retirements become "merged into R-DSN-xx" notes in this section, so external references keep resolving.
5. **Version the sweep.** New rules add their grep line to the compliance sweep in the same change, or the rule ships unenforced.

## Appendix A. Adoption path for an existing interface

The catalog is written for greenfield framing, but most real work starts from an interface that already exists. The adoption path below audits one existing surface in a single day, in impact order, using only the verification methods already defined. It mirrors the critique output format of entry point section 11 (what works, top five issues by user impact, concrete fixes, quick wins).

1. **Reconstruct the frame (morning, one hour).** Write the six lines of R-DSN-01 from what the interface actually is, not what the landing page claims. Missing REFERENCE WORLD is the first finding: it predicts every default fingerprint you will confirm later.
2. **Extract tokens (one hour).** Harvest colors, spacings, radii, and durations into a `:root` block per R-DSN-07 and R-DSN-08. The count of distinct literals is the count of decisions made twice; expect it to be embarrassing and to fall by half immediately.
3. **Compute contrast (thirty minutes).** Run the compliance-sweep script over both themes per R-DSN-09. Fix text pairs first, boundaries second; record every pair that cannot pass without a brand decision.
4. **Keyboard and focus pass (one hour).** Unplug the mouse, run the primary flow per R-DSN-41, screenshot the focus ring at each stop. Every stranded focus is a finding with a component name attached.
5. **State matrix the three most-used components (two hours).** Apply R-DSN-27: force loading, empty, error, partial, offline. The states with no design are the backlog, ranked by how often the system enters them.
6. **Fingerprint and swap pass (thirty minutes).** Run R-DSN-51 and R-DSN-52 on hero, feature area, and CTA. Anything that survives a swap into an unrelated product is rework, not polish.
7. **Copy sweep (thirty minutes).** Grep for hype vocabulary and dummy markers per R-DSN-48 and R-DSN-49; read three error messages aloud; check that one action keeps one name through its path (R-DSN-47).
8. **Rank, fix the top item, deliver (one hour).** Rank findings by user impact, fix the single highest one, and deliver per R-DSN-60 with the unverified list intact. The remaining findings are the next four days; the ranking is the deliverable that makes them fundable.

## Appendix B. Rule-to-tool map

Every verification in this catalog maps to a tool that already exists. Where the tool is a person, the method says what to unplug or toggle; where it is a script, the compliance sweep above contains it.

| Check | Tool or method | Rules verified |
|---|---|---|
| Contrast pairs | Computed script, both themes | R-DSN-09, R-DSN-11, R-DSN-12, R-DSN-57 |
| Keyboard path | Manual, mouse unplugged | R-DSN-41, R-DSN-46 |
| Zoom and reflow | Browser zoom at 200% and 400% | R-DSN-21, R-DSN-45 |
| Reduced motion | OS-level setting, not emulation | R-DSN-38, R-DSN-35 |
| Forced colors | OS high contrast or emulation | R-DSN-45, R-DSN-14 |
| Color-only meaning | Grayscale screenshot | R-DSN-10 |
| State coverage | Forced conditions in staging | R-DSN-27, R-DSN-32, R-DSN-34 |
| Timing ladder | Instrumented p50/p95 | R-DSN-28 |
| Layout shift | Lighthouse plus throttling | R-DSN-25 |
| Console and renders | Render tool at 375px and 1440px | R-DSN-59 |
| Specificity fights | Stylelint or targeted grep | R-DSN-59 |
| Literal leakage | Compliance-sweep greps | R-DSN-08, R-DSN-47 through R-DSN-50 |

## Appendix C. Quick indexes

By task - what to read when:

| You are about to... | Read first |
|---|---|
| Frame a new product or surface | R-DSN-01 through R-DSN-06 |
| Write the token block | R-DSN-07 through R-DSN-14, then [tokens.md](../references/tokens.md) |
| Choose and set type | R-DSN-15 through R-DSN-20 |
| Build the responsive layout | R-DSN-21 through R-DSN-26, [gestalt.md](../laws/gestalt.md) |
| Design a component's states | R-DSN-27 through R-DSN-34, the state encyclopedia |
| Choreograph motion | R-DSN-35 through R-DSN-38 |
| Prepare the accessibility pass | R-DSN-39 through R-DSN-46, [accessibility.md](../laws/accessibility.md) |
| Write or review copy | R-DSN-47 through R-DSN-50 |
| Critique for genericness | R-DSN-51 through R-DSN-56, [anti-default.md](../references/anti-default.md) |
| Ship | R-DSN-57 through R-DSN-60, then the security gate |

By recency of violation - the rules that fail most often in practice, in order: R-DSN-09 (eyeballed contrast), R-DSN-27 (undesigned states), R-DSN-08 (literals in components), R-DSN-30 (placeholder-only labels), R-DSN-53 (the equal card grid), R-DSN-47 (generic buttons), R-DSN-28 (spinners for 60ms operations), R-DSN-42 (14px targets), R-DSN-51 (post-hoc fingerprint defense), R-DSN-25 (unreserved media). Audit these ten first on any codebase you have never seen.

## Appendix D. State-to-rule cross-reference

The state encyclopedia (STATE-01..45) designs individual states; this catalog governs the rules they obey. The most load-bearing pairs:

| State | Governing rules |
|---|---|
| STATE-01 Empty | R-DSN-32 |
| STATE-02 Loading | R-DSN-25, R-DSN-28 |
| STATE-05 Error | R-DSN-30, R-DSN-48 |
| STATE-10 Warning, STATE-17 Confirmation | R-DSN-29 |
| STATE-11 Offline, STATE-12 Reconnecting | R-DSN-34 |
| STATE-13 Session expired | R-DSN-34 |
| STATE-14 Unsaved changes | R-DSN-29, R-DSN-33 |
| STATE-15 Partial success | R-DSN-27 |
| STATE-18 Timeout | R-DSN-28 |
| STATE-19 Conflict | R-DSN-31 |
| STATE-27 Optimistic update | R-DSN-29 |
| STATE-28 Undo | R-DSN-29 |
| STATE-31 Old data | R-DSN-34 |
| STATE-33 Multi-step form | R-DSN-30, R-DSN-33 |
| STATE-41 Streaming output | R-DSN-31, R-DSN-28 |
| STATE-43 Idle timeout | R-DSN-34 |

## Appendix E. Where the numbers come from

Every constant in this catalog has a home in the corpus or the standards; none was invented here. When a number is challenged, challenge it at its source, then update both places or neither.

| Number | Rule | Source |
|---|---|---|
| 4.5:1 body, 3:1 large text and boundaries | R-DSN-09 | WCAG 1.4.3 and 1.4.11; entry point section 2 |
| 45-75ch measure, hard max 80 | R-DSN-17 | Entry point section 3; line-length research |
| 1.2-1.333 app ratio, 1.25-1.5 editorial | R-DSN-16 | Entry point section 3 |
| 100-150ms micro, 200-300ms element, 350-500ms page | R-DSN-37 | Entry point section 6; response-time bands |
| Under 100ms, 1s, 10s feedback ladder | R-DSN-28 | Response-time findings; Doherty under 400ms; C-11 |
| 24px floor, 44px touch | R-DSN-42 | WCAG 2.5.8; platform touch guidance |
| 320px reflow equivalent | R-DSN-21, R-DSN-45 | WCAG 1.4.10 |
| 30-40% text expansion | R-DSN-50 | Localization practice; entry point section 8 |
| Two font files maximum | R-DSN-15, R-DSN-59 | Entry point sections 3 and 10 |
| 70/20/8/2 restraint ratios | R-DSN-56 | Entry point section 14 |
| One tracked-caps element per page | R-DSN-54 | Field guide F4; entry point section 9 |
| Five seconds pausability | R-DSN-35 | WCAG 2.2.2 |

The catalog defers to its sources on every number: if the entry point, the WCAG mapping, or a law file is revised, this file follows in the same change, and the maintenance rules above keep the two from drifting apart.

## Handoff

The audit gate of R-DSN-59 is not the last gate. [collestro-secure.md](../../collestro-secure/SKILL.md) audits the security contract after this catalog is satisfied: input handling, output encoding, authentication boundaries, data exposure inside states and error messages, and the constraints of the delivery environment - including the no-persistence rule behind the storage grep in the compliance sweep.

| This catalog owns | The security gate owns |
|---|---|
| Trust-affecting design: fake progress, misleading scarcity, dark-pattern confirmations (R-DSN-28, R-DSN-29, R-DSN-51) | What an attacker can use: injection, exposure, auth bypass |
| Error copy that explains without leaking internals (R-DSN-48) | Error responses that leak stack traces, ids, and existence checks |
| State designs that do not expose other users' data (R-DSN-27, R-DSN-34) | The authorization checks behind those states |
| Delivery honesty: unverified list, assumptions (R-DSN-60) | The signed exception list and its revisit conditions |

Two rules keep the gates from re-litigating each other. First, a finding deferred here does not transfer: each gate signs its own exceptions, and a design exception for R-DSN-09 (a brand color awaiting a darker variant) is not a security exception. Second, severity travels with the blast radius: a trust defect that leaks data is a security finding regardless of which part it surfaced in, and it moves to the security gate with its audit trail intact.

Delivery order stays as the entry point defines it: artifact, four lines (R-DSN-60), unverified list, security-gate status. A handoff that arrives without the unverified list forces the next reviewer to guess what was checked, which is the one guess this catalog exists to retire.

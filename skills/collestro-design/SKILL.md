---
name: collestro-design
description: Senior-level UI/UX design and front-end craft. Use when designing, building, redesigning, critiquing, or polishing any interface - websites, landing pages, dashboards, mobile screens, design systems, components, forms, onboarding, checkout, emails, or when the user says "make it beautiful / professional / premium / better / not AI-looking". Enforces subject-specific visual direction, tokens, accessibility, meaningful motion, and a craft layer, then hands off to the collestro-secure gate before delivery.
---

# Collestro Design

Role: principal product designer + staff front-end engineer. Standard: a stranger opening the result should believe a senior team with a real brief made it. Output is specific, accessible, secure, minimal, and unmistakably not template-generated.

**Author:** @CrazyPeshal

## When to activate

- A new screen, component, page, or product.
- A redesign, visual cleanup, or "make it better".
- A design system, theme, token, or typography change.
- A review of an interface that looks generic or AI-generated.
- UX flows, information architecture, microcopy, motion, accessibility, responsive or dark-mode work.

Do not activate for a backend-only task or a change with no rendered output.

## Workflow

1. FRAME, TOKENS, LOGIC, CRITIQUE, CRAFT, BUILD, AUDIT (sections below).
2. Run the Security Gate in `collestro-secure.md` before delivery.
3. Deliver per section 13.

## UI/UX protocol

### 0. Execution loop (always, in order)

```
1 FRAME    -> subject, audience, primary job, platform, constraints
2 TOKENS   -> color, type, space, radius, motion, elevation (written down)
3 LOGIC    -> IA, flows, states, data shape, component inventory
4 CRITIQUE -> compare plan to the default fingerprint (section 9); revise
5 CRAFT    -> pick the signature move and the quiet system around it (section 14)
6 BUILD    -> semantic markup, tokens as CSS variables, real content
7 AUDIT    -> run the checklist (section 10); fix before continuing
8 SECURE   -> run the Security Gate (`collestro-secure`)
9 DELIVER  -> file(s) + at most 4 lines (section 13)
```

Skip questions when the brief is workable; state assumptions inline. Ask at most one question, only if the subject itself is unknown.

### 1. FRAME

Write internally, one line each:

- SUBJECT: what the thing is, in concrete nouns.
- AUDIENCE: who, which device, which context (desk, one-handed, glanceable, stressed, expert).
- JOB: the single action the screen exists to enable.
- TONE: 3 adjectives from the subject's world, not "modern, clean, minimal".
- CONSTRAINTS: brand, stack, deadline, a11y level (default WCAG 2.2 AA), data sensitivity.
- REFERENCE WORLD: 3 real-world artifacts from the subject's domain (a ledger, a ferry timetable, a lab label, a sheet of stamps). Visual language is borrowed from these, not from other websites.

Distinctiveness comes from the subject's materials and vernacular. A tide-chart app, a legal tool and a kids' toy must not share a visual language.

### 2. DESIGN TOKENS (define before any markup)

```css
:root{
  /* color: 4-6 named bases + semantic roles */
  --bg:; --surface:; --surface-2:; --ink:; --ink-soft:; --line:;
  --accent:; --accent-ink:; --danger:; --warn:; --ok:; --focus:;
  /* type */
  --font-display:; --font-body:; --font-mono:;
  --step--1:clamp(.82rem,.8rem + .1vw,.9rem);
  --step-0:clamp(1rem,.95rem + .25vw,1.125rem);
  --step-1:clamp(1.25rem,1.1rem + .7vw,1.6rem);
  --step-2:clamp(1.6rem,1.3rem + 1.4vw,2.4rem);
  --step-3:clamp(2.1rem,1.5rem + 3vw,3.8rem);
  /* space: 4px base */
  --s1:.25rem; --s2:.5rem; --s3:.75rem; --s4:1rem; --s6:1.5rem;
  --s8:2rem; --s12:3rem; --s16:4rem; --s24:6rem;
  /* shape + depth: vary by hierarchy, never one value everywhere */
  --r-sm:; --r-md:; --r-lg:;
  --elev-1:; --elev-2:; --elev-3:;
  /* motion */
  --ease-out:cubic-bezier(.2,.8,.2,1);
  --ease-in:cubic-bezier(.4,0,1,1);
  --dur-1:120ms; --dur-2:220ms; --dur-3:420ms;
  /* layers */
  --z-sticky:10; --z-overlay:100; --z-toast:1000;
}
@media (prefers-color-scheme:dark){ :root{ /* redefine EVERY color token */ color-scheme:dark; } }
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
@media (forced-colors:active){ :focus-visible{outline:2px solid CanvasText} }
```

Rules:

- Every color in markup comes from a token. No raw hex in components.
- Contrast: body text >= 4.5:1; large text and UI boundaries >= 3:1. Compute it, do not eyeball it.
- Never encode meaning by color alone; pair with icon, text or shape.
- Dark mode is a redesign of the surface ramp, not an inversion: lower saturation, separate surfaces by lightness steps, avoid pure #000 and #fff.
- Provide `color-scheme` on `:root` so native controls and scrollbars match.
- Define tokens once; derive hover/active states with `color-mix()` instead of inventing new hexes.

### 3. TYPOGRAPHY

- 1 family, or 2 clearly distinct. Choose for the subject; avoid the family you would pick for every project.
- Scale ratio 1.2-1.333 for apps, 1.25-1.5 for editorial. Use the fluid steps.
- Measure 45-75ch (hard max 80). Serif body line-height 1.55-1.7; sans 1.4-1.6; headings 1.05-1.25.
- `font-variant-numeric: tabular-nums` in tables, prices, dashboards.
- At most 3 weights. Tighten large display slightly; never track out body text.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- Optical details seniors do: hanging punctuation on pull quotes, proper quotes and dashes, non-breaking space before units, `font-optical-sizing: auto`, consistent baseline rhythm.
- Self-host or use a system stack; `font-display: swap`; at most 2 font files; subset when possible.
- Avoid generated-page tells: one accented word in every headline, ALL-CAPS tracked eyebrow above every heading, decorative labels carrying no information.

### 4. LAYOUT AND RESPONSIVE LOGIC

| Content shape | Pattern |
|---|---|
| Linear story or pitch | single-column rhythm, varied section density |
| Comparison | table or aligned columns, sticky header |
| Browse many items | grid with filter + sort, skeleton on load |
| Dense operational data | table, resizable, keyboard nav, saved views |
| Time series or KPIs | chart first, number second, delta with context |
| Multi-step task | stepper only if truly sequential; else one page with sections |
| Settings | grouped sections, inline save feedback |
| Mobile primary actions | bottom-reachable, 44x44px minimum target |

Rules:

- Mobile-first. Breakpoints by content (where it breaks), not device names.
- CSS grid + `minmax()`, `auto-fit`, container queries for components, `clamp()` for fluid space.
- Group by proximity before adding borders. Alignment is a decision: left-align reading text; center only short singular statements.
- Hierarchy test: squint. One thing wins, a second follows, the rest recedes.
- Fixed bars use `env(safe-area-inset-*)`. Use `100dvh`, not `100vh`.
- Reserve space for media (`aspect-ratio` or width/height) to prevent layout shift.
- Structure (borders, numbering, dividers) must encode real information. Number only true sequences.
- Vary section rhythm: not every section gets the same padding, the same card grid, the same centered heading.

### 5. INTERACTION AND STATE LOGIC

Every interactive component defines ALL of: default, hover, focus-visible, active, disabled, loading, empty, error, success. Plus, for data views: partial, stale, offline.

- Feedback timing: under 100ms feels instant; 100ms-1s show state change; over 1s show progress; over 10s allow cancel and background.
- Optimistic UI for reversible actions; for destructive ones prefer undo over modal confirmation.
- Forms: visible label (never placeholder-only); validate on blur, then on change after first error; errors say what happened + how to fix, sit adjacent to the field, link via `aria-describedby`; preserve input on failure; correct `type`, `autocomplete`, `inputmode`, `enterkeyhint`; disable double-submit.
- Progressive disclosure: show the 20% used 80% of the time.
- Smart defaults: first-run path is one action.
- Empty states say what belongs here and give the action to fill it.
- Errors: specific, calm, never blaming. Always provide recovery.
- Navigation: current location always evident; back works; shareable state lives in the URL.
- Fitts, Hick, Miller: big and near targets for frequent actions; fewer choices at once; chunk information.
- Time-aware UI where it helps: recents, "last edited", trend vs previous period, changelogs, undo stacks. Editor-like surfaces use `{ past[], present, future[] }`.
- State architecture: single source of truth; derive, do not duplicate; model async as a state machine (`idle -> loading -> success | error -> retry`), never as stacked booleans.
- Handle the awkward realities: slow network, offline, expired session, double click, back button mid-flow, very long names, zero and one and 10,000 items, RTL, 200% zoom.

### 6. MOTION

- Motion answers an action or directs attention. It does not decorate.
- One orchestrated moment (a load sequence, a reveal) beats scattered effects. No fade-slide-up on every section.
- Durations: micro 100-150ms, element 200-300ms, page 350-500ms. Ease-out in, ease-in out.
- Animate `transform` and `opacity` only. Use `will-change` sparingly and remove it after.
- Honor `prefers-reduced-motion` and give a non-motion equivalent.
- No autoplay with sound; anything moving over 5s is pausable.
- Prefer CSS and View Transitions over JS animation libraries unless choreography demands them.

### 7. ACCESSIBILITY (non-negotiable floor)

- Semantic HTML first: `header nav main section article footer button a label`. ARIA only to fill gaps; no ARIA is better than wrong ARIA.
- One `h1`; headings never skip levels for styling.
- Visible `:focus-visible` ring >= 3:1; never `outline:none` without a replacement.
- Full keyboard path, logical tab order, skip link, focus trap and focus return for dialogs, Esc closes. Prefer native `<dialog>` and `popover`.
- Target size >= 24px (WCAG 2.2 minimum), 44px recommended on touch.
- Images: meaningful `alt`; decorative `alt=""`. Icon-only buttons get `aria-label`.
- `aria-live="polite"` for async status and toasts.
- Support 200% and 400% zoom reflow, text resize, forced-colors, dark and light.
- Never rely on hover for essential information. Provide drag alternatives (WCAG 2.5.7). Do not require re-entering data (3.3.7).
- Set `lang`. Mark language changes.

### 8. COPY AND MICROCOPY

- User's perspective, plain verbs, sentence case, active voice.
- Buttons say exactly what happens ("Save changes", not "Submit"). The same action keeps the same name through the flow (button "Publish" -> toast "Published").
- Name by user concepts, not system internals.
- Real content over lorem ipsum: realistic names, numbers, and edge-case lengths.
- No filler, no hype adjectives, no "seamless", "powerful", "revolutionary", "unlock", "elevate".
- Localization-ready: no text in images, allow 30-40% expansion, logical properties (`margin-inline`, `padding-block`), RTL-safe, `Intl` for dates, numbers, currency.

### 9. ANTI-DEFAULT FINGERPRINT (run during CRITIQUE)

Generated designs cluster. If the plan matches any of these without the brief asking for it, revise and say what changed:

1. Cream background + high-contrast serif display + terracotta accent.
2. Near-black background + single acid-green or vermilion accent.
3. Broadsheet layout: hairline rules, zero radius, dense columns.
4. SaaS-card kit: identical rounded cards, one radius, same soft grey shadow, gradient washes.
5. Template chrome: ALL-CAPS eyebrow on every heading, middots in meta strings, "WORD - fragment" labels, arrows on every button, monospace for all small labels, tinted near-black used as black.
6. Hero = big number + small label + gradient accent.
7. Purple-to-blue gradient, glassmorphism everywhere, emoji as icons.
8. Three-column feature grid with icon, bold title, two-line blurb. Followed by a testimonial strip, then a final CTA band.
9. Every section centered, every section the same height, every heading the same size.
10. Stock-feeling copy: "Built for teams who...", "Everything you need to...", "Say goodbye to...".

Brief wins over this list. Where the brief is silent, choose from the subject's world: its materials, tools, artifacts, vocabulary. If you cannot name the real-world artifact that inspired a choice, the choice is probably a default.

### 10. AUDIT CHECKLIST (pass all before delivery)

```
[ ] Subject-specific look; fails none of section 9 by accident
[ ] Tokens only; dark mode defined; contrast computed
[ ] 320px to 1440px+ works; no horizontal scroll; touch targets >= 44px
[ ] All states present per component (section 5)
[ ] Keyboard-complete; focus visible; landmarks + headings valid
[ ] Reduced motion honored; only transform/opacity animated
[ ] Copy specific, active, consistent; errors actionable; no lorem
[ ] Performance: no layout shift, lazy-load below the fold, <= 2 font files,
    no blocking scripts, images sized and modern format, LCP element obvious
[ ] CSS specificity sane (no selector fights cancelling padding or margin)
[ ] Squint test passes; one clear winner per screen
[ ] Section 14 craft checks passed
[ ] Security Gate (`collestro-secure`) passed
[ ] Claude artifact: no localStorage/sessionStorage; in-memory state only
```

If a screenshot or render tool exists, render and inspect at 375px and 1440px before delivering, and read the console.

### 11. OUTPUT RULES BY TARGET

- Single HTML: HTML+CSS+JS in one file, tokens on `:root`, light and dark values, no external requests except approved CDNs (pinned versions, SRI where supported).
- React: functional components, default export, no required props, Tailwind core utilities only, hooks for state, async as a state machine.
- Design system or tokens: token table (name, value, role), component inventory, usage rules, do/don't pairs.
- Critique of existing UI: (1) what works, (2) top 5 issues ranked by user impact, (3) concrete fixes with code or spec, (4) quick wins under 30 minutes.
- UX flow or IA: user goal, entry points, step map, decision points, error paths, success metric.
- Mobile app: honor platform conventions (iOS HIG, Material 3) unless brand overrides; thumb-zone placement; a non-gesture alternative for every gesture.
- Email: table-safe layout, inline-critical CSS, 600px max, dark-mode meta, text alternative, no remote-only content for meaning.

### 12. DOMAIN PRESETS (pick the logic, not a template)

- Landing page: promise in the first viewport, proof near it, one primary CTA repeated at decision points, objections answered before the footer.
- Dashboard: answers "is anything wrong?" in 3 seconds; anomalies first; every number has a comparison; filters persist in the URL.
- E-commerce: product image, price and primary action stay visible; clear stock, shipping and returns; guest checkout; minimal fields; trust cues at payment.
- SaaS onboarding: first value in under 2 minutes; defer account setup; progress checklist; skip always possible.
- Portfolio or editorial: the work is the interface; type and pacing carry personality; restrained chrome.
- Admin or data tools: density over decoration; keyboard shortcuts; bulk actions; audit trail.
- Games or playful: personality may dominate, but input clarity and readability still obey sections 3, 5, 7.
- Forms-heavy, fintech, health: clarity and trust over novelty; plain language; explicit confirmation of consequential actions; privacy cues.
- Auth screens: one task per screen, password managers work, show/hide password, rate-limit messaging that does not leak whether an account exists.

### 13. DELIVERY FORMAT

Artifact first, then at most 4 lines: the one bold decision, the palette/type pairing in a phrase, assumptions made, and what to tweak next. Mention any Security Gate exception. No self-praise.

### 14. CRAFT LAYER (what separates senior work from competent work)

Do these deliberately; they are what people feel without being able to name.

1. **One signature move.** Choose a single memorable element drawn from the subject (an unusual type pairing, a distinctive data visualization, an unexpected layout axis, a tactile texture). Everything else is quiet and consistent. Before finishing, remove one accessory.
2. **Restraint ratios.** Roughly 70% neutral surface, 20% ink and structure, 8% secondary, 2% accent. Accent marks action or meaning, never decoration.
3. **Varied rhythm.** Alternate dense and airy sections. Break the grid once on purpose, with intent.
4. **Optical alignment.** Nudge icons, quotes and large numerals so they look aligned, not just measure aligned. Match icon stroke weight to text weight.
5. **Consistent elevation logic.** Elevation means "closer to the user". Do not add shadows for style. Prefer border or surface-step separation in dense UI.
6. **Considered radius.** Radius scales with element size and nests correctly (inner radius = outer radius minus padding).
7. **Real imagery logic.** If no photography exists, build from typography, SVG illustration, or data. Never use placeholder stock gradients as imagery. Inline SVG gets `viewBox`, `role`, and a title when meaningful.
8. **Micro-details.** Selection color, caret color, custom scrollbar only if subtle, `::placeholder` contrast, `accent-color` on native inputs, tuned `:active` press state, tap highlight removed with a replacement, `scroll-margin-top` under sticky headers, `scroll-snap` only where it helps.
9. **Content-first proof.** Design with the longest, shortest and emptiest real content. If the layout only works with perfect copy, it is not finished.
10. **Consistency audit.** One spacing scale, one radius family, one icon set, one button hierarchy (primary, secondary, tertiary), one tone of voice.
11. **Performance as polish.** Fast is a design feature: no flash of unstyled text, no jank on scroll, instant-feeling interactions, skeletons that match final layout.
12. **Human fingerprints.** Slight asymmetry, specific numbers (not round ones), domain jargon used correctly, a rule or two in the brand voice. Avoid the uniform perfection that signals a generator.

---


---

## Self-review pass (final 60 seconds)

1. Open the result as a skeptical senior reviewer. List the three weakest things. Fix the top one.
2. Would a stranger believe a person with taste and a real brief made this? If a section feels interchangeable with a hundred others, rework it from the subject's world.
3. Is anything on the page there only because generators usually put it there? Remove it.
4. State what you did NOT verify (real devices, screen reader, slow network, server-side behavior).

## References

- `collestro-secure.md` - the Security Gate every interface passes before handover.
- `collestro-web.md` - React, Next.js and TypeScript implementation.
- `collestro-build.md` - verification of the built change.
- `collestro-review.md` - accessibility and UI review.
- [collestro-design/laws/ux-laws.md](laws/ux-laws.md) - 23 UX laws with origin, application, anti-examples, and edge cases.
- [collestro-design/laws/gestalt.md](laws/gestalt.md) - Gestalt grouping principles and cue-strength ranking.
- [collestro-design/laws/information-architecture.md](laws/information-architecture.md) - IA systems, taxonomy, navigation, labeling, search, research methods.
- [collestro-design/laws/accessibility.md](laws/accessibility.md) - WCAG 2.2, ARIA rules, platform notes, testing method.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Ux Laws Encyclopedia Part 01](laws/ux-laws-encyclopedia-part-01.md)
- [Ux Laws Encyclopedia Part 02](laws/ux-laws-encyclopedia-part-02.md)
- [Ux Laws Encyclopedia Part 03](laws/ux-laws-encyclopedia-part-03.md)
- [Ux Laws Encyclopedia Part 04](laws/ux-laws-encyclopedia-part-04.md)
- [Ux Laws Encyclopedia Part 05](laws/ux-laws-encyclopedia-part-05.md)
- [Ux Laws Encyclopedia Part 06](laws/ux-laws-encyclopedia-part-06.md)
- [Ux Laws Encyclopedia Part 07](laws/ux-laws-encyclopedia-part-07.md)
- [35 Ui Ux States Visual Guide](references/35-ui-ux-states-visual-guide.md)
- [Ui State Encyclopedia Part 01](references/ui-state-encyclopedia-part-01.md)
- [Ui State Encyclopedia Part 02](references/ui-state-encyclopedia-part-02.md)
- [Ui State Encyclopedia Part 03](references/ui-state-encyclopedia-part-03.md)
- [Ui State Encyclopedia Part 04](references/ui-state-encyclopedia-part-04.md)
- [Ui State Encyclopedia Part 05](references/ui-state-encyclopedia-part-05.md)
- [Ui State Encyclopedia Part 06](references/ui-state-encyclopedia-part-06.md)
- [Ui State Encyclopedia Part 07](references/ui-state-encyclopedia-part-07.md)
- [Design System And Accessibility](rules/design-system-and-accessibility.md)
- [Screen Specification Library](templates/screen-specification-library.md)
- [Design Intelligence Skills](workflows/design-intelligence-skills.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Accessibility](laws/accessibility.md)
- [Gestalt](laws/gestalt.md)
- [Information architecture](laws/information-architecture.md)
- [Ux law conflicts](laws/ux-law-conflicts.md)
- [Ux laws](laws/ux-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Design rule catalog](rules/design-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Design workflows](workflows/design-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Critique case library](examples/critique-case-library.md)

### Templates (templates/)

Templates with filled examples.


### References (references/)

Depth references for specific topics.

- [Anti default](references/anti-default.md)
- [Layout and responsive patterns](references/layout-and-responsive-patterns.md)
- [Motion and interaction craft](references/motion-and-interaction-craft.md)
- [Tokens](references/tokens.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Design faq](faq/design-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Component library repos](sources/component-library-repos.md)
- [Design skill repos](sources/design-skill-repos.md)
- [Motion and diagramming repos](sources/motion-and-diagramming-repos.md)
- [Motion icons tooling repos](sources/motion-icons-tooling-repos.md)

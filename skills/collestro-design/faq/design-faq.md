# Design FAQ

Eighty-plus numbered answers to the questions that recur in design review, implementation, and handoff - grouped into ten sections, each answer self-contained: the rule, the smallest correct implementation, and a link for depth. Code fragments are minimal and complete; contrast and states references point into the skill's own files rather than repeating them.

Scan the index in section 11 when a specific symptom brought you here (a broken focus ring, a dark-mode control that refuses to theme, a form that fails only on touch). Read a whole section when you are about to start work in that area.

## Table of contents

- [1. Framing and briefs](#1-framing-and-briefs)
- [2. Tokens and theming](#2-tokens-and-theming)
- [3. Typography](#3-typography)
- [4. Layout and responsive](#4-layout-and-responsive)
- [5. States and interaction](#5-states-and-interaction)
- [6. Motion](#6-motion)
- [7. Accessibility](#7-accessibility)
- [8. Copy and microcopy](#8-copy-and-microcopy)
- [9. Anti-default and craft](#9-anti-default-and-craft)
- [10. Tooling and troubleshooting](#10-tooling-and-troubleshooting)
- [11. Index by problem](#11-index-by-problem)

---

## 1. Framing and briefs

### Q1. The brief is just "make it look better". Where do I start?

Extract the subject from the product itself, because a visual pass without a subject drifts to the nearest default. Read the interface, the docs, and a handful of support tickets; then write the five framing lines from section 1 of [collestro-design.md](../../collestro-design/SKILL.md):

- SUBJECT: concrete nouns ("appointment scheduler for physio clinics", not "healthcare platform").
- AUDIENCE: device and context ("desk, between patients, 20-second tasks").
- JOB: the one action this screen exists to enable.
- TONE: three adjectives from the subject's world.
- CONSTRAINTS: stack, deadline, WCAG 2.2 AA, data sensitivity.

Then name three real-world artifacts the visual language borrows from (FAQ Q3) and proceed with stated assumptions. Ask a question only if the subject itself is unknown - "what does this screen cost the user if it fails" is a better question than "what style do you want".

### Q2. The brief lists five goals. Which one do I design for?

Rank by leverage: which goal, achieved, makes the others cheaper. A checkout that finishes faster also raises repeat purchase; a dashboard that surfaces anomalies also reduces support load. Give the winner the primary action, the strongest position, and the one accent; demote the rest to reachable-but-quiet positions (secondary buttons, footer links, tabs).

```text
Goals from brief:
1. "increase signups"        -> primary CTA, hero position
2. "show enterprise trust"   -> proof block beside the claim, not a badge wall
3. "push the new API"        -> one section, its own decision point
4. "get blog subscribers"    -> footer + one inline mention
5. "recruit for hiring"      -> footer link only
```

If two goals genuinely tie in leverage, they belong on different screens - that is an information-architecture decision, not a layout one ([information-architecture.md](../laws/information-architecture.md)).

### Q3. What is a "reference world", and how literally should I use it?

A reference world is the set of three real-world artifacts from the subject's domain whose material properties the design borrows: a tide table, a lab label, a ledger page, a departure board. Borrow material properties - paper texture, signal-flag color logic, ruled-line rhythm, tabular numerals - never a layout screenshot. The artifact dictates texture, color temperature, typographic character, and density.

The test is nameability: for each distinctive choice you made, name the artifact behind it. "The hairlines come from the ledger's ruling; the oxblood accent comes from debit ink." If you cannot name one, the choice is probably a default wearing a costume - rework it ([tokens.md](../references/tokens.md) shows six worked worlds).

### Q4. How do I design for an audience I have never met?

Use the task as the proxy for the person. The three dimensions that actually change design decisions:

- Expertise: expert users forgive density and reward shortcuts; occasional users need explicit labels and one obvious path.
- Stress: stressed users (incident response, medical intake) need calm colors, forgiving validation, and no time pressure.
- Context of use: one-handed (bigger targets, bottom-reachable actions), glanceable (contrast, hierarchy), desk (density is fine).

Pick the most conservative assumption when unsure - larger targets, more explicit states, more text. Write the assumption line into the handoff, then validate with a five-second test or click test on the finished screen ([ux-laws.md](../laws/ux-laws.md) on selective attention and mental models).

### Q5. When do I ask the user a question instead of assuming?

The main skill allows at most one question, and only when the subject itself is unknown. Workable briefs get assumptions written inline, not questions. Ask when the answer changes the shape of the design - audience, platform, or the one job - and never when it changes only styling, because styling is revisable in review and a blocking question costs a day.

```text
Ask:      "Is this screen for the clinic staff or the patients?"  (changes IA)
Do not:   "Do you prefer rounded corners?"                        (revise in review)
```

If you must ask, offer a default: "I will assume staff-facing unless you say otherwise by Thursday."

### Q6. The stakeholder wants "keep everything, just nicer". How do I frame the redesign?

Run workflow 9 ([design-workflows.md](../workflows/design-workflows.md)) with a preservation constraint. Concretely: render the current page, list what works (task paths, nav labels, working flows), then rank what does not by user impact - trust killers first, task blockers second, genericness third. Fix in that order and show before/after renders for each fix, so "nicer" is a list of verified changes rather than a taste debate.

Do not redesign unmeasured: every removed section is a claim someone in the org made once. The quick-wins list (fixes under 30 minutes each) buys goodwill that funds the structural fixes.

### Q7. How do I know if a brief is workable enough to start?

Check the four load-bearing facts: subject (what the thing is), job (the one action), platform (web, mobile, email), constraints (deadline, a11y level, stack). If subject and job are known, start and state assumptions - the loop's CRITIQUE pass will catch drift. If the platform is unknown, decide it from the content shape: tables and tasks imply web app; a pitch implies landing page; a digest implies email.

```text
Workable:  "Scheduling app for ferry crews, phone-first, ship in June."
Thin:      "Modern website for our company."   -> extract nouns from their site, then start
```

A deadline is a constraint, not a brief; do not stall waiting for a document that will never arrive.

### Q8. A stakeholder request contradicts user needs ("add a popup"). How do I respond?

Translate the business goal behind the request, then propose the least-damaging mechanism that serves it, with the cost stated factually. A popup is rarely the goal - reach, announcement, or conversion is. Offer the mechanism that achieves the goal without interrupting the task: an inline banner, a delayed and dismissible notice, a dedicated announcement slot in the empty state.

```text
Request:  "Add an exit-intent popup for the discount."
Goal:     more first purchases.
Alternative: discount shown on the pricing section + cart page, plus email capture
in the footer. Cost of popup: task interruption, mobile hostility, banner blindness.
```

If the stakeholder insists, agree on a measurement window and a kill criterion before launch. Argue with data and tasks, never with taste.

### Q9. How specific should TONE adjectives be?

Specific enough that each one constrains a token or a behavior. "Tide-table precise" fixes near-square radii, tabular numerals, and cool ink blues. "Signal-clear" fixes one saturated status color and no others. "Salt-worn" fixes texture opacity and surface warmth. Three adjectives that each map to visible decisions beat ten that map to vibes.

```text
Actionable:   "ledger-precise, ink-on-paper, stamped-official"
              -> square radii, serif display, stamp-red only for warnings
Not usable:   "clean, modern, professional, user-friendly"
              -> constrains nothing; delete all four
```

If an adjective cannot survive the question "what would this forbid?", it is decoration ([collestro-design.md](../../collestro-design/SKILL.md) section 1).

### Q10. How do I frame something with no visible UI, like an API or a CLI?

The rendered output is wider than the screen: docs pages, the dashboard that shows usage, the output formats, and the error strings are all the interface. Frame the artifact's readability as the design job - code samples with realistic values, tables that survive long identifiers, error text that states what happened and the fix.

```text
SUBJECT:  a webhook-delivery API for marketplace sellers
JOB:      a developer goes from key creation to first received event in under 10 minutes
WORLD:    man pages, spec sheets, terminal themes - mono discipline, no decoration
```

The reference world for developer surfaces is print documentation and the terminal, not marketing sites; density and precision are the craft ([design-faq.md](../faq/design-faq.md) section 9 for the anti-default pass on docs).

---

## 2. Tokens and theming

### Q11. What is the practical difference between a primitive and a semantic token?

Primitives are the raw inventory (`--gray-700: #374151`); semantics are the roles components consume (`--ink: var(--gray-700)`). Components reference semantics only. The distinction earns its keep the moment dark mode or a rebrand arrives: you redefine the semantic mapping once, and every component follows.

```css
:root {
  /* primitives: the ramp, rarely used directly */
  --gray-0:#ffffff; --gray-100:#f3f4f6; --gray-900:#111827;
  --teal-600:#0d9488; --teal-200:#99f6e4;
  /* semantics: the only names components may use */
  --bg:var(--gray-0); --surface:var(--gray-100); --ink:var(--gray-900);
  --accent:var(--teal-600); --accent-ink:#ffffff;
}
@media (prefers-color-scheme:dark){ :root{
  --bg:var(--gray-900); --surface:#1f2937; --ink:var(--gray-100); --accent:var(--teal-200);
}}
```

If a component contains `var(--teal-600)`, that is a bug: roles drift from colors and dark mode breaks silently.

### Q12. How do I name tokens so a rebrand does not break them?

Name by role, never by value. `--accent` survives a switch from teal to oxblood; `--teal-600` used semantically does not - every usage site becomes a lie to hunt down. The discipline: primitives may carry value names (they are the palette inventory), semantics may not.

```css
/* survives rebrands */
--accent: ...; --accent-ink: ...; --accent-soft: ...;
--danger: ...; --warn: ...; --ok: ...;
--line: ...; --surface: ...; --surface-2: ...;
/* does not survive */
--button-green: ...; --error-red: ...; --light-gray: ...;
```

Audit rule: grep the codebase for semantic-named tokens used with value-shaped names (`-red`, `-blue`, `-green`) and rename before the rebrand, not during it (see Q19 for chart ramps, which are the legitimate exception).

### Q13. How many colors should a small product ship with?

Four to six named bases plus the semantic roles. The working set: bg, surface, surface-2, ink, ink-soft, line, accent, accent-ink, danger, warn, ok, focus - twelve roles, typically derived from five or six real colors. Every additional base color must earn a distinct job; "we might want more" is not a job.

```css
/* the complete working set for most products */
--bg --surface --surface-2 --ink --ink-soft --line
--accent --accent-ink --danger --warn --ok --focus
```

Watch the restraint ratios in section 14 of the main skill: 2% accent on screen. If you need fourteen base colors, the design is encoding information in hue that should be encoded in text, icons, or position.

### Q14. How do I derive hover, active, and disabled states without inventing new hexes?

Derive states from the base token with `color-mix()` so a rebrand or dark-mode change propagates automatically. Hover is a small step toward ink; active steps further; disabled reduces opacity and drops the shadow rather than introducing a new gray.

```css
.btn { background:var(--accent); color:var(--accent-ink); }
.btn:hover  { background:color-mix(in oklab, var(--accent), var(--ink) 12%); }
.btn:active { background:color-mix(in oklab, var(--accent), var(--ink) 22%); }
.btn:disabled { opacity:.45; }
```

Two exceptions stay hand-authored: focus (see Q73) and danger confirmations, where the exact perceptual step matters more than derivability. Verify each derived state still passes contrast - mixing can push ink-text below 4.5:1 (Q22).

### Q15. What is the correct dark-mode surface ramp?

A ramp, not an inversion. Light mode runs bright-to-dim (surface brighter than bg); dark mode runs dim-to-bright: the page background is darkest, surfaces lift one lightness step, elevated elements lift again. Lower saturation as surfaces darken, never use pure `#000` or `#fff`, and keep text off pure white to reduce halation.

```css
/* the ramp, light -> dark */
--bg:#fafafa;       --surface:#ffffff;     --surface-2:#f0f0f0;   /* light */
--bg:#101214;       --surface:#181b1f;     --surface-2:#22262b;   /* dark */
```

Inversion fails because shadows are invisible on dark backgrounds - separation must come from lightness steps and 1px `--line` borders instead. Full field guide: Q79 and the dark block of each world in [tokens.md](../references/tokens.md).

### Q16. How do I support a manual theme toggle plus the system default?

Let the system default stand via `prefers-color-scheme`, and let an explicit choice override it through a `data-theme` attribute set before first paint (a blocking inline script in `head`, reading a stored preference). Keep the tokens in one place; only the selector changes.

```css
:root { --bg:#fafafa; --ink:#171717; }
@media (prefers-color-scheme:dark){ :root:not([data-theme=light]) { --bg:#101214; --ink:#e7e7e7; } }
:root[data-theme=dark]  { --bg:#101214; --ink:#e7e7e7; }
:root[data-theme=light] { --bg:#fafafa; --ink:#171717; }
```

```html
<script>
  try { var t = localStorage.getItem("theme");
    if (t) document.documentElement.dataset.theme = t; } catch (e) {}
</script>
```

The toggle is tri-state (system, light, dark); a binary switch silently breaks the "follow system" expectation. Note: inside Claude artifacts, keep theme state in memory only - no `localStorage` (audit checklist, section 10).

### Q17. Should I precompute `color-mix()` values as fallbacks?

Ship `color-mix()` directly in 2025+ baselines unless your support matrix includes legacy Safari or enterprise Chromium builds. If it does, declare a static fallback line first, then the derived line - the cascade does the rest, and you delete the fallbacks when support ends.

```css
.btn:hover {
  background:#0b6e99;                                            /* fallback */
  background:color-mix(in oklab, var(--accent), var(--ink) 12%);
}
```

One caveat applies even on modern browsers: `color-mix` interpolates in the chosen space, so `oklab` keeps perceptual steps even; `srgb` darkens faster. Pick one space project-wide and note it in the token docs, or hover states will look different across components.

### Q18. The brand color fails contrast on white. What do I do?

Do not darken the brand color globally - that starts a drift where every surface has its own "adjusted brand" value. Fix it at the role level with three options, in order of preference: a dedicated `--accent-ink` for text placed on the accent; a darker text-accent for text that sits on light surfaces while the true brand stays on fills; or a tinted surface (`accent at 8-12%`) behind ink that passes.

```css
--accent:#0d9488;            /* brand, used for fills and large graphics */
--accent-ink:#ffffff;        /* text on accent fills - computed, not assumed */
--accent-text:#0f766e;       /* darker sibling for links on light surfaces */
```

```css
.link { color:var(--accent-text); }        /* 4.6:1 on --bg */
.fill { background:var(--accent); color:var(--accent-ink); }
```

Compute both pairs (Q101). If the brand police object, show the numbers: the fill keeps the exact brand value; only text-on-light uses the computed sibling.

### Q19. How do I theme charts without a token explosion?

Charts legitimately need series colors, so give them a bounded data-vis layer: one categorical ramp (3-5 distinguishable hues), one sequential ramp (single hue, lightness steps), one diverging pair (for deltas), all defined as tokens and reused everywhere. The rule that keeps the count bounded: series colors are assigned by role in the dataset, never per-chart.

```css
:root {
  --vis-cat-1:#2563eb; --vis-cat-2:#0d9488; --vis-cat-3:#d97706; --vis-cat-4:#7c3aed;
  --vis-seq-1:#dbeafe; --vis-seq-2:#93c5fd; --vis-seq-3:#3b82f6; --vis-seq-4:#1d4ed8;
  --vis-up:#15803d; --vis-down:#b91c1c;
}
```

Redefine all of them in dark mode (lightness steps flip direction). Every series also needs a non-color channel for accessibility: direct labels, patterns, or a table alternative (Q72, Q75).

### Q20. What does NOT belong in tokens?

Values with no reuse and no cross-component meaning: a one-off padding that exists on a single marketing section, a pixel nudge that fixes one optical alignment, an illustration's internal colors. Tokens pay for themselves through reuse and theming; a token used once in one component is indirection with no return.

```css
/* NOT tokens - local decisions, kept local */
.hero { padding-block: clamp(3rem, 8vw, 6rem); }        /* one section's rhythm */
.icon-align-fix { margin-block-start: 2px; }             /* one optical nudge */
```

Z-index is the boundary case: name the layers (sticky, overlay, toast) as tokens because collisions are cross-component, but stop at five named layers. The full boundary discussion lives in workflow 7, step 4 ([design-workflows.md](../workflows/design-workflows.md)).

### Q21. How do I retrofit tokens into an existing product without a rewrite?

Strangler order, not big-bang: (1) inventory what actually exists - count raw hexes, font sizes, radii, shadows; (2) define primitives by collapsing near-duplicates; (3) add a semantic layer with aliases to old names so nothing breaks; (4) migrate new components first, then shared components, then screens by traffic; (5) enforce with a lint rule banning raw hex in components, and delete aliases on a schedule.

```css
/* phase 3: alias layer keeps old names alive while call sites migrate */
:root { --color-primary:var(--accent); --text-main:var(--ink); }
```

Full procedure with codemods and the CI gate is workflow 7 ([design-workflows.md](../workflows/design-workflows.md)); the migration fails without the lint rule - hexes creep back within weeks.

### Q22. How do I verify token contrast automatically?

Test pairs, not colors: for each semantic pairing that actually renders (ink-on-surface, accent-ink-on-accent, line-on-bg, status-on-surface), compute WCAG contrast in both modes and fail the build under threshold. A small script in CI beats every reviewer's eye.

```js
function lum([r,g,b]) {
  const f = v => { v/=255; return v<=.03928 ? v/12.92 : ((v+.055)/1.055)**2.4; };
  return .2126*f(r)+.7152*f(g)+.0722*f(b);
}
function contrast(a, b) {
  const [l1,l2] = [lum(a), lum(b)].sort((x,y)=>y-x);
  return (l1+.05)/(l2+.05);
}
// contrast([23,25,31],[231,231,231]) -> 14.9 : pass
```

Keep the pair list next to the token file so a new token forces a new pair entry. Thresholds: 4.5:1 body text, 3:1 large text and UI boundaries ([accessibility.md](../laws/accessibility.md) SC 1.4.3 and 1.4.11).

### Q23. How do I keep design files and code tokens in sync?

Pick one source of truth and generate the rest. Two workable directions: a JSON token file that generates CSS variables, Swift, and Compose equivalents (heavier, best for multi-platform); or CSS variables as truth with the design library consuming them directly (lighter, web-first). What fails is humans re-typing values in Figma variables and CSS.

```json
{ "accent": { "value": "#0d9488", "type": "color", "role": "action" } }
```

```css
:root { --accent:#0d9488; }   /* generated, never hand-edited */
```

The governance doc matters more than the tooling: who may add a token, who approves a change, and how a token gets deprecated (workflow 7, step 5).

### Q24. What is `color-scheme` and why does it matter beyond dark backgrounds?

`color-scheme` tells the browser which schemes a region supports, so native controls - form fields, scrollbars, `::-webkit-*` pseudos, the canvas behind `transparent` - render to match. Setting only background colors leaves checkboxes, date pickers, and scrollbars in the wrong scheme, which reads as broken long before any text contrast fails.

```css
:root { color-scheme:light dark; }
@media (prefers-color-scheme:dark){ :root { color-scheme:dark; } }
```

```html
<meta name="color-scheme" content="light dark">
```

This is the single most-missed line in dark-mode retrofits; the full troubleshooting list is Q103.

---

## 3. Typography

### Q25. How do I choose a type pairing for an unusual subject?

Start from the subject's artifacts, not from "a sans and a serif". A ledger tool earns a tabular, slightly condensed numeric face for figures and a quiet grotesk for labels; a maritime tool can borrow timetable grotesks; a legal tool a text serif for clauses; a kids' product a rounded display face used sparingly. Body faces must survive 45-75ch measures at 15-16px; display faces only need to survive headlines.

```css
/* maritime logistics: timetable voice */
--font-display: "Iowan Old Style", "Palatino Linotype", serif;
--font-body: system-ui, sans-serif;
--font-mono: ui-monospace, "Cascadia Mono", monospace;  /* manifests, coordinates */
```

The anti-default rule from section 3 of the main skill applies: avoid the family you would pick for every project. If the answer is "Inter again", earn character through `font-feature-settings` and tabular figures instead ([tokens.md](../references/tokens.md) shows six worked pairings).

### Q26. What fluid type scale should I use, and why `clamp()`?

A `clamp()` per step makes headings fluid without breakpoints and keeps small text pinned to readable bounds. Five steps cover most products; the ratio is 1.2-1.333 for apps, up to 1.5 for editorial. The middle value is the viewport contribution; never let it drive body text below 16px or above 18px.

```css
--step--1: clamp(.82rem, .80rem + .1vw,  .90rem);
--step-0:  clamp(1rem,   .95rem + .25vw, 1.125rem);
--step-1:  clamp(1.25rem,1.10rem + .7vw, 1.60rem);
--step-2:  clamp(1.6rem, 1.30rem + 1.4vw, 2.4rem);
--step-3:  clamp(2.1rem, 1.50rem + 3vw,  3.8rem);
```

Two disciplines keep the scale honest: components never hardcode px sizes (they use steps), and zoom testing at 200% must show growth - if your `clamp` mid-values are zero-ish, zoomed users get no benefit.

### Q27. When is a serif the right body face for an interface?

When the content is long-form reading, clause-like, or archival: contracts, medical narratives, editorial products, heritage brands. Serifs slow the eye slightly and signal "document"; for task UIs (forms, dashboards, settings), sans remains the safer default for scanability at small sizes and on low-DPI screens.

```css
/* legal intake: serif for the narrative, sans for the controls */
.clause { font-family: var(--font-serif); line-height: 1.65; max-width: 66ch; }
label, .btn, .field-hint { font-family: var(--font-sans); }
```

The failure mode to avoid: a serif display face with a serif body face and nothing else - the interface loses its voice distinction. Pair a serif voice with a sans control voice (or vice versa) and keep mono for identifiers ([tokens.md](../references/tokens.md) World 2 does exactly this).

### Q28. How do I keep numbers aligned in tables, prices, and dashboards?

Tabular numerals give every digit the same advance width, so columns of figures align without heroics. Enable them anywhere digits stack; pair with right-alignment for money and unit suffixes outside the tabular run.

```css
td.num, .price, .kpi-value {
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.price .unit { font-size: .8em; margin-inline-start: .15em; } /* EUR outside digits */
```

Two details seniors catch: proportional numerals in a dashboard make "refresh jitter" (digits wiggle on update), and decimal alignment needs either fixed precision or a mono face - pick per surface. The dashboard workflow makes this a build gate ([design-workflows.md](../workflows/design-workflows.md) WF2 step 6).

### Q29. How many weights do I need, and when do I actually need more?

Three covers nearly everything: 400 body, 500-600 emphasis and buttons, 700 for display or critical alerts. Load them as separate files only if the family supports variable fonts poorly; a variable font file gives the whole range in one request.

```css
@font-face {
  font-family: "Subject Sans";
  src: url("subject-sans[wght].woff2") format("woff2");
  font-weight: 100 900;        /* variable range */
  font-display: swap;
}
```

More than three weights is a smell: it usually means hierarchy is being delegated to weight instead of size, spacing, and position. Fake-bold from synthesized `font-weight` (when a 600 is used but only 400/700 are loaded) renders badly - check the network tab, load what you use.

### Q30. How do I avoid layout shift when web fonts load?

Four moves, in order of impact: `font-display: swap` so text renders immediately; a metric-compatible fallback via `size-adjust`, `ascent-override`, and friends; `preload` for the one primary file; and subsetting to keep files small. The metric override is the one that actually kills the shift, because the fallback occupies the same box before the real font arrives.

```css
@font-face {
  font-family: "Fallback Mono";
  src: local("Courier New");
  size-adjust: 105%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
```

Tooling note: generate the overrides from the real font's metrics, verify with the CLS number in Lighthouse, and re-check after any font swap (Q104 has the debugging path when shift persists).

### Q31. What measure and line-height should I actually use?

Body measure 45-75 characters, hard max 80; line-height 1.4-1.6 for sans body, 1.55-1.7 for serif, 1.05-1.25 for headings. Set measure on the text container, not the page, so UI chrome can be wider than the reading column.

```css
.prose {
  max-width: 62ch;
  line-height: 1.6;
  text-wrap: pretty;      /* avoids the one-word last line */
}
h1, h2 { text-wrap: balance; line-height: 1.15; }
```

Long-form and app surfaces diverge here: dashboards run dense line-heights (1.3) with tabular data, and marketing pages may relax to 1.7 for story sections - but never track out body letter-spacing to fake a measure fix; widen the column or cut the words.

### Q32. The design wants headings to skip levels. What is the correct move?

Styling never changes the heading outline: pick the level for structure, style it with a class. A `h3` that looks like an `h1` is fine; an `h1` inside an `h2`'s section is not, because assistive tech navigates by the outline, and a skipped level reads as "content went missing".

```html
<h2 class="mega">Pricing</h2>          <!-- looks huge, stays structural -->
<section aria-labelledby="p-basic">
  <h3 id="p-basic" class="body-size">Basic plan</h3>
</section>
```

If the visual hierarchy truly needs a level between the `h1` and the sections, insert the intermediate level structurally (a visually hidden or small-styled heading) rather than bending semantics to fit the mock.

### Q33. How do I typeset long-form reading differently from app UI?

Reading surfaces get: wider line-height, `text-wrap: pretty`, hanging punctuation on pull quotes, real quotes and dashes, `font-optical-sizing: auto`, and paragraph rhythm via spacing rather than blank lines. App UI gets: tighter line-heights, tabular numerals, sentence-case labels, and truncation rules with tooltips.

```css
.prose p + p { margin-block-start: 1em; }
.prose blockquote {
  quotes: "\201C" "\201D";
  text-indent: -0.45ch;      /* hanging quote */
}
.app-label { font-size: var(--step--1); letter-spacing: 0; }
```

Never share a stylesheet's typography defaults blindly across both: an editorial 1.7 line-height on a dense table destroys scanability, and a 1.3 app rhythm on prose reads cramped.

### Q34. Which optical details matter most in daily work?

The ones reviewers feel but cannot name: non-breaking space before units so "12 kg" never breaks; proper quotes and en-dashes instead of "12-14"; `font-optical-sizing: auto` on display faces that have optical axes; slight negative tracking on large display text only; matching icon stroke weight to text weight; hanging quotes and punctuation at text edges.

```css
h1 { letter-spacing: -0.015em; }              /* large text only */
label small { letter-spacing: 0; }             /* never track body */
.unit { white-space: nowrap; }
.unit::before { content: "\00A0"; }            /* nbsp before the unit */
```

Add one guardrail: automate the easy wins (a lint for straight quotes in copy strings, a nbsp convention in the CMS) because these regress silently with every new author.

### Q35. How do I make caps labels legible without the tracked-eyebrow cliché?

Use caps where they carry information: true category names, status chips, key legends - at most one tracked-caps element per page, per the fingerprint list (F4). Legibility rules for the legitimate cases: short strings only, +2-4% tracking, slightly heavier weight, and never body-size caps for paragraphs.

```css
.chip {
  font-size: var(--step--1);
  letter-spacing: .06em;
  text-transform: uppercase;
  font-weight: 600;
}
/* not this: .eyebrow { letter-spacing: .35em; } on every section */
```

If every section has a caps eyebrow, delete all but the one that carries real information (a step number, a true status). The de-default pass at the end of [anti-default.md](../references/anti-default.md) is the checklist to run.

---

## 4. Layout and responsive

### Q36. Should breakpoints follow devices or content?

Content, always. Device names fossilize ("iPad" is nine widths now); content breaks are discoverable and stable. Build at 320px, grow until the layout strains, and put a breakpoint exactly there, named for the strain.

```css
/* breakpoint named for what it fixes, not what it targets */
@media (min-width: 44rem) {   /* 3-up cards no longer orphan a fourth */
  .card-grid { grid-template-columns: repeat(3, 1fr); }
}
```

Discover the strain by dragging the window: where text wraps badly, where a row wraps to a widow, where a table needs horizontal scroll - those are your breakpoints. Most products land on two to four; more usually means components should use container queries instead (Q37).

### Q37. When is a container query better than a media query?

When the component's needed layout depends on the space it gets, not the viewport it lives in - cards inside a grid, a sidebar widget reused on two pages, a product tile in a carousel versus a listing. Media queries answer "how wide is the window"; container queries answer "how wide is my box".

```css
.tile { container-type: inline-size; }
@container (min-width: 22rem) {
  .tile { display: grid; grid-template-columns: 1fr 2fr; }
}
```

Rule of thumb: page-level composition stays in media queries; everything reusable goes in container queries. The dashboard and product-tile cases in [design-workflows.md](../workflows/design-workflows.md) both qualify - the same tile renders in a rail and a full-width list without duplicate CSS.

### Q38. How do I prevent a dangling single item in the last grid row?

Either constrain the columns so remainders never look accidental, or make the last item span the remainder on purpose. `auto-fill` with `minmax` orphans items; a deliberate span turns the orphan into a feature (a "see all" tile or a wider summary card).

```css
.grid { display: grid; gap: var(--s4);
        grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr)); }
.grid > :last-child:nth-child(odd) {
  grid-column: span 2;        /* 3-col grid: last odd item spans */
}
```

If the item count is data-driven and unknown, design the states: 1 item (full-width feature), 2 items (pair), 3+ (grid). A layout that only looks right at 12 items is not finished - the content-first proof rule in section 14 of the main skill.

### Q39. What max widths should I use for reading text versus app shells?

Reading: 45-75ch enforced on the text container (typically 60-70ch, about 600-700px). App shells: the shell can fill the viewport, but individual panes cap at readability (list panes 300-400px, content panes 700-900px, tables allowed wider). Cap with `max-inline-size` so writing modes stay logical.

```css
.prose { max-inline-size: 66ch; }
.shell { max-inline-size: 90rem; margin-inline: auto; }
.data-table { max-inline-size: none; }        /* tables may use the room */
```

The failure mode is one global wrapper doing both jobs: a 1200px prose column that fails the measure rule, or a 680px cap that strangles a table. Split the caps by content shape ([collestro-design.md](../../collestro-design/SKILL.md) section 4 table).

### Q40. How do I keep sticky headers from eating focus or content?

Two mechanisms, both cheap: `scroll-margin-top` on targets so anchored elements land below the sticky bar, and keeping the sticky header short so a focused element stays visibly reachable (WCAG 2.2's "focus not obscured" minimum). Test with keyboard Tab and a deep anchor link, not with the mouse.

```css
:root { --sticky-h: 3.5rem; }
[tabindex], :target, a[id] { scroll-margin-top: calc(var(--sticky-h) + .5rem); }
```

If the header is tall on mobile, collapse it on scroll-down rather than shrinking targets, and never put the skip link inside the sticky region where it can be obscured.

### Q41. What does "reflow at 200% zoom" actually require?

No two-dimensional scrolling and no lost content when the window is effectively halved (WCAG 1.4.10). Concretely: no fixed-width containers, tables get a reflow plan (stack, or a horizontally scrollable region that contains nothing else), media scales, and multi-column layouts collapse to one.

```css
.table-scroller { overflow-inline: auto; }   /* the only allowed 2D region */
@supports (width: 1dvw) {                     /* dvh/dvw pairs where relevant */
  .shell { min-height: 100dvh; }
}
```

Test at browser zoom 200% and 400%, not just at small viewports - zoom keeps CSS pixels but changes available space differently than a narrow phone. Both checks are gates in the audit step of every workflow here.

### Q42. When do I need `aspect-ratio`, and what breaks without it?

Any media the layout depends on before it loads: hero images, embeds, charts in a fixed slot. Without it, the box is zero-height until the resource arrives and everything below jumps - the classic CLS source that skeletons alone do not fix.

```css
.hero-media { aspect-ratio: 16 / 10; }
.chart-slot { aspect-ratio: 5 / 3; }          /* SVG renders into a stable box */
video, iframe { aspect-ratio: 16 / 9; width: 100%; }
```

For images also ship intrinsic `width`/`height` attributes so the browser reserves space before CSS loads. For dynamic-height content (feeds, chat), reserve space with a min-height on the container instead - `aspect-ratio` is for media with a known shape.

### Q43. Tabs, accordion, or one long page?

Decide by the user's job, not by the screen's height. Tabs: parallel content where the user alternates (settings groups, product info panes). Accordion: reference content scanned selectively (FAQs, spec sheets). One long page: a story or a task sequence where users benefit from scroll context and in-page search (Ctrl+F works).

```text
Alternating between panes?   -> tabs
Scanning selectively?        -> accordion with all-closed default only if content is skimmable
Reading or completing a task? -> one page, sections with real headings
```

Two failure modes to avoid: tabs that hide step 2 of a task (sequence wants a page), and accordions where the first item is always needed (open it by default or promote it out). Tabs must move focus properly and support arrow-key navigation ([accessibility.md](../laws/accessibility.md) patterns).

### Q44. How do I use `minmax()` and `auto-fit` without surprises?

Know the two: `auto-fit` collapses empty tracks (items stretch across the row), `auto-fill` keeps empty tracks (items keep their size, leftovers empty). For item grids that must look consistent regardless of count, prefer `auto-fill`; for content that should use available space (a media row), prefer `auto-fit`.

```css
/* consistent tiles regardless of count */
.tiles { grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr)); }
/* few items should spread */
.spread { grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); }
```

Surprise to check: with `auto-fit` and one item, the item goes full-width - sometimes perfect, sometimes a monster. If a single item must not stretch, cap with `max-inline-size` on the item.

### Q45. How much space between groups?

Use the proximity ratio from [gestalt.md](../laws/gestalt.md): the gap between groups is at least twice the gap inside a group. In practice, intra-group spacing at `--s2`/`--s3` (8-12px) and inter-group at `--s6`/`--s8` (24-32px); section-level separation larger still.

```css
.field + .field { margin-block-start: var(--s3); }    /* inside a group: 12px */
.fieldset + .fieldset { margin-block-start: var(--s8); } /* between groups: 32px */
```

When you are tempted to add a border or a box to separate groups, try doubling the gap first - grouping by space is quieter than grouping by chrome, and it survives dark mode and forced colors better (borders can vanish, space cannot).

### Q46. When is centering acceptable?

Center short, singular statements and nothing else: hero headlines that fit one to two lines, empty-state messages, confirmations, modal titles. Reading text, forms, tables, and anything over two lines left-aligns - ragged-center paragraphs destroy the reading path.

```css
.empty-state { text-align: center; }
.prose, .form-col, td { text-align: start; }   /* logical, RTL-safe */
```

The anti-default tell from section 9 of the main skill ("every section centered") is the thing to avoid: if a page centers every heading and every paragraph, the hierarchy signal is gone. One centered hero statement plus left-aligned everything else is the sustainable pattern.

### Q47. How do I make mobile primary actions thumb-reachable?

Put the primary action in the bottom third of the screen - bottom bar, sticky buy bar, or a full-width button after the content - and keep targets at least 44x44px with spacing between. The thumb arc covers the bottom half comfortably; top corners are the worst reach on large phones.

```css
.action-bar {
  position: sticky; bottom: 0;
  padding-block: var(--s3) calc(var(--s3) + env(safe-area-inset-bottom));
}
.action-bar .btn { min-block-size: 48px; width: 100%; }
```

Pair with the gesture rule: every gesture gets a visible control alternative (pull-to-refresh plus a refresh button; swipe-delete plus a menu delete). The mobile workflow ([design-workflows.md](../workflows/design-workflows.md) WF6) makes this an exit criterion.

---

## 5. States and interaction

### Q48. Which states must every interactive component define?

The nine from section 5 of the main skill: default, hover, focus-visible, active, disabled, loading, empty, error, success - plus, for data views, partial, stale, and offline. A component missing a state is not styled inconsistently; it is unfinished, and the missing state will be improvised by whoever builds the next screen using it.

```text
Buttons:    default hover focus active disabled loading(+busy label)
Inputs:     default focus filled error disabled readonly
Data views: loading skeleton empty error partial stale offline
Toasts:     enter steady exit + action state
```

The pragmatic method: write the state list next to the component's code (a comment or a spec table), and review new screens state-first - default state last. The encyclopedia's coverage rule ([design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) chapter 1) is the audit checklist: a state that cannot occur is documented as impossible, not silently omitted.

### Q49. Should async UI be modeled with booleans or a state machine?

A state machine. Stacked booleans (`isLoading`, `isError`, `isSuccess`) produce impossible combinations (`isLoading && isError`) that each render differently in every component. Model one `status` field with named states and transitions; derive everything the UI shows from it.

```js
// one field, legal transitions only
const machine = {
  idle:    { LOAD: "loading" },
  loading: { RESOLVE: "success", REJECT: "error" },
  error:   { RETRY: "loading" },
  success: { REFRESH: "loading" },
};
let status = "idle";
function send(event) { status = machine[status][event] ?? status; render(status); }
```

The payoff shows in the failure cases: retry returns through `loading` (so the button state is always correct), and refresh cannot collide with a pending error. Booleans multiply; states enumerate - and enumerate is testable.

### Q50. When is optimistic UI safe, and what is the rollback pattern?

Optimistic UI is safe for reversible actions with low conflict odds: renames, toggles, reordering, adding an item to a list. It is wrong for payments, anything with server-side validation that can genuinely reject, and anything the user cannot undo. The pattern: apply locally immediately, send the request, and on failure roll back plus surface the error with the original value restored.

```js
function togglePin(item) {
  const prev = item.pinned;
  setItems(patch(item, { pinned: !prev }));          // optimistic
  api.pin(item.id, !prev).catch(() => {
    setItems(patch(item, { pinned: prev }));          // rollback
    toast("Could not pin - network error", { action: "Retry" });
  });
}
```

Pair with an undo affordance (Q53) so the optimistic change is also reversible by the user. If rollback happens often, the action was not a good candidate - move it to an explicit save model.

### Q51. What validation timing does not fight the user?

Blur first, then change after the first error, and never validate on first keystroke. On blur, the user has finished the field and wants to know if it is right; after an error exists, on-change gives immediate correction feedback. Validating mid-typing flags "K" as an invalid name and teaches users to ignore messages.

```js
field.addEventListener("blur", validate, { once: false });
field.addEventListener("input", e => { if (hadError) validate(e); });
```

Two refinements: async checks (username availability) stay debounced and never block submission - the server validates as truth; and never disable the submit button "until the form is valid" - let users submit and get the error summary, because disabled buttons hide why nothing happens ([collestro-design.md](../../collestro-design/SKILL.md) section 5).

### Q52. Where should error messages appear, and how are they wired for screen readers?

Adjacent to the field, in text, saying what happened and how to fix it; linked to the input with `aria-describedby` so the association is programmatic; mirrored in a submit-time summary whose links move focus to the offending fields. Color or an icon alone is never the message.

```html
<input id="email" aria-describedby="email-err" aria-invalid="true">
<p class="error" id="email-err">That address has no @. Try name@company.com.</p>
```

On submit failure: move focus to the summary (or the first invalid field), announce politely ("2 fields need attention"), and keep every input's value. Error copy rules: no blame ("you entered"), no jargon, and the fix in the message - Q84 covers the writing.

### Q53. Destructive action: confirmation modal or undo?

Prefer undo over modals for anything recoverable; prefer explicit confirmation for anything with consequences outside the user's control (sending to others, deleting shared data, spending money). The ladder:

```text
recoverable (delete a draft)      -> do it + toast with Undo (5-10s)
visible impact (delete a board)   -> do it + undo + success page restores from trash
external effect (send payout)     -> review step + explicit confirm restating it
mass or permanent (purge account) -> typed confirmation + cooling-off email
```

```js
async function removeDraft(id) {
  await api.remove(id);
  toast("Draft moved to trash", { action: { label: "Undo", run: () => api.restore(id) } });
}
```

A modal that asks "Are you sure?" for a recoverable action is friction with no safety value; a bare click that deletes shared data is negligence. The ladder is the compromise ([ui-state-encyclopedia-part-04.md](../references/ui-state-encyclopedia-part-04.md) STATE-10, STATE-28).

### Q54. How do I handle double submits and slow networks?

Three layers: the button enters a busy state on first click (label becomes "Sending...", spinner replaces icon, pointer events blocked); the request carries an idempotency key so a retry cannot double-charge; and the timeout path shows real progress or a cancel, per the timing bands in Q59.

```js
let busy = false;
payBtn.onclick = async () => {
  if (busy) return;
  busy = true; payBtn.dataset.busy = "true";
  try { await api.pay({ idempotencyKey: crypto.randomUUID(), ...cart }); }
  finally { busy = false; delete payBtn.dataset.busy; }
};
```

Disabling the button is not enough on its own - `disabled` greys it and drops it from the tab order mid-flight; the busy state keeps context. If the operation exceeds ten seconds, offer cancel and background continuation (STATE-21, STATE-41).

### Q55. What makes an empty state convert instead of dead-end?

Three parts: what belongs here, why it is empty, and the one action that fills it. The action is a real button (or a seeded sample), never "Click here" or an empty icon. Empty states are the onboarding of every screen - they carry the product's voice at the moment of maximum confusion.

```html
<div class="empty">
  <h2>No reports yet</h2>
  <p>Reports collect the checks you run on a schedule.</p>
  <button>Create your first report</button>
  <button class="ghost">Start from a sample report</button>
</div>
```

Distinguish zero-from-onboarding (STATE-01: teach + act) from zero-from-filtering (STATE-08: show the query, offer reset and broader suggestions). A blank box with a lonely icon fails both jobs ([references/35-ui-ux-states-visual-guide.md](../references/35-ui-ux-states-visual-guide.md) State 01).

### Q56. How do I show stale data without lying?

Three honest mechanisms, combined: a visible timestamp near the data ("updated 4 min ago"), a non-blocking banner when staleness crosses a threshold the domain cares about, and an explicit refresh action with a defined result. Never silently re-render fresh numbers into a view the user believes is live.

```html
<p class="freshness" role="status">Updated 4 min ago
  <button class="ghost">Refresh</button></p>
<p class="stale-banner" hidden>Showing cached data from 09:12 - reconnecting.</p>
```

Define the threshold per domain: a dashboard at 60 seconds, a bank balance at zero (always fetch), a product catalog at minutes. The dashboard workflow ([design-workflows.md](../workflows/design-workflows.md) WF2 step 3) makes the freshness token a build gate.

### Q57. When should UI state live in the URL?

Whenever the user can reproduce, share, or return to a view: filters, search terms, sort orders, tab selections, multi-step wizard position, drill-down selections. If the answer to "would a colleague need this exact view" is yes, it belongs in the URL.

```text
/ledger?range=2026-03&status=open&sort=amount-asc&step=3
```

The failure cases: state only in component memory (refresh loses the view), or everything in the URL (scroll position, focus - noise that breaks shares). Serialization rule: the state a support ticket needs is the state the URL carries.

### Q58. What happens when the user hits back mid-flow?

The back button must never destroy work silently. Design three layers: steps live in the URL so back returns a step with input intact; forms with real work guard against leaving (`beforeunload` or router guard with a keep-my-draft choice); and completion is never reachable by accident - success screens are entered forward, and back from them goes to a sensible pre-flow view.

```js
// step 3 of 4; back goes to step 2 with data, not to the internet
history.pushState(null, "", "/apply/3");
window.addEventListener("popstate", restoreStepFromUrl);
```

Test the awkward path on purpose: complete a step, go back, change an answer, go forward - the flow must reconcile, not duplicate (STATE-14, STATE-19 in the encyclopedia).

### Q59. What feedback should each response-time band give?

The bands from section 5 of the main skill, made concrete: under 100ms, the state change itself is the feedback (button pressed, row selected). 100ms-1s: show the requested state changing (spinner in place, skeleton matching final layout). 1-10s: explicit progress with an estimate when honest ("Uploading 3 of 8 files"). Over 10s: cancel, background continuation, and a notification path.

```text
<100ms   -> instant state change, no spinner at all
100ms-1s -> inline busy state on the trigger
1-10s    -> progress + partial results where possible
>10s     -> progress + cancel + background + notify
```

Spinners on sub-100ms operations make interfaces feel slower than they are - the Doherty threshold works both ways ([ux-laws.md](../laws/ux-laws.md)).

### Q60. How do I handle concurrent edits to the same record?

Detect and reconcile, never silently overwrite. Lightweight version: store an `updatedAt` per record; on save conflict, show what changed on both sides with keep-mine, keep-theirs, and merge-where-possible options. Heavyweight: real-time presence for editor-like surfaces, with field-level locks when a team asks for them.

```js
if (server.updatedAt > my.loadedAt) {
  showConflict({ mine: myDraft, theirs: server.record });
  // options: keep mine | keep theirs | field-by-field merge
}
```

The design failure to avoid: a toast "someone else changed this record" with no path forward. Conflicts are a designed state (STATE-19), with copy that names the other editor when the product knows who it was.

---

## 6. Motion

### Q61. What durations and easings should I standardize on?

Three duration tokens and two easings cover almost everything: micro 100-150ms (hover, press, selection), element 200-300ms (collapse, toast, state swap), page 350-500ms (navigation, orchestration). Ease-out for entrances (fast start, gentle landing), ease-in for exits, and a symmetric ease for symmetric moves.

```css
--ease-out: cubic-bezier(.2, .8, .2, 1);
--ease-in:  cubic-bezier(.4, 0, 1, 1);
--dur-1: 120ms; --dur-2: 220ms; --dur-3: 420ms;
```

The failure mode is per-component improvisation: 350ms hovers and 90ms page transitions both read as lag or jitter. Standardize in tokens (section 2 of the main skill), and let choreography (one orchestrated sequence) be the only place a custom curve appears.

### Q62. Which properties are safe to animate, and why do the others jank?

`transform` and `opacity` - the compositor can move and fade without recalculating layout or repainting. Animating `width`, `height`, `top`, `left`, or `margin` forces layout on every frame, which drops frames on mid-tier devices exactly when the interface is showing off.

```css
/* expand a panel without animating height */
.panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--dur-2) var(--ease-out); }
.panel.open { grid-template-rows: 1fr; }
.panel > div { overflow: hidden; }
```

When a dimension must change (accordion above), the grid-rows trick animates the layout in a contained way, or you accept one layout and animate a clip/transform instead. `will-change` is a scalpel, not a spray - set it during the animation window, remove it after (section 6 of the main skill).

### Q63. How do I honor `prefers-reduced-motion` without losing meaning?

Collapse animation to instant state changes, and make sure the meaning survives without motion: a reveal becomes an immediate render, a spinner becomes a textual status, a chart's entrance becomes the final frame. The global collapse block from the main skill tokens handles the mechanics; the design work is verifying nothing communicated by motion is lost.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

The audit question per animation: "with motion removed, does the user still learn what happened?" If the answer is no (a purely visual flourish carrying state), redesign the state so text or position carries it (Q65).

### Q64. One orchestrated entrance, or effects on everything?

One orchestrated entrance, always. A load sequence that stages the hero, then primary proof, then the nav - 400ms total, ease-out - reads as intentional; `fade-slide-up` with stagger on every section reads as generated (F7 in [anti-default.md](../references/anti-default.md)). Everything after the entrance is feedback motion: hover, press, state changes at micro durations.

```css
.hero > * { opacity: 0; translate: 0 12px; animation: arrive var(--dur-3) var(--ease-out) forwards; }
.hero > :nth-child(2) { animation-delay: 80ms; }
.hero > :nth-child(3) { animation-delay: 160ms; }
@keyframes arrive { to { opacity: 1; translate: 0 0; } }
```

The test: remove every animation on the page. If nothing is harder to understand, most of them were decoration - keep the entrance and the feedback, cut the rest.

### Q65. When does motion genuinely aid comprehension?

When it preserves spatial continuity: a dialog grows from the button that opened it; a collapsed panel expands from its header; a card moves into its detail view; an item flies into the cart. The motion answers "where did this come from and where did it go" - information text cannot carry as cheaply.

```css
dialog { /* starts near its invoker via view-transition or FLIP */
  transition: transform var(--dur-2) var(--ease-out), opacity var(--dur-2) var(--ease-out);
}
```

The inverse test for motion you are about to add: does it encode direction, origin, or causality? If it only draws attention repeatedly, it is decoration and belongs to the one orchestrated entrance or nowhere ([collestro-design.md](../../collestro-design/SKILL.md) section 6).

### Q66. How do I animate list insertions and removals without jank?

Animate only the entering and leaving items, keep the rest stable, and measure: items enter with a transform/opacity micro-animation (120-180ms), leave via a captured-size collapse, and the list never re-lays-out as a visible jump. Stable keys (no array index) are what make this possible in frameworks.

```js
// leaving item: capture height, animate to 0, then remove from DOM
el.style.height = el.offsetHeight + "px";
requestAnimationFrame(() => {
  el.style.transition = "height var(--dur-2), opacity var(--dur-2)";
  el.style.height = "0px"; el.style.opacity = "0";
  el.addEventListener("transitionend", () => el.remove(), { once: true });
});
```

Long lists: virtualize first, animate second - animating 500 rows re-rendering is a jank generator regardless of properties used.

### Q67. Are carousels ever justified?

Rarely, and only with full control affordances: visible previous/next controls, pause on hover and an always-visible pause for autoplay (which should be off by default), a scroll position indicator, and every slide reachable by keyboard. The decision test: would the content survive as a static row or grid? If yes, no carousel.

```html
<div class="rail" role="group" aria-label="Recent uploads" tabindex="0">
  <!-- horizontally scrollable row, native scroll, snap optional -->
</div>
<button class="rail-prev" aria-label="Previous">...</button>
<button class="rail-next" aria-label="Next">...</button>
```

The honest alternative is a native horizontal scroll row with visible edge cut-off (closure cue) and buttons - users understand scrolling; they do not trust autoplay ([ux-laws.md](../laws/ux-laws.md) on selective attention).

### Q68. How do I keep animated content interactive while it moves?

Four rules: animate transform/opacity so hit targets stay put (Q62); keep `pointer-events` active during transitions unless a gesture would misfire, in which case block for the duration and say why; never lock scroll to run an animation (scroll-lock is a state, not a side effect); and let any animation be interruptible - a second click during a 220ms transition must not queue weirdness.

```css
.drawer { transition: translate var(--dur-2) var(--ease-out); }
.drawer[data-open="false"] { pointer-events: none; }  /* closed: out of hit-testing */
```

Test by mashing: rapid toggling, tabbing during an entrance, opening two dialogs in sequence. If mashing produces stuck states, the animation owns state it should not - drive state from the data, not from the animation's end event.

---

## 7. Accessibility

### Q69. When is ARIA appropriate, and when is plain HTML better?

Plain HTML wins whenever a native element exists: `button`, `a href`, `label`, `select`, `details`, `dialog`, `input type="date"`. Native elements carry keyboard behavior, roles, and platform integration for free; ARIA is for the gaps - custom widgets, live regions, and label corrections - and wrong ARIA is worse than none because it announces false semantics.

```html
<!-- native: free keyboard, free role -->
<button aria-label="Close dialog">X</button>

<!-- ARIA filling a real gap: live region for async status -->
<p class="save-status" role="status">Draft saved 12:04</p>
```

The decision rule from the main skill: semantic HTML first, ARIA to fill gaps, and no ARIA is better than wrong ARIA. If a custom component needs more than three ARIA attributes to mimic a native one, use the native one ([accessibility.md](../laws/accessibility.md)).

### Q70. What is the accessible way to build a modal dialog?

Use the native `<dialog>` element first: focus trapping, Esc-to-close, and `inert` background handling come with it. What you add: `aria-labelledby` pointing at the title, focus placed on a sensible element on open, focus returned to the invoker on close, and a non-modal escape hatch when the dialog blocks a long task.

```js
const dlg = document.querySelector("#confirm");
openBtn.addEventListener("click", () => { dlg.showModal(); });
dlg.addEventListener("close", () => openBtn.focus());
```

```html
<dialog id="confirm" aria-labelledby="dlg-title">
  <h2 id="dlg-title">Delete board "Q3 plans"?</h2>
  <p>This board has 14 cards. You can restore it from trash for 30 days.</p>
  <menu><button value="cancel">Cancel</button><button value="delete" class="danger">Delete</button></menu>
</dialog>
```

If the framework's modal is not native underneath, verify the essentials yourself: trap on open, Esc works, background is `inert`, focus returns. The debugging path for a misbehaving trap is Q102.

### Q71. What do icon-only buttons actually need?

An accessible name (`aria-label` or visible text), a visible focus ring, and a target of at least 24x24px with spacing (44x44 recommended on touch). The name must be the action, not the glyph: "Delete row", not "trash-can".

```html
<button class="icon-btn" aria-label="Remove filter 'status: open'">
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><!-- x --></svg>
</button>
```

Two traps: SVG icons need `aria-hidden="true"` and `focusable="false"` (legacy IE/Edge tab stops), and a tooltip is a supplement, never the accessible name itself - the name must exist in the DOM even if the tooltip never renders.

### Q72. What does "never color alone" mean in practice for status?

Every status pairs color with a second channel: text ("Failed", "In stock"), an icon with meaning (not decorative), a shape (filled vs outline), or position. The test is grayscale conversion: if two states become indistinguishable without their hue, the design fails.

```html
<span class="status fail"><svg aria-hidden="true"><!-- x --></svg> Failed</span>
<span class="status ok"><svg aria-hidden="true"><!-- check --></svg> Completed</span>
```

```css
.status.fail { color: var(--danger); }  /* hue + word + icon: survives grayscale */
```

Apply it everywhere status appears: form validation, dashboards (Q56, WF2), diffs (added/removed with +/- text), and charts (Q19's non-color channel).

### Q73. How do I design a focus indicator that survives any background?

Two layers: a solid inner outline in the focus color and a contrast ring in the opposite direction of the surface - so on light surfaces the dark ring shows, on dark surfaces the light one does. `outline-offset` keeps the ring from touching the component, and `:focus-visible` limits it to keyboard use.

```css
:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--focus) 30%, transparent);
}
```

Verify the ring against its worst-case neighbors: on the accent fill, on the danger banner, over imagery. In forced-colors mode the outline is preserved automatically, but declare `outline: 2px solid CanvasText` explicitly (Q105).

### Q74. What target sizes should I actually ship?

WCAG 2.2's AA floor is 24x24 CSS pixels with spacing exceptions; the practical floor for touch is 44x44 (Apple HIG) or 48x48dp (Material). Ship 44px minimum on anything touch-adjacent, keep 8px between adjacent targets, and let spacing exceptions work for dense data (table row actions get spacing, not giant hit boxes).

```css
.btn { min-block-size: 44px; min-inline-size: 44px; }
.row-actions button { padding: 10px; }        /* visual small, hit area padded */
```

The audit is mechanical: list every interactive element, check its rendered box at 375px. The mobile workflow makes this an exit criterion; the desktop exception is dense admin tools with keyboard-first users - documented, not assumed.

### Q75. How do I make data tables readable non-visually?

Real `table` semantics: `caption` (or an `aria-labelledby` heading), `th` with `scope="col"`/`scope="row"`, and no layout tables pretending. Numbers that compare (deltas, percents) keep their units in the cell, not the header alone - "12%" reads aloud without hunting for context.

```html
<table>
  <caption>Invoice 4821 line items</caption>
  <thead><tr><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Price</th></tr></thead>
  <tbody>
    <tr><th scope="row">Harbor fee</th><td>1</td><td>12.00 EUR</td></tr>
  </tbody>
</table>
```

For wide tables on mobile, the scroll region (Q41) must keep headers visible (`position: sticky` within the scroller), or the non-visual and visual experiences both degrade.

### Q76. How do I announce async updates without being noisy?

One polite live region per concern, updated with text - not one region per component, and never `assertive` for background events. The region holds the latest status; screen readers announce changes to its content. Chatty regions (every keystroke, every poll) get collapsed into meaningful events ("3 new incidents", not 3 separate announcements).

```html
<div class="visually-hidden" role="status" aria-live="polite" id="save-status"></div>
```

```js
saveStatus.textContent = "";                 // reset so identical text re-announces
requestAnimationFrame(() => { saveStatus.textContent = "Draft saved"; });
```

Assertive is for genuine interruptions (session about to expire, destructive action confirmed). Everything else is polite. The dashboard workflow's live region discipline is the worked example.

### Q77. What do screen reader users need in a multi-step flow?

Three things: a heading structure that maps the steps (each step an `h2` with the step name, so the heading list is the flow map), focus moved to the new step's heading on navigation (or the step announced via the `h1`/title), and state in the URL (Q57) so mid-flow recovery works. Progress indicators carry text ("Step 2 of 4 - Payment"), not just visual bars.

```js
function goToStep(n) {
  render(stepN);
  document.querySelector(`#step-${n}-heading`).focus();
}
```

```html
<h2 id="step-2-heading" tabindex="-1">Step 2 of 4: Payment</h2>
```

The failure mode: an SPA that re-renders content with no focus move and no title change - the user is stranded on a page that silently changed. The form-heavy workflow's audit step walks this whole path.

### Q78. Beyond labels, what do forms need for accessibility?

The metadata that makes inputs usable by everyone: correct `autocomplete` tokens (email, given-name, street-address - also feeds password managers), `inputmode` and `enterkeyhint` for touch keyboards, `required`/`aria-required` where true, errors via `aria-describedby` (Q52), and no `autofocus` on load. Password fields allow paste and show/hide toggles (WCAG 3.3.8).

```html
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email" inputmode="email"
       enterkeyhint="next" required aria-describedby="email-hint">
```

Redundant entry (3.3.7) is the check reviewers forget: shipping same as billing must copy, not re-ask; multi-step forms must carry earlier answers forward.

### Q79. What are the common dark-mode accessibility mistakes?

Five, in order of frequency: text below 4.5:1 because the dark palette kept light-mode ink values; pure `#000` backgrounds with `#fff` text causing halation; status colors that rely on hue (fails with color blindness and in dim rooms); surfaces separated by shadow (invisible in dark) instead of lightness steps and borders; and form fields/scrollbars left in light scheme because `color-scheme` was never set (Q103).

```css
/* wrong: inverted text */
--ink: #ffffff;            /* halation at large sizes */
/* right: off-white ink on near-black bg */
--bg: #101214; --ink: #e8eaed; --ink-soft: #9aa1a9;  /* 9.2:1 and 4.6:1 */
```

Run the pair table (Q22) in both modes and the checklist in section 2 of the main skill - the ramp discipline from Q15 prevents four of the five.

### Q80. How do I support forced-colors mode as a designer?

Assume the palette is taken away: backgrounds become Canvas, text CanvasText, links LinkText - your colors are ignored, borders survive, shadows vanish. The design work: ensure nothing depends on background-color for meaning (use text, borders, and icons), and add `forced-colors` adjustments where the default mapping is wrong.

```css
@media (forced-colors: active) {
  .btn { border: 1px solid ButtonText; }        /* restores the button's boundary */
  .chart-series-2 { forced-color-adjust: none; } /* only where hues carry real meaning */
}
```

`forced-color-adjust: none` is a scalpel: charts and status colors that carry meaning may keep their hues; decorative uses must not. Emulate the mode in DevTools rendering tab and walk the critical path (Q105).

### Q81. How do I handle language and direction correctly?

Set `lang` on `html`, mark changes with `lang` attributes on foreign phrases, and write layout with logical properties so RTL mirrors without a second stylesheet. Dates, numbers, and currency go through `Intl`, never string concatenation.

```css
.card { padding-inline: var(--s4); margin-block-start: var(--s3); }
.breadcrumb { justify-content: flex-start; }   /* logical: mirrors in RTL */
```

```js
new Intl.DateTimeFormat("de-DE", { dateStyle: "long" }).format(date);
// "12. Mar 2026" -> "12. M\u00e4rz 2026" without hand-built formats
```

Test RTL with `dir="rtl"` on the document and a longer language string (German runs 30-40% longer - Q88): truncation rules and icon-adjacent-text spacing must survive both.

### Q82. What does "reflow" mean for people who zoom, and how do I verify?

Zooming to 200% (WCAG 1.4.10) must not produce two-dimensional scrolling or lost content: at 200%, a 1280px window behaves like 640px CSS pixels. Verify at browser zoom 200% and 400%, checking: no horizontal page scroll (the table scroller from Q41 is the only allowed exception), no clipped text, no overlapping controls, sticky elements not eating the viewport.

```css
/* the reflow contract: nothing fixed-width, everything fluid */
.shell { max-inline-size: 90rem; padding-inline: clamp(1rem, 4vw, 2rem); }
```

The mistake is testing only at small viewports - zoom changes available space differently than a narrow phone (browser zoom keeps CSS px but shrinks the window's CSS-pixel budget), and it catches fixed widths that phone testing misses.

---

## 8. Copy and microcopy

### Q83. How do I write button labels that survive localization?

Verb-first, specific, and short: "Save changes", "Send invoice", "Delete board". Avoid idioms ("grab it"), metaphors ("shoot over"), and single verbs that translate ambiguously ("submit" into what?). Keep the label stable across the flow - the button says "Publish", the toast says "Published", the confirmation says "Published".

```text
Weak:      "OK"  "Submit"  "Got it!"  "Let's go"
Strong:    "Save changes"  "Send invoice"  "Book the ferry"
```

Allow for 30-40% expansion: German and Finnish labels run long; buttons need `padding-inline` room and a wrap rule (wrap is acceptable; clipping is not). Never bake text into images or SVG - it cannot reflow or translate.

### Q84. What makes error copy actionable?

Three parts in one or two sentences: what happened (in plain words), why if it is not obvious, and the fix. No blame, no system internals, no dead ends - if recovery requires a step, name the step or link it.

```text
Bad:   "Invalid input."                          (what input? invalid how?)
Bad:   "Error 4022: Payment processor timeout."  (system speak, no fix)
Good:  "That card was declined by your bank.
        Try another card or contact your bank - the order is saved."
```

Consistency rule: errors never blame the user ("you entered") and never joke in failure paths - calm and specific beats clever when someone is stressed ([collestro-design.md](../../collestro-design/SKILL.md) section 8).

### Q85. How do I keep terminology consistent across a product?

Maintain a term sheet - one page listing the chosen word for each concept and the rejected synonyms, enforced in review. The classic drift: "board/project/workspace", "delete/remove", "invoice/bill". Pick one per concept, write the sentence where each appears, and grep the codebase for the synonyms.

```text
Term sheet excerpt:
Board      (not: project, space, sheet)   - a container for cards
Delete     (not: remove)                  - destroys; "Remove" only for taking out of a list
Invoice    (not: bill)                    - what you send; "Bill" only as a verb
```

The UI copy and the docs must agree - a screen that says "workspace" while the docs say "project" doubles support load. The term sheet is a deliverable of workflow 7's governance note for copy-level tokens.

### Q86. When are numbers better than words?

When the claim is checkable and specific: "median response 340ms; p95 1.2s" beats "blazing fast"; "fits 41% of orders in size-as-usual" beats "great fit". Rounded marketing numbers (F9) are a fingerprint tell; specific numbers with context (measured when, on what) are proof.

```text
Tell:     "10,000+ teams trust us"
Strong:   "1,923 sailings checked since March; median error 4 minutes"
```

The rule: a number earns its place by being checkable, contextual, and current. If you cannot source it, delete it - an unsourced number is a liability, not a proof ([anti-default.md](../references/anti-default.md) F9).

### Q87. How do I avoid filler without sounding flat?

Replace adjectives with nouns and verbs. "Seamlessly integrate your tools" becomes "Connect Slack in two clicks". The flatness fear is misplaced: specificity reads as confidence, and concrete details carry personality that hype cannot - the domain's own vocabulary ("manifest", "crossing", "ledger") is the voice.

```text
Filler:    "Powerful, seamless, and easy to use"
Concrete:  "Import last quarter's ledger from a CSV; totals recalculate as you fix rows."
```

Test each sentence: could a competitor paste it? If yes, it is filler. The copy pass in workflow 1's CRITIQUE step runs exactly this test per section.

### Q88. How do I write copy that survives expansion and RTL?

Plan for 30-40% growth: flexible buttons (wrap, not clip), no fixed-width text containers, truncation rules defined (where, with what fallback), and dates/numbers via `Intl` (Q81). Avoid string concatenation that assumes word order ("3 items found" built from parts breaks in German and RTL).

```js
// wrong: assumes order
label = count + " items in " + boardName;
// right: full-string translation units
label = t("itemsInBoard", { count, boardName });  // translator reorders freely
```

Text in images is the hard failure - it cannot expand, translate, or reflow. If a design depends on rendered text in an image, the design is not localization-ready.

### Q89. What is the copy pattern for empty states?

What belongs here, why it is empty, and the action that fills it - three lines, with the action as a real button (Q55). The "why" is where voice lives: it teaches the concept instead of apologizing for the emptiness.

```html
<h2>No reports yet</h2>
<p>Reports run your saved checks on a schedule and email you the diff.</p>
<button>Create your first report</button>
```

Distinguish the two zeros: never-had-any (STATE-01 - teach and act) versus filtered-to-nothing (STATE-08 - echo the query, offer reset). The same template with different second lines handles both.

### Q90. How much microcopy is too much?

When the copy explains what the design should have shown. Hint text per field is a smell if every field needs three lines; tooltips stacking on tooltips mean the information belongs in the interface, not in hover traps. The delete test: remove every hint; if the screen becomes unusable, the design (not the copy budget) is the problem.

```text
Too much:  field + hint + tooltip + info popover + help link, all explaining one input
Right:     a clear label + one hint only where the format is genuinely non-obvious
```

Keep microcopy that answers real questions (format, consequence, source - "from your bank, 12 Mar") and cut the rest. The form workflow's privacy cues are the legitimate heavy copy; decoration explains nothing and gets deleted.

---

## 9. Anti-default and craft

### Q98. How do I find a signature move that is not a gimmick?

A signature move is one memorable element drawn from the subject's materials, carried consistently, with everything else quiet. Gimmicks are the same idea applied where it carries no information or applied five times. Sources that work: the domain's artifacts (a ledger's ruled lines), its data shapes (a tide curve), its vocabulary (a stamped status), its materials (paper grain at 4%).

```text
Not a gimmick:  a departure-board anomaly lane on a ferry-ops dashboard (it IS the data)
Gimmick:        rope-knot dividers on a marine site's every section (decoration wearing costume)
```

Test: remove the move. If the page loses its identity, it was the signature; if nothing changes, it was garnish. One per product - the craft layer's rule is one move and a quiet system around it (section 14 of [collestro-design.md](../../collestro-design/SKILL.md)).

### Q99. What do restraint ratios look like in practice?

Roughly 70% neutral surface, 20% ink and structure, 8% secondary, 2% accent - audited per screen, not per brand book. The practical check: screenshot the screen, convert to grayscale, and look at what fraction carries loudness. Dashboards violate this daily: six KPI cards each with a colored icon badge means the accent budget is spent on nothing.

```text
A pricing page that passes:
  70%: page bg + card surfaces        (quiet)
  20%: text + hairlines + borders     (structure)
   8%: the comparison table's shading (secondary)
   2%: the one primary CTA            (accent marks action)
```

When everything is emphasized, nothing is - the fix is always subtraction first: demote the loudest non-action element before adding emphasis anywhere else.

### Q100. How do I vary rhythm without becoming inconsistent?

Vary density, alignment, and height - not the token system. Consistency lives in tokens (one spacing scale, one radius family, one accent); rhythm lives in composition (this section dense and left-aligned, the next airy and centered, the third a full-bleed data strip). The tell of inconsistency is different components doing the same job differently; the tell of monotony is identical sections.

```text
Monotone:   hero(centered) -> cards(centered) -> quote(centered) -> CTA(centered)
Varied:     hero(centered, tall) -> dense spec table (left) -> one wide proof visual
            -> airy quote (left, indented) -> one-line CTA band (centered)
```

One deliberate grid-break per page is the ceiling: more reads as chaos, zero reads as generated (the varied-rhythm rule, section 14).

### Q101. What does "remove one accessory" mean in practice?

Before finishing, delete the least load-bearing styled element: the third badge, the decorative divider, the icon that repeats the heading, the shadow on an element that borders already separate. Accessories are elements that survive removal without any information loss - the definition makes them findable.

```text
Candidates:  the tinted icon circle behind a card title
             the second shadow layer under a card that has a border
             the gradient wash behind a section with real content
             the avatar ring, the badge count, the tag pill on a one-tag system
```

The removal is a design act, not cleanup: after removing, re-check the hierarchy - usually the real content gets louder for free. If nothing qualifies as an accessory, check for monotony instead (Q100).

### Q102. How do I run the swap test honestly?

For each section: could it be pasted onto another product's site with zero edits? Run it literally - copy the section's markup and imagine the competitor's logo in it. Sections that pass the paste are defaults wearing your palette; the fix comes from the subject's artifacts, vocabulary, and data shapes.

```text
Section: "Why teams choose us" (3 icon cards: Fast, Secure, Scalable)
Swap test: pastes into any SaaS site unchanged -> FAIL
Fix path:  replace with the product's own proof - a real chart, a real spec,
           a real policy - or cut the section
```

Run the test during CRITIQUE on the plan (cheap to fix) and again at AUDIT on the markup (the plan drifted). The fingerprint scan ([anti-default.md](../references/anti-default.md)) is the same test with a checklist.

### Q103. No real content exists - what do I put in?

Realistic synthetic content that would teach a domain stranger something: plausible names with edge-case lengths, prices with cents, dates with timezones, a 38-character company name, one item in a list, one with a very long title. Never lorem ipsum - it hides every layout problem and reads as unfinished.

```text
Ledger sample rows:
  "Harbor fee - Port of Rostock"        12.00 EUR   12 Mar 2026
  "Pilotage, 2nd class, night tariff"  248.50 EUR   14 Mar 2026
  ""                                    (one empty state row designed too)
```

Synthetic content rules: mark it as sample where confusion is possible (Q-seed tags in workflow 4), use the domain's real vocabulary, and include the awkward cases - the empty, the one, the 10,000th ([collestro-design.md](../../collestro-design/SKILL.md) section 8).

### Q104. When is a gradient, glass effect, or shadow justified?

When it encodes something: elevation (shadow = closer to the user), a physical material (paper grain, metal sheen on a real hardware product), or a data surface (a depth map). Unjustified: gradients as "tech feeling" (F2), glassmorphism for legibility-hostile style points, shadows on flat surfaces that borders already separate.

```css
/* justified: elevation means closer - the overlay floats above content */
.overlay { box-shadow: var(--elev-3); }
/* unjustified: a flat list item floating on a shadow */
.list-item { box-shadow: 0 8px 24px rgba(0,0,0,.15); }  /* it sits ON the page */
```

The elevation logic from section 14: dense UI prefers border or surface-step separation; shadows are for things that genuinely float (dialogs, toasts, drawers). If a surface never overlaps anything, it does not need a shadow.

### Q105. How do I audit for the generated look in under five minutes?

Three passes, in order: (1) the fingerprint scan - F1-F10 against the markup and copy, recording matches with locations; (2) the swap test per section (Q102); (3) the rhythm check - screenshot the page, blur your eyes: identical section heights, centered everything, and one accent everywhere are the tells.

```text
Pass 1: F-numbers with locations   ("F3 x2: features, integrations")
Pass 2: swap test per section      ("pricing: PASS (real numbers); team: FAIL")
Pass 3: rhythm                     ("5 sections, all centered, all 64px padding")
```

The whole audit fits in a comment block on the PR. Findings get fixed or waived with reasons - an audit with zero findings usually means it was not actually run.

### Q106. How do I use texture without kitsch?

Texture earns its place by referencing the subject's materials at low intensity: paper grain on a ledger tool (3-6% opacity), chart-grid lines on an analytics product, water-state hatching on a maritime tool. Kitsch is texture from elsewhere or at full strength: leather on a SaaS dashboard, wood grain everywhere, a texture so loud it competes with content.

```css
.ledger-page {
  background-image: repeating-linear-gradient(
    transparent 0 23px, var(--line) 23px 24px);  /* ledger ruling, 3% visible */
}
```

Two rules keep it safe: one texture per product, and it must survive dark mode (re-derive, do not invert). If you cannot name the material it references, delete it (the nameability test from Q3).

### Q107. How do I run a dark-pattern self-check on my own design?

Check the five monetization pressure points: urgency (real countdowns only, from live data), confirm-shaming ("No thanks, I hate saving money"), hidden costs (every fee before the payment step, Q-set in workflow 3), forced continuity (cancel as easy as subscribe), and misdirection (the action the design wants is not visually forced over the action the user needs).

```text
Pass criteria:
  urgency:      countdowns from real deadlines or absent
  costs:        total visible before payment; no silent additions
  cancel:       same number of clicks as subscribe; no retention maze
  defaulting:   pre-selections favor the user's likely intent, not the margin
```

A dark pattern that converts better this quarter converts worse forever - it is trust debt. The commerce workflow's CRITIQUE step runs this as a gate; run it on your own products with the same severity you would apply to a competitor's.

### Q108. How do I make icons fit the system?

One icon set per product, stroke weight matched to the surrounding text weight (a 1.5px-stroke set next to 600-weight text reads either fragile or heavy), color from `--ink` by default with `--accent` reserved for interactive states, and consistent optical sizing (icons are optically, not mathematically, aligned with text).

```css
.icon { width: 1.1em; height: 1.1em; stroke-width: 1.75; color: currentColor; }
button:hover .icon { color: var(--accent); }   /* accent marks interaction, not identity */
```

Sources live in [component-library-repos.md](../sources/component-library-repos.md). The F5 rule applies: no icon for concepts that have no visual referent - "Scalability" gets a number or a chart, not a rocket.

### Q109. My design passes every checklist but still feels bland. What now?

The checklists verify competence, not identity - blandness means the subject's world never entered the design. Run the escalations in order: (1) re-derive the palette from the subject's materials (Q3); (2) re-set the type voice (Q25); (3) pick the signature move (Q98); (4) vary the rhythm (Q100); (5) replace one neutral section with the subject's data as imagery (Q112).

```text
Bland:    white bg, Inter, blue accent, 3 feature cards
Fix chain: ledger-world paper surface -> serif display + mono numerals
           -> the anomaly lane as signature -> one dense spec section
```

If after all five it is still bland, the content itself is generic - no styling fixes placeholder thinking. Escalate to the content owner with the claim/proof table from workflow 9's FRAME step.

### Q110. How do I know when to stop polishing?

When the remaining flaws need a reviewer's context to see, stop. The operational test: list the three weakest things (the self-review pass in the main skill); fix the top one; if the new top three are all sub-30-minute nits that no user would articulate, ship - and record what you did not verify (real devices, screen reader, slow network) instead of polishing invisibles.

```text
Ship when:   top 3 issues are nits, all gates green, swap test fails everywhere
Not yet:     a gate is red, a state is missing, or a claim is unsourced
```

Perfectionism past this point costs the things checklists cannot see: freshness of decisions, and the next screen that needs the same attention. The delivery format (artifact + 4 lines) exists partly to force this stop.

### Q111. Does the restraint discipline change in dark mode?

The ratios survive; the mechanics change. Surfaces carry hierarchy by lightness steps (not shadows), accents need a dark-mode sibling (light accents on dark surfaces, usually the same hue lifted), and "ink" stops meaning black - it means the lightest readable value. The dark ramp (Q15) plus a re-derived accent keeps restraint from becoming murk.

```css
--accent:#0d9488;   /* light: fills, dark text on top */
--accent:#5eead4;   /* dark: same hue lifted, dark text on top */
```

The audit is the same grayscale test (Q99) run on the dark theme separately - a dark mode that is a lighter-theme afterthought fails it visibly, usually by leaving one mid-grey that reads as mud.

### Q112. When there is no photography, what carries the visual weight?

Data, typography, and structure - the three things the product genuinely has. A real chart beats a stock photo; a spec table set well beats an illustration of a spec table; a map of real coverage beats a globe clip-art. Illustration is allowed when it explains (a diagram of the flow), never when it decorates a concept that content should carry.

```text
Weak:   3 stock photos of "teams collaborating" over gradient washes
Strong: the product's actual output as a hero visual - a real board, a real
        ledger, a real chart with real numbers and a caption
```

The real-imagery rule (section 14, item 7) is absolute about placeholders: no stock gradients as imagery. If nothing visual exists yet, typography and one data artifact are the honest hero.

### Q113. How do I add human fingerprints without faking them?

Use what the project genuinely has: real numbers with real provenance (Q86), the domain's actual jargon used correctly, one or two rules stated in the brand's voice ("We show the fee before you click. Always."). Fake fingerprints - fake casualness, fake specificity ("3:47 AM deploys, anyone?"), fake team photos - read as generated because they are.

```text
Real:    "Median crossing-time error: 4 minutes, measured on staging, 2026-11."
Fake:    "We obsess over the tiny details so you don't have to!"   (stock voice)
```

The human test: could the sentence have been written by anyone about any product? If yes, delete it. The fingerprints that survive are the ones only this product could write.

### Q114. When does a brand legitimately need more than one accent?

When hues carry meaning the product must show constantly: a status system (ok/warn/danger), a category system (product lines, content types), or a data-vis ramp (Q19). What never justifies a second accent: decoration, section color-coding that maps to nothing, or "the brand team likes both".

```css
--accent:#7c2d12;                /* action */
--ok:#1b6e3d; --warn:#8a5a00; --danger:#b3261e;   /* meaning, not decoration */
--vis-cat-1..4: ...;             /* data roles, bounded ramp */
```

The boundary test: the second hue must appear with a text or shape channel (never color alone, Q72) and must survive grayscale. Two accents without meaning channels is the "purple-to-blue gradient" fingerprint with extra steps.

### Q115. How do I run a ten-minute critique that finds real issues?

Fixed agenda, evidence first: (2 min) purpose restated and the squint test - what wins?; (3 min) the fingerprint and swap scan on the worst section; (3 min) the states and keyboard path of the primary action; (2 min) rank findings by impact and assign fixes with owners. Opinions without a location and a proposed fix are out of scope.

```text
0-2  purpose + squint: "what wins? what should win?"
2-5  fingerprint scan on the worst section (F-numbers, locations)
5-8  primary action: all states, keyboard path, error copy
8-10 top 3 by impact, each with fix + owner + gate it will be verified against
```

The format works because it borrows workflow 9's discipline (impact ranking, code-or-spec fixes) without the full audit. Anything deeper gets scheduled, not debated in the meeting.

---

## 10. Tooling and troubleshooting

### Q116. How do I compute contrast myself, exactly?

Relative luminance: linearize each sRGB channel, weight them (R .2126, G .7152, B .0722), then the ratio is `(L1 + .05) / (L2 + .05)` with the lighter first. Thresholds: 4.5:1 body text, 3:1 large text (18.66px bold or 24px) and UI boundaries.

```js
const lin = v => { v /= 255; return v <= .04045 ? v/12.92 : ((v+.055)/1.055) ** 2.4; };
const lum = ([r,g,b]) => .2126*lin(r) + .7152*lin(g) + .0722*lin(b);
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + .05) / (lo + .05);
};
// contrast([16,26,32],[242,245,247]) -> 14.2  (body: pass)
```

Compute pairs, not single colors, and run the pair list from the token file in both modes (Q22). Eyeballing fails systematically in the 3:1-4.5:1 band, which is exactly where muted ink lives.

### Q117. My focus trap misbehaves. What is the debug path?

Work in order: (1) does Tab reach the dialog at all - if the opener is inside a container with `inert` or `aria-hidden` mistakes, focus never gets in; (2) does Tab cycle inside - a hand-rolled trap usually forgets Shift+Tab at the first element; (3) does Esc work, and does focus return to the invoker on close; (4) is anything outside still tabbable - wrap the background in `inert` rather than listing exceptions.

```js
dlg.addEventListener("keydown", e => {
  if (e.key !== "Tab") return;
  const els = [...dlg.querySelectorAll("a,button,input,select,textarea,[tabindex]:not([tabindex='-1'])")]
    .filter(el => !el.disabled && el.offsetParent !== null);
  const first = els[0], last = els.at(-1);
  if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
  else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
});
```

The correct fix is usually deleting this code for `<dialog>` (Q70). Test with keyboard only, no mouse - mouse users mask trap bugs.

### Q118. Why does dark mode break native controls and scrollbars?

Because `color-scheme` was never declared: the browser keeps rendering checkboxes, date pickers, select popups, and scrollbars for light scheme on your dark page. Set it on `:root` (and the `<meta>` twin), scoped per mode, and let the form controls follow.

```css
:root { color-scheme: light dark; }
@media (prefers-color-scheme: dark) { :root { color-scheme: dark; } }
```

```html
<meta name="color-scheme" content="light dark">
```

Remaining stragglers get explicit treatment: `accent-color` for checkboxes/radii/progress, `::-webkit-scrollbar` only if you must (and then both schemes), and `autofill` shadows which need `-webkit-box-shadow` overrides. The full token-side fix is Q24 and Q103's sibling in workflow 7.

### Q119. Fonts cause layout shift. What actually fixes it?

A metric-compatible fallback: the fallback face must occupy the same space as the real face before it loads. `font-display: swap` alone still shifts - it just shifts later. Generate `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` from the real font's metrics, and preload the primary file.

```css
@font-face {
  font-family: "Body Fallback"; src: local("Arial");
  size-adjust: 104%; ascent-override: 92%;
  descent-override: 24%; line-gap-override: 0%;
}
@font-face { font-family: "Body"; src: url("body.woff2") format("woff2");
  font-display: swap; }
```

Verify with Lighthouse CLS before and after; if shift persists, check that the fallback is actually used (wrong family name silently falls back to a third face) and that only two files ship. The design-side rules: Q30.

### Q120. What does `forced-colors: active` do, and how do I test it?

The OS high-contrast scheme replaces your palette: backgrounds, text, and links get system colors (Canvas, CanvasText, LinkText), shadows vanish, and only your borders and `forced-color-adjust` choices survive. Test it in DevTools (Rendering > Emulate forced-colors) plus Windows High Contrast mode on a real machine - emulation misses scrollbar and focus quirks.

```css
@media (forced-colors: active) {
  .card { border: 1px solid CanvasText; }        /* restore the boundary */
  .status-dot { forced-color-adjust: none; }     /* keep meaning-bearing hue only */
}
```

The audit: walk the critical path in forced colors; anything that communicated through background color alone is now invisible - fix by adding borders, text, or icons (Q72, Q80).

### Q121. How do I test a design without vision?

A fixed script, twenty minutes: (1) unplug the mouse - complete the primary task by keyboard; (2) screen reader pass (VoiceOver on macOS: Cmd+F5; NVDA on Windows) - navigate by headings, then by landmarks, then linearly through the task; (3) listen for nameless controls ("button", "link"), silent state changes, and misordered reading; (4) zoom to 200% and repeat the task.

```text
Listen for:  "button" x4 in a row      -> icon buttons with no labels (Q71)
             silence after a save      -> no live region (Q76)
             headings out of order     -> structural levels (Q32)
             table read as a paragraph -> missing th/scope (Q75)
```

Record findings as the screen reader heard them - that transcript is the bug report. This method is the audit step in workflows 5 and 6; it finds the majority of issues automation misses.

### Q122. Hover styles work on desktop but nothing happens on touch. Why?

Touch devices have no hover: the styles exist but the state never fires, and a tap triggers both hover and click in one event stream, producing ghost states. Gate hover behind `(hover: hover)` and pair every hover-only reveal with focus and a touch path.

```css
@media (hover: hover) {
  .card:hover .card-actions { opacity: 1; }
}
.card:focus-within .card-actions,
.card .card-actions { opacity: 1; }   /* visible by default on touch */
```

The design rule underneath: nothing essential is hover-only (section 7 of the main skill). If a hover reveals actions, those actions need a visible home on touch - a menu, a long-press with visible alternative, or simply always-visible affordances.

### Q123. My CSS rules fight each other. How do I debug the cascade?

Read the cascade in order: origin and importance, then layer, then specificity, then source order. In DevTools, the Styles panel shows struck-through properties with the winning selector - follow the strikethrough. The systemic fixes: `@layer` to order concerns (tokens < base < components < utilities), and single-class selectors in components so specificity stays flat.

```css
@layer tokens, base, components, utilities;
@layer components {
  .btn { padding: var(--s2) var(--s4); }       /* wins inside the layer order */
}
@layer utilities { .px-4 { padding-inline: var(--s4); } }
```

The smell list: `!important` chains (someone lost a specificity war), selectors like `.card .card-body .card-body-title span`, and inherited margins canceling padding. Fix the architecture, not the selector - workflow 7's lint pass catches the pattern.

### Q124. Contrast passes on my screen but fails in a checker. Why?

Alpha compositing: your text or component sits over a gradient, an image, or a translucent surface, so its effective background is a blend the checker did not see - or your color has an alpha channel the checker resolved differently. Compute the effective composited color first, then the ratio.

```css
.badge { background: rgb(13 148 136 / .15); }  /* 15% teal over white */
```

```js
const over = (fg, bg) => fg.map((c, i) => Math.round(c * fg[3] + bg[i] * (1 - fg[3])));
// teal 15% over white -> [232, 247, 246]; compute ink against THAT
```

The rule: checkers evaluate solid colors; reality composites. Any color with alpha (tinted surfaces, overlay scrims) gets its effective value computed against the worst-case background beneath it, and that pair goes in the contrast table.

### Q125. My skeleton screens cause layout shift instead of preventing it.

The skeleton's geometry does not match the content's: different heights, missing avatar circles, text lines where a chart lands. Skeletons only prevent CLS when they occupy the final layout's exact boxes - same container size, same element positions - and the content fills them without resize.

```css
.skeleton-card { min-height: 96px; }        /* the card's real rendered height */
.skeleton-avatar { width: 40px; height: 40px; border-radius: 50%; }
.skeleton-line { height: 1em; margin-block: .25em; }   /* matches real line rhythm */
```

Fix by deriving the skeleton from the real component's dimensions (measure once, hardcode the box), and prefer `min-height` on the container over fixed heights so off-by-a-line content still fits. If content height is genuinely variable (feeds), shift is unavoidable at insert time - place new items below the fold or animate insertion (Q66).

### Q126. Which accessibility checks can CI run, and which cannot be automated?

Automatable: contrast from token pairs (Q22), heading order and landmark presence, missing alt and labels, duplicate IDs, target sizes from rendered boxes, axe-core's rule set on rendered pages. Not automatable: whether alt text is meaningful, whether focus order makes sense, whether the announcement wording helps, whether the flow is completable by keyboard with understanding - these need the human pass (Q121).

```yaml
# CI: the automatable half
- run: npm run a11y:axe -- --url http://localhost:3000/critical-paths
- run: node scripts/contrast-pairs.js   # token pair table, both modes
- run: node scripts/heading-order.js
```

The split to remember: automation catches the mechanical floor; the walkthrough catches comprehension. Shipping with only the automated half is how teams get "axe clean but unusable" screens.

### Q127. How do I test at 320px and other unusual viewports efficiently?

A fixed viewport tour, five stops: 320px (the WCAG reflow floor), 375px (the phone median), 768px (the tablet trap where layouts pretend to be desktop), 1440px, and 200% zoom at 1280px (the effective 640px). At each stop: no horizontal scroll, primary action reachable, no clipped text, sticky elements not eating content.

```text
320px:  tables scroll or stack; nav collapses; nothing overflows
375px:  thumb-reach on the primary action; sticky bars respect safe areas
768px:  the two-column lie - check it is a real decision, not an accident
1440px: measure caps hold (Q39)
200%:   reflow contract (Q82)
```

Automate the boring part: a Playwright script that loads critical paths at all five widths and fails on `document.documentElement.scrollWidth > clientWidth`.

### Q128. Ads and late-loading embeds shift my layout. Fix?

Reserve the box before the content exists: fixed dimensions or `aspect-ratio` on the embed slot, a `min-height` contract for variable content, and no slot that grows after paint. For third-party scripts that inject iframes, wrap them in a container whose size you own.

```css
.ad-slot { width: 300px; aspect-ratio: 2.5 / 1; }   /* box is yours, not the ad's */
.embed { min-height: 220px; }                        /* grows, never jumps */
```

Set `content-visibility` and explicit dimensions on the iframe itself once created, and never insert embeds above content the user is reading. The rule: you own the box; the vendor fills it.

### Q129. `100dvh` breaks on mobile Safari. What do I use?

`dvh` is correct but has quirks (it resizes as browser chrome collapses, which can jitter full-height layouts). For most screens: `min-height: 100dvh` (not `height`) with `min-height: 100vh` fallback, and for sticky bottoms always the safe-area insets. Only fixed `height: 100dvh` on app-shell layouts where internal scrolling owns the overflow.

```css
.hero { min-height: 100vh; }                    /* fallback */
@supports (height: 100dvh) {
  .hero { min-height: 100dvh; }
}
.action-bar { padding-block-end: env(safe-area-inset-bottom); }
```

The bug report to expect: content hidden under the URL bar on iOS Safari - that is `100vh` in Safari's collapsed-chrome state, and the `min-height + dvh` pair plus safe areas is the fix.

### Q130. The scrollbar appearing and disappearing shifts my layout. Fix?

Classic overflow-jump on pages that toggle between scrollable and non-scrollable states (modals, tabs). Reserve the gutter: `scrollbar-gutter: stable` on the scrolling root, so the space exists whether or not the scrollbar is needed.

```css
html { scrollbar-gutter: stable; }
body.modal-open { overflow: hidden; }   /* with gutter stable, no jump */
```

Overlay scrollbars (macOS default) do not need this; classic scrollbars (Windows, many Linux setups) do. If you also style scrollbars, style them in both schemes (Q118) or dark mode hands you a white bar.

### Q131. I have no render tool. How do I review a design responsibly?

Static checks that catch most issues: read the DOM (landmarks, heading order, states in markup), run the cascade check on the worst component (Q123), compute contrast from tokens (Q116), and walk the keyboard path mentally against the markup order. Then state what was NOT verified - the self-review pass requires it: real devices, screen reader, slow network, server behavior.

```text
Delivery note adds: "Not verified: screen reader pass, iOS Safari,
throttled network. Highest-risk assumption: sticky bar height on 320px."
```

Naming the unverified is not a disclaimer ritual - it tells the reviewer where to spend their five minutes, and it is the difference between an honest handoff and a false one.

### Q132. How do I reproduce and hand off a state bug so it gets fixed?

Reproduce with the minimal path and capture the state, not the symptom: the URL, the steps, the viewport, the network condition, and what the state machine was doing. A state bug ("spinner stuck after retry") is a transition bug - name the transition that failed.

```text
Repro: /ledger?range=2026-03
1. Filter status=open  2. Kill network (DevTools offline)
3. Click Refresh -> spinner persists; retry button never appears
Expected: error state with retry (machine: loading --REJECT--> error)
Actual:   stuck in loading - REJECT not wired to this fetch
```

That format maps one-to-one onto the state machine from Q49 - which is the second reason to model async as states: the bug report writes itself.

### Q133. What is the five-minute performance pass before delivery?

Three numbers and three scans. Numbers: LCP element identified and fast (real text or sized image, nothing blocking), CLS from the load sequence (fonts Q119, media Q42, embeds Q128), and interaction latency on the primary action (Q59 bands). Scans: no blocking scripts in `head`, images sized and modern-format, and no library doing one `$.fadeIn`'s job.

```text
Pass:  LCP < 2.5s on mid phone; CLS < 0.1; tap responds < 100ms
Scan:  head is clean; images have dimensions; JS budget spent on features
```

Performance is a design feature (craft layer, item 11): a fast plain page beats a slow beautiful one in every task metric, and the audits here treat jank as a design defect, not an ops problem.

### Q134. My flex/grid `gap` collapses in older Safari. What is the robust pattern?

Modern Safari supports `gap` in flex (14.1+) and grid everywhere current; for genuinely old targets, margins are the fallback with a `@supports` guard - and the guard must remove the margins when gap works, or spacing doubles.

```css
.stack > * + * { margin-block-start: var(--s3); }        /* works everywhere */
@supports (gap: 1rem) {
  .stack { display: flex; flex-direction: column; gap: var(--s3); }
  .stack > * + * { margin-block-start: 0; }
}
```

Before shipping the fallback, check whether you actually support a browser without gap - the support matrix lives in the project constraints; fighting phantom browsers adds code nobody needs.

### Q135. How do I profile what makes a screen slow on a mid-tier device?

Test on the device class, not your laptop: DevTools performance panel with 4x CPU throttle and a mid-tier profile, watching for long tasks during the primary interaction. The usual suspects in design work: layout thrash from animated dimensions (Q62), huge re-renders from live updates (dashboard refresh paths), unvirtualized long lists (Q66), and effect-stacking on scroll.

```text
Profile reads, in order:
1. Longest task during interaction  -> who owned it?
2. Layout shift source              -> fonts, media, embeds?
3. Forced reflow count              -> style writes interleaved with reads?
```

Fix order: cut the work (virtualize, debounce, target updates), then contain it (`content-visibility`, layers), then micro-optimize. Profiling before cutting is the rule - intuitions about jank are wrong about half the time.

---

## 11. Index by problem

Find the symptom, get the question numbers. Each row lists the primary question first.

| Symptom | Questions |
|---|---|
| Brief is vague or missing | Q1, Q5, Q7, Q9 |
| Too many goals, no priority | Q2, Q114 |
| Design feels generic or AI-made | Q98, Q102, Q105, Q109, Q113 |
| Everything is emphasized | Q99, Q101, Q111 |
| Page is monotonous | Q100, Q46 |
| No real content to design with | Q103, Q112, Q89 |
| Palette drifts to defaults | Q3, Q13, Q98, Q106 |
| Brand color fails contrast | Q18, Q116, Q124 |
| Dark mode looks broken | Q15, Q79, Q118, Q130 |
| Theme toggle needed | Q16, Q21 |
| Token sprawl or naming fights | Q12, Q20, Q23 |
| Hover/active states ad hoc | Q14, Q17 |
| Charts need colors | Q19, Q72 |
| Migration to tokens stalled | Q21, Q123 |
| Type pairing or scale doubts | Q25, Q26, Q29 |
| Numbers do not align | Q28 |
| Fonts shift layout (CLS) | Q30, Q119, Q125, Q128 |
| Headings skip levels | Q32, Q75 |
| Long words, RTL, CJK breakage | Q33, Q81, Q88 |
| Caps labels everywhere | Q35, Q102 |
| Breakpoint confusion | Q36, Q37, Q44, Q127 |
| Grid leaves orphans | Q38, Q44 |
| Sticky header problems | Q40, Q41 |
| Zoom/200% failures | Q41, Q82, Q127 |
| Tabs vs accordion vs page | Q43 |
| Spacing and grouping doubts | Q45, Q48 |
| Mobile reach and targets | Q47, Q74, Q122, Q129 |
| Missing component states | Q48, Q55, Q56 |
| Async spaghetti (booleans) | Q49, Q132 |
| Optimistic UI doubts | Q50, Q53 |
| Validation fights users | Q51, Q78, Q90 |
| Error copy or wiring wrong | Q52, Q84, Q78 |
| Destructive action handling | Q53, Q107 |
| Double submits | Q54, Q59 |
| Empty states are dead ends | Q55, Q89 |
| Stale data shown as fresh | Q56, Q49 |
| State lost on refresh/back | Q57, Q58, Q21 |
| Feedback timing unclear | Q59, Q133 |
| Concurrent edits | Q60, Q49 |
| Motion is decorative noise | Q61, Q64, Q65 |
| Animation jank | Q62, Q66, Q135 |
| Reduced-motion handling | Q63, Q64 |
| Carousel guilt | Q67 |
| ARIA confusion | Q69, Q71, Q76 |
| Modal/focus trap issues | Q70, Q117 |
| Color-only meaning | Q72, Q79, Q107 |
| Focus ring fails somewhere | Q73, Q105, Q118 |
| Target size questions | Q74, Q47 |
| Table accessibility | Q75, Q41 |
| Screen reader noise or silence | Q76, Q121 |
| Multi-step flow inaccessible | Q77, Q58 |
| Form metadata gaps | Q78, Q51 |
| Forced-colors breaks UI | Q80, Q120 |
| Language/direction bugs | Q81, Q88 |
| Button label drift | Q83, Q85 |
| Error copy not actionable | Q84, Q52 |
| Terminology inconsistency | Q85, Q23 |
| Marketing filler | Q86, Q87, Q98 |
| Localization breaks layout | Q88, Q83 |
| Texture or gradients? | Q104, Q106 |
| Icons look off | Q108, Q71 |
| "Bland but correct" | Q109, Q112, Q100 |
| Shadow/gradient/glass guilt | Q104, Q99 |
| Signature move doubts | Q98, Q101, Q110 |
| Second accent temptation | Q114, Q99 |
| Critique meetings drift | Q115, Q105 |
| Contrast math disputes | Q116, Q124, Q22 |
| Focus trap debugging | Q117, Q70, Q121 |
| Native controls unthemed | Q118, Q24 |
| Skeletons shift layout | Q125, Q42 |
| A11y CI questions | Q126, Q22 |
| Viewport tour gaps | Q127, Q82, Q41 |
| Scrollbar jumps | Q130, Q118 |
| No render tool available | Q131, Q121 |
| State bug handoffs | Q132, Q49 |
| Slow on mid-tier devices | Q135, Q133 |
| Safari gaps (gap, dvh) | Q134, Q129 |

### Reading paths by task

- **Starting a landing page:** Q1, Q3, Q9, then Q26-Q28, Q36-Q42, Q48-Q53, Q61-Q64, Q71-Q75, and workflow 1.
- **Theming an existing product:** Q11-Q24 in order, Q116, then workflow 7.
- **Fixing a form nobody loves:** Q51, Q52, Q78, Q84, Q90, Q58, then workflow 5.
- **Shipping a dashboard this week:** Q28, Q49, Q56, Q59, Q76, then workflow 2.
- **Making an email survive Outlook:** Q116, Q118, then workflow 8 top to bottom.
- **Getting dark mode right:** Q15, Q16, Q24, Q79, Q103, Q118, Q130, then workflow 7 step 2.
- **Prepping for a design review:** Q105, Q115, plus the fingerprint scan in [anti-default.md](../references/anti-default.md).
- **Mobile screen from scratch:** Q47, Q74, Q122, Q129, then workflow 6.

### Question-to-file map

| FAQ section | Pairs with |
|---|---|
| 1 Framing | [collestro-design.md](../../collestro-design/SKILL.md) section 1; workflow 9 FRAME |
| 2 Tokens | [tokens.md](../references/tokens.md); workflow 7 |
| 3 Typography | [collestro-design.md](../../collestro-design/SKILL.md) section 3; workflow 9 step 2 |
| 4 Layout | [gestalt.md](../laws/gestalt.md); workflows 1-3 |
| 5 States | [ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) onward; workflows 3-5 |
| 6 Motion | [collestro-design.md](../../collestro-design/SKILL.md) section 6; [motion-and-diagramming-repos.md](../sources/motion-and-diagramming-repos.md) |
| 7 Accessibility | [accessibility.md](../laws/accessibility.md); [design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) chapter 2 |
| 8 Copy | [collestro-design.md](../../collestro-design/SKILL.md) section 8; [anti-default.md](../references/anti-default.md) F9-F10 |
| 9 Craft | [anti-default.md](../references/anti-default.md); [collestro-design.md](../../collestro-design/SKILL.md) section 14 |
| 10 Tooling | workflow audit steps; [collestro-build](../../collestro-build/SKILL.md) for build-side verification |

### Keeping this file honest

Answers state the rule, the smallest correct implementation, and the failure they prevent. When a browser or platform fact changes (support matrices, new WCAG versions), the affected answers are the ones with version-sensitive code: Q16, Q17, Q26, Q119, Q129, Q134. Verify those against current baselines before citing them as authority; the principles around them age slower than the code.
### 11.5 The ten-rule card

The whole skill compressed to ten rules, for the wall (or the PR template). Each rule's depth lives in the sections cited.

```text
1.  Frame first: subject, audience, one job - in writing - before any pixel.
    (collestro-design section 1; FAQ Q1, Q9)
2.  Tokens before markup; every color from a token; contrast computed, not
    eyeballed. (section 2; FAQ Q11-Q24, Q116)
3.  Design all states: the nine, plus partial/stale/offline for data views.
    (section 5; FAQ Q48-Q60)
4.  Never color alone: pair every status with text, icon, or shape.
    (FAQ Q72, Q19)
5.  Keyboard complete, focus visible, one h1, headings never skip.
    (section 7; FAQ Q70-Q78, Q32)
6.  Motion answers actions or directs attention; transform/opacity only;
    reduced-motion collapses with meaning kept. (section 6; FAQ Q61-Q68)
7.  Copy is specific, active, blame-free; buttons say what happens.
    (section 8; FAQ Q83-Q90)
8.  Run the fingerprint scan and the swap test; if a section ports to another
    product unchanged, rework it from the subject's world. (section 9; FAQ Q102)
9.  Craft: one signature move, restraint ratios, varied rhythm, one accessory
    removed. (section 14; FAQ Q98-Q114)
10. Audit before delivery; state what was NOT verified; hand off to the
    Security Gate. (section 10-13; FAQ Q131)
```

### 11.6 Crib sheet: the state list per component family

The nine-plus states from Q48, made concrete per family so an audit can check boxes:

```text
Buttons/links:   default, hover, focus-visible, active, disabled, loading
Inputs:          default, focus, filled, error (+message), disabled, readonly
Selects/combos:  above + open, filtered, no-results, multi-select summary
Tables/lists:    loading (skeleton), empty (STATE-01), no-results (STATE-08),
                 error, partial (some rows failed), stale, offline, end-of-list
Cards/tiles:     default, hover (non-essential only), focus-within, loading,
                 selected, disabled
Dialogs/popups:  opening (from invoker), open (trap, Esc), closing (focus back)
Forms:           untouched, validating, invalid, valid, submitting (busy),
                 submitted (success), failed submit (values preserved)
Async pages:     idle, loading, success, error (retry), refresh, background
Toasts/status:   enter, steady (+action), exit; polite announcements only
Uploads:         queued, uploading (progress), done, failed (retry, per-file)
```

Coverage rule reminder from [design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) chapter 1: a state that cannot occur is documented as impossible - not silently missing.

### 11.7 Crib sheet: copy patterns

The four patterns that cover most microcopy, each with its skeleton and one filled example:

```text
Error:    [what happened]. [why, if non-obvious]. [the fix or the path].
          "That card was declined by your bank. Try another card -
          the order is saved."                       (FAQ Q84)

Empty:    [what belongs here]. [why it is empty]. [the action].
          "No reports yet. Reports run your saved checks on a schedule
          and email you the diff. Create your first report."  (Q55, Q89)

Confirm:  [restated consequence with numbers]. [the reversible part].
          "This schedules 12 monthly transfers of 200.00 EUR starting
          1 May. You can cancel any transfer up to 24h before it runs."
                                                     (workflow 5, Q53)

Status:   [state] + [when] + [source, if prefilled].
          "Draft saved 12:04" / "From your bank feed, 12 Mar."  (Q56, Q78)
```

House rules across all four: sentence case, no exclamation marks in failure paths, numbers with units and timezones, and the same action keeps the same name from button to toast to confirmation (Q83, Q85).

### 11.8 Crib sheet: contrast pairs, computed

Eight real pairs with computed ratios (method: Q116; thresholds 4.5:1 body, 3:1 large/boundaries). Use these to calibrate your eye - and to see where intuition fails.

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `#171a1f` ink | `#ffffff` surface | 17.4:1 | pass, body |
| `#57534e` ink-soft | `#fffefb` surface | 7.6:1 | pass, body |
| `#ffffff` accent-ink | `#0d9488` accent | 3.75:1 | pass large only - body fails |
| `#ffffff` accent-ink | `#0f766e` accent-700 | 5.5:1 | pass, body |
| `#d4d8dd` line | `#ffffff` surface | 1.43:1 | decorative only - never meaningful |
| `#e8eaed` ink | `#101214` dark bg | 15.6:1 | pass, body |
| `#9aa1a9` ink-soft | `#181b1f` dark surface | 6.6:1 | pass, body |
| `#b3261e` danger | `#ffffff` surface | 6.5:1 | pass, body |

The two lessons hiding in the table: the white-on-teal pair at 3.75:1 is the classic "looks fine, fails review" case - the fix is the darker accent sibling (Q18), not a shrug; and the hairline at 1.43:1 is exactly why rules that carry meaning (Q72) need a second channel, because `--line` alone will never pass 3:1.

Compute your own pairs into this table shape, both modes, and keep it next to the token file (Q22) - it is the artifact that ends contrast debates.
### 11.9 Five paste-ready verification scripts

Small, dependency-free checks referenced by the answers above. Each prints pass/fail lines and exits non-zero on failure, so they drop into CI or a pre-delivery alias.

**1. Token contrast pairs (Q22, Q116)** - parses CSS variables from a token file and checks the declared pairs in both modes:

```js
// contrast-pairs.js -- node contrast-pairs.js tokens.css
const css = require("fs").readFileSync(process.argv[2], "utf8");
const hex = v => [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16));
const lin = v => { v /= 255; return v <= .04045 ? v/12.92 : ((v+.055)/1.055) ** 2.4; };
const lum = c => .2126*lin(c[0]) + .7152*lin(c[1]) + .0722*lin(c[2]);
const ratio = (a, b) => { const [hi, lo] = [lum(hex(a)), lum(hex(b))].sort((x,y)=>y-x);
  return (hi + .05) / (lo + .05); };
// pairs to assert: [fgVar, bgVar, mode, min]
const PAIRS = [
  ["--ink", "--surface", "light", 4.5], ["--ink", "--surface", "dark", 4.5],
  ["--accent-ink", "--accent", "light", 4.5], ["--ink-soft", "--bg", "dark", 4.5],
  ["--line", "--surface", "light", 1.0],  // line is decorative; floor is sanity
];
let fail = 0;
for (const [fg, bg, mode, min] of PAIRS) {
  const vars = css.slice(css.indexOf(mode === "dark" ? "prefers-color-scheme:dark" : ":root"));
  const val = n => (vars.match(new RegExp(n + ":\\s*(#[0-9a-f]{6})")) || [])[1];
  const r = ratio(val(fg), val(bg));
  const ok = r >= min; if (!ok) fail++;
  console.log(`${ok ? "pass" : "FAIL"}  ${fg} on ${bg} (${mode})  ${r.toFixed(2)}:1  min ${min}`);
}
process.exit(fail ? 1 : 0);
```

**2. Heading order (Q32)** - flags skipped levels and multiple h1s:

```js
const levels = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")]
  .map(h => +h.tagName[1]);
let bad = 0, prev = 0;
levels.forEach((l, i) => {
  if (l - prev > 1) { console.error(`skip: h${prev} -> h${l} at #${i}`); bad++; }
  prev = l;
});
if (levels.filter(l => l === 1).length > 1) { console.error("multiple h1"); bad++; }
process.exit(bad ? 1 : 0);
```

**3. Horizontal scroll at the five stops (Q127)** - the reflow contract:

```js
// run with Playwright/Puppeteer per viewport
for (const w of [320, 375, 768, 1440]) {
  await page.setViewportSize({ width: w, height: 900 });
  await page.goto(url, { waitUntil: "networkidle" });
  const over = await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(over <= 0 ? `pass ${w}px` : `FAIL ${w}px overflow +${over}px`);
}
```

**4. Unlabeled controls (Q71, Q126)** - catches the "button" x4 wall:

```js
const bad = [...document.querySelectorAll("button, [role=button], a")]
  .filter(el => !el.textContent.trim()
             && !el.getAttribute("aria-label")
             && !el.getAttribute("aria-labelledby")
             && el.getAttribute("aria-hidden") !== "true");
bad.forEach(el => console.error("no name:", el.outerHTML.slice(0, 80)));
process.exit(bad.length ? 1 : 0);
```

**5. Target sizes (Q74)** - rendered boxes at 375px:

```js
const tiny = [...document.querySelectorAll("button, a, [role=button], input")]
  .filter(el => { const r = el.getBoundingClientRect();
                  return r.width < 24 || r.height < 24; });
tiny.forEach(el => console.error(`small target ${(el.className || el.tagName)}: `
  + JSON.stringify(el.getBoundingClientRect())));
process.exit(tiny.length ? 1 : 0);
```

Scripts 2-5 assume a rendered page (CI with a headless browser, or pasted into the console during review). Script 1 is the one to wire first: it runs without a browser and catches the contrast regressions every theme change invites.

### 11.10 Handoff templates

Three short templates the workflows reference. Fill them, do not decorate them.

**Assumption log** (part of the delivery when preconditions were incomplete):

```text
Assumptions made (dated):
- Audience assumed desk-first; mobile untested (workflow: 5, FRAME step 2).
- Thresholds derived from p95 of March data, pending owner sign-off (WF2).
- Brand palette treated as fixed; darker accent sibling derived (Q18).
```

**Delivery note** (the four lines, per section 13 of the main skill):

```text
1. Bold decision: the anomaly lane replaces KPI cards (workflow 2, craft).
2. Palette/type: ledger ink on warm paper; serif display, mono numerals.
3. Assumptions: thresholds derived, not agreed; dark-mode unverified on wall.
4. Tweak next: row density at 1440; confirm alerting thresholds with on-call.
```

**State-bug repro** (from Q132 - the format that gets state bugs fixed):

```text
URL: /ledger?range=2026-03&status=open
Steps: filter open -> go offline -> click Refresh
Expected: error state with retry (loading --REJECT--> error)
Actual:   spinner persists; machine stuck in loading
Viewport/network: 1440px, DevTools offline, no cache
```

The templates earn their keep as contracts: the assumption log tells reviewers where to probe, the delivery note keeps the handoff to four lines, and the repro format makes state bugs reproducible by someone who was not in the room.

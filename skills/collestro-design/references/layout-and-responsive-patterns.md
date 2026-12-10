# Layout and Responsive Patterns -- Depth Reference

Part of `collestro-design`. The deep reference for layout craft: how content shapes map to patterns, how fluid systems are designed instead of improvised, how grids carry real structure, where breakpoints actually come from, and how the constraint surfaces - density, sticky layers, RTL mirroring, print, email, zoom - change the rules. It closes with the anti-pattern gallery and the verification checklist used at handoff.

This file complements, and does not restate, its neighbors:

- [collestro-design.md](../../collestro-design/SKILL.md) section 4 sets the layout law in ten lines: mobile-first, breakpoints by content failure, grid with `minmax()` and `auto-fit`, container queries for components, `clamp()` for fluid space, proximity before borders, alignment as a decision, reserved space for media, `100dvh` and safe areas. Read that first; everything here builds on it.
- [tokens.md](tokens.md) gives six finished token worlds (color, radius, elevation, fonts). This file adds what those worlds do not carry - the fluid type scale, the space ramp, the density tiers, and the z-index ladder - and borrows their `--ink` / `--line` / `--surface` vocabulary so examples read as one system.
- [motion-and-interaction-craft.md](motion-and-interaction-craft.md) sections 6.3-6.5 own the scroll and focus camera: smooth-scroll discipline, the obscured-focus sweep, scroll restoration. Section 6 here handles the structural half those behaviors imply: sticky layers, safe areas, height contracts, and the z-index policy.
- [../rules/design-rule-catalog.md](../rules/design-rule-catalog.md) Part D (R-DSN-21..26) is the enforceable layer for everything here: this file is the how and the why, the catalog is the audit. Part G (R-DSN-39..46) governs section 9; R-DSN-50 governs section 7; R-DSN-24 governs alignment throughout.
- [../faq/design-faq.md](../faq/design-faq.md) answers the recurring questions with minimal snippets; this file is where those answers raise their next question.

Read section 1 when choosing a layout, section 2 before building anything fluid, section 3 when composing a specific page, section 4 when something breaks at one width, section 5 when building data tools, section 6 when anything sticks or floats, section 7 before shipping any side-specific CSS, section 8 for print and email targets, section 9 before calling a layout accessible, section 10 during critique, and section 11 before handoff.

## Table of contents

- [1. Layout mental models](#1-layout-mental-models)
- [2. Fluid systems](#2-fluid-systems)
- [3. Grid recipes](#3-grid-recipes)
- [4. Breakpoint logic](#4-breakpoint-logic)
- [5. Density systems](#5-density-systems)
- [6. Sticky, overlay, and fixed patterns](#6-sticky-overlay-and-fixed-patterns)
- [7. RTL and internationalization layout](#7-rtl-and-internationalization-layout)
- [8. Print and email layout constraints](#8-print-and-email-layout-constraints)
- [9. Accessibility of layout](#9-accessibility-of-layout)
- [10. Anti-pattern gallery](#10-anti-pattern-gallery)
- [11. Verification checklist for layout work](#11-verification-checklist-for-layout-work)
- [12. Cross-references](#12-cross-references)

## 1. Layout mental models

A pattern table is a map, not an autopilot. The entry point's table compresses each content shape to one line; this section restores the reasoning underneath it so the mapping survives content the table never anticipated. Everything later in this file assumes the three questions in 1.1 were answered before the first grid track was written.

### 1.1 The three questions that precede pattern choice

1. **What is the unit?** The smallest self-contained thing the user scans or acts on: a paragraph, a product, a reading, a record row, a step. Every layout is a way of arranging units, and picking the wrong unit produces pages that look right and behave wrong - a card grid of paragraphs is a blog nobody can skim, a table of products is a grid that cannot hold a long name.
2. **What varies?** Which dimension of the unit changes from item to item: text length, item count, record state, arrival time. The variable dimension needs room and alignment discipline; the stable dimension carries the pattern's rhythm.
3. **What is fixed?** What never changes: the action column in a table, the image ratio in a gallery, the header in an app shell. Fixed structure is the only thing that may be hard-coded; everything else gets tracks, `minmax()`, and wrap.

A unit whose answer to "what varies" is "everything" is not one pattern - it is two stacked patterns with a boundary, and locating that boundary honestly is the most important layout decision on the page.

### 1.2 Content-shape-to-pattern mapping, expanded

Entry point section 4 maps eight shapes to patterns in one line each. The expanded table below adds the columns that actually decide the build: the CSS primitive that carries the shape, the property that must survive 320px, and the adaptation mechanism. Shapes 1-8 deepen the entry-point rows rather than replacing them; shapes 9-12 are the shapes the entry point omits and generated layouts get wrong most often.

| # | Content shape | Primary pattern | Carrying primitive | Must survive 320px | Adaptation mechanism |
|---|---|---|---|---|---|
| 1 | Linear story or pitch | Single-column rhythm | Measure-capped prose column | Reading measure, never beyond 75ch | Fluid macro-space, no width queries |
| 2 | Comparison | Table or aligned columns | Shared column tracks | Comparison axis intact, labels readable | Sticky first column, scroll region |
| 3 | Browseable collection | Card grid with filter and sort | `auto-fit` + `minmax(min(100%, Nrem), 1fr)` | One self-contained card per row | Container query on the grid parent |
| 4 | Dense operational data | Table, resizable, saved views | Real `<table>` element | No data loss; scroll region, not truncation | Density tiers (section 5) |
| 5 | Time series / KPIs | Chart-first panel | Fixed-aspect chart frame | The one status number visible unscrolled | Panel reflow order, not resize |
| 6 | Multi-step task | Wizard or one-page sections | Sectioned form with step state | Current step and its primary action reachable | Steps collapse to disclosure at narrow |
| 7 | Settings / forms | Grouped sections, inline save | Fieldset rhythm, label-input pairing | Label above input, target >= 44px | Two-column label form only >= 48em |
| 8 | Mixed media with captions | Figure flow | `aspect-ratio`-reserved frames | Caption stays attached to its figure | Column count per container |
| 9 | Long-form documentation | Content plus persistent TOC | `minmax(0, 1fr)` body + fixed rail | Body text full-width, TOC collapses to top | Rail behavior from container query |
| 10 | At-a-glance overview | Ranked tile grid, one anomaly surface | Named-area grid | The alert tile first in reading order | Tile reflow, density per section 5 |
| 11 | Social / timeline feed | Reverse-chronological rail | Single rail, reserved media slots | Insertion never shifts reading position | Reserved slots (R-DSN-25) |
| 12 | Product detail | Hero + specs + proof split | Two-region split, own scroll regions | Buy action reachable without scrolling | Split collapses below 40em |

Reading the table:

- The "must survive 320px" column is the contract the pattern signs. A pattern that cannot state what survives 320px has not been designed; it has been sketched at desktop size and hoped downward.
- Shapes 9-12 fail in characteristic generated ways: documentation pages that delete the TOC instead of collapsing it; dashboards that alphabetize tiles instead of ranking them by anomaly (the entry point's "answer whether anything is wrong" job); feeds that reserve no slots and yank the page under the reader's finger; product pages that put the buy action below three viewports of reviews.
- The adaptation column is a promise about *mechanism*, not about breakpoints. "Container query on the grid parent" means the card reflows when its box changes, wherever that box happens to be; the media-query count stays near zero.

### 1.3 The layout decision tree

The tree compresses the table into the three questions. It is deliberately shallow: most wrong layouts come from answering one question too early, not from missing a branch three levels deep.

```text
What is the unit?
|
+-- One continuous artifact (article, pitch, form)
|     +-- Single column, measure-capped prose (shape 1)
|           +-- Add a rail only if navigation must persist (shape 9)
|
+-- Many similar units (cards, products, tiles)
|     +-- Does the user compare values across units?
|           +-- yes -> shared tracks: table or aligned columns (shape 2)
|           +-- no  -> grid: auto-fit + minmax, container-adapted (shape 3)
|
+-- Units arrive over time (feed, timeline, activity log)
|     +-- Single rail, reserved slots, browser scroll anchoring on
|     +-- Masonry only if units vary in height AND order is not
|         strictly chronological (section 3, recipes 4-5)
|
+-- Units are records with many fields (rows of operational data)
      +-- Scanned across many records -> table with density tiers (shape 4)
      +-- Worked one at a time -> master-detail split
```

The most common wrong turn: "many similar units" answered yes to comparison, and the build shipped a decorative grid anyway. Grids hide differences; tables align them. If any cell of a would-be card grid will ever be read against another cell, it is a table (shape 2), and section 3's recipes 1 and 2 show both sides of that line.

### 1.4 Pattern primitives and their failure modes

| Primitive | Carries | Breaks when | The guard |
|---|---|---|---|
| Single column | Narrative, forms | Content gains a second axis (comparison) | Cap the measure; move comparison to shape 2 |
| Auto-fit grid | Collections | Units vary in intrinsic height | Align rows, or take a masonry recipe with its tradeoff |
| Split view | Master-detail, docs | The container narrows below the sum of sides | Container query collapses to stacked |
| Table | Records | Field count rises at 320px | Scroll region or stacked-card variant |
| Feed rail | Time-ordered items | Insertion above the viewport | Reserved slots; scroll anchoring left on |
| Named-area shell | App chrome | Area count grows past six | Split the shell; shells hold 4-6 areas |

Two of these deserve emphasis. The auto-fit grid's breakage is invisible at build time because generated content has uniform height; real content does not (recipe 1 handles it). And the named-area shell's breakage is invisible because generated shells have four areas; real products accrete (recipe 6 shows the honest refactor point).

### 1.5 Media query, container query, or content wrap

Three mechanisms adapt layout, and choosing the wrong one is how stylesheets accrete a dozen near-duplicate media queries:

| The change responds to | Mechanism | Example |
|---|---|---|
| Viewport width alone | Media query | Page shell reflow: sidebar drops below main |
| The component's own box | Container query | Card goes compact inside a rail, expanded full-width |
| The content's own length | Flex / grid wrap | Toolbar buttons wrap with `gap` |
| User preference | `prefers-*` media query | Reduced motion, forced colors, contrast |

Rule of thumb: media queries for the page skeleton (few, named after failures), container queries for components (many, named after components), wrap for anything that can flow (most things). The tell that a decision was made at the wrong level: the same component needs different media-query treatment depending on where it is placed. That component owns a container query, and the page stops caring.

```css
/* skeleton decision: the page owns the shell, at earned breakpoints */
@media (min-width: 48em) {              /* shell: rail survives beside body text */
  .shell { grid-template-columns: 15rem minmax(0, 1fr); }
}

/* component decision: the card owns its own reflow, at any placement */
.card-region { container-type: inline-size; }
@container (min-width: 28rem) {
  .card { grid-template-columns: 8rem minmax(0, 1fr); }
}
```

Section 2 builds the fluid foundation both mechanisms stand on; section 3 composes them into finished recipes.

## 2. Fluid systems

Fluid systems are the difference between a layout that scales and a layout that jumps. The entry point's law says `clamp()` for fluid space and container queries for components; this section shows how to *design* the clamp - where its three numbers come from - and how to build the space and type tokens that container-query logic consumes. The unit of work here is the token: once the ramp exists, every later decision is a token choice instead of a per-element improvisation.

### 2.1 The anatomy of a clamp

`clamp(min, preferred, max)` has three numbers, and they have different jobs:

- **min** is a design floor: the smallest value the design permits. For type it is the legibility bound (body never below 1rem); for space it is the compact bound (a gutter never below 1rem).
- **max** is a design ceiling: where the value stops growing. For type it is the hierarchy bound (a display heading that stops shouting); for space it is the rhythm bound (section padding that stops inflating).
- **preferred** is *not* a design decision. It is computed from the other two plus the viewport range over which the value should scale. Picking preferred by feel is how fluid systems end up scaling too fast on phones and too slow on desktops.

The design work is choosing min, max, and the scaling range. The preferred value is arithmetic (2.2). The failure mode this prevents: `clamp(1rem, 4vw, 3rem)` looks fluid but was never designed - at 320px it renders 12.8px (clamped up to 1rem, fine), but between 400px and 750px it sits pinned at the floor, then rockets. The floor was not a decision; it was an accident.

### 2.2 The slope math: deriving preferred from design intent

Let the value scale from `vMin` to `vMax` while the viewport runs from `vwMin` to `vwMax` (320px and 1200px are the default pair; widen `vwMax` only if the surface genuinely renders beyond it). Then:

```text
slope     = (vMax - vMin) / (vwMax - vwMin)          px per px of viewport
intercept = vMin - slope * vwMin                      px at zero viewport
preferred = intercept + slope * 100vw                 the clamp middle term
```

Work in rem so user font-size preferences scale everything: convert intercept to rem (divide by 16), and express the slope as `vw`. Worked example - a display heading from 40px to 96px over 320px to 1200px: slope = 56 / 880 = 0.0636 (6.36vw); intercept = 40 - 0.0636 * 320 = 19.6px (1.23rem); result `clamp(2.5rem, 1.23rem + 6.36vw, 6rem)`.

The full type scale, derived the same way. Values are chosen for hierarchy *at 320px first* - the floors carry the hierarchy on phones, where most viewing happens:

| Token | 320px | 1200px | Slope | Intercept | Resulting clamp |
|---|---|---|---|---|---|
| `--fs-display` | 40px | 96px | 6.36vw | 1.23rem | `clamp(2.5rem, 1.23rem + 6.36vw, 6rem)` |
| `--fs-h1` | 28px | 56px | 3.18vw | 1.14rem | `clamp(1.75rem, 1.14rem + 3.18vw, 3.5rem)` |
| `--fs-h2` | 22px | 40px | 2.05vw | 0.97rem | `clamp(1.375rem, 0.97rem + 2.05vw, 2.5rem)` |
| `--fs-h3` | 18px | 28px | 1.14vw | 0.9rem | `clamp(1.125rem, 0.9rem + 1.14vw, 1.75rem)` |
| `--fs-body` | 16px | 18px | 0.23vw | 0.95rem | `clamp(1rem, 0.95rem + 0.23vw, 1.125rem)` |
| `--fs-small` | 14px | 15px | 0.11vw | 0.85rem | `clamp(0.875rem, 0.85rem + 0.11vw, 0.9375rem)` |

```css
:root{
  /* fluid type scale: floors carry hierarchy at 320px, ceilings at 1200px */
  --fs-display: clamp(2.5rem, 1.23rem + 6.36vw, 6rem);
  --fs-h1:      clamp(1.75rem, 1.14rem + 3.18vw, 3.5rem);
  --fs-h2:      clamp(1.375rem, 0.97rem + 2.05vw, 2.5rem);
  --fs-h3:      clamp(1.125rem, 0.9rem + 1.14vw, 1.75rem);
  --fs-body:    clamp(1rem, 0.95rem + 0.23vw, 1.125rem);
  --fs-small:   clamp(0.875rem, 0.85rem + 0.11vw, 0.9375rem);
}
```

Checks before shipping the scale:

- `--fs-body` must clamp at 1rem minimum - never below, because user font-size settings multiply rem and a sub-16px floor defeats them.
- Render 320px and 1200px side by side: the hierarchy (h1 over h2 over body) must hold at both ends, not just one. If the display heading only earns its size at 1200px, its floor is wrong.
- The gaps between adjacent steps must never invert mid-scale. If h3 overtakes h2 at some viewport, the slopes cross - flatten one of them.

### 2.3 The fluid space ramp

Space splits into two layers, and only one of them scales:

- **Micro-space** (component padding, gaps between a label and its input, icon margins) stays static. It is defined once in px-anchored rem and does not respond to viewport. Components must be identical at every width; their internal rhythm is not the page's job to adjust.
- **Macro-space** (section rhythm, page gutters, prose-to-heading distance) scales. It is what makes a phone page feel composed rather than compressed and a desktop page feel intentional rather than stretched.

```css
:root{
  /* micro-space: static ramp, never scales */
  --s-3xs: 0.25rem;  /* 4px  - icon-to-label, chip padding */
  --s-2xs: 0.5rem;   /* 8px  - intra-group gap */
  --s-xs:  0.75rem;  /* 12px - input vertical padding */
  --s-sm:  1rem;     /* 16px - card padding, base gutter */
  --s-md:  1.5rem;   /* 24px - between related blocks */
  --s-lg:  2rem;     /* 32px - between groups */
  --s-xl:  3rem;     /* 48px - between major groups */

  /* macro-space: fluid, same slope math as type, 320 -> 1200px */
  --space-section: clamp(2.5rem, 0.5rem + 5.68vw, 5rem);    /* 40px -> 80px */
  --space-gutter:  clamp(1rem,   0.68rem + 0.91vw, 1.75rem); /* 16px -> 28px */
  --space-head:    clamp(1.5rem, 0.64rem + 2.73vw, 3rem);   /* 24px -> 48px */
}
```

The macro tokens scale gently (slopes of 1-6vw, not the type scale's 6.36vw on display). A rule that keeps systems coherent: macro-space slope should be roughly half the slope of the type it surrounds. Section padding that grows as fast as the headline makes the page feel padded; half-speed growth keeps proportion.

### 2.4 Line-height pairing

Fluid type needs leading that moves with it: display sizes tighten, body sizes relax. Pair each type token with a unitless leading token, defined once:

```css
:root{
  --lh-tight: 1.05;   /* display, h1: tight enough to read as one mass */
  --lh-snug:  1.2;    /* h2, h3 */
  --lh-body:  1.55;   /* body, small: 1.5-1.6 for reading text */
}
.display{ font-size: var(--fs-display); line-height: var(--lh-tight); }
h2{ font-size: var(--fs-h2); line-height: var(--lh-snug); }
.prose{ font-size: var(--fs-body); line-height: var(--lh-body); }
```

The trap to avoid: one global `line-height` value. It either starves display headings (1.55 on a 96px heading produces gaps that read as broken lines) or suffocates body text (1.1 on 16px is unreadable). Pairing is two tokens, not one compromise.

### 2.5 Container queries, deep dive

Media queries see only the viewport; components live in boxes the viewport does not describe. A card inside a 14rem rail and the same card full-width need different layouts, and only a container query can know. The mechanics, in build order:

**Choose containment type.** `container-type: inline-size` is the default: the element's inline size is contained (it can be queried) while block-size still flows naturally. `container-type: size` contains both axes - the element no longer sizes from its content, which only suits genuinely fixed widgets (a clock tile, a sparkline cell). Choosing `size` by default collapses heights and is the most common container-query bug.

**Name the containers you target.** An unnamed query resolves to the nearest eligible ancestor, which is fragile when wrappers change. Name containers that other components query:

```css
.sidebar{ container-type: inline-size; container-name: rail; }
@container rail (min-width: 18rem) { .doc-card { /* expanded variant */ } }
```

**Know the cq units.** Inside a queried component, length units resolve against the container, not the viewport:

| Unit | Resolves to | Typical use |
|---|---|---|
| `cqi` | 1% of container inline size | Component padding, icon size |
| `cqw` | 1% of container width | Same as cqi in horizontal writing |
| `cqb` | 1% of container block size | Vertical rhythm in fixed-height widgets |
| `cqmin` / `cqmax` | smaller / larger of the two | Square-ish scaling |

**Respect the side effects.** `container-type` implies layout and style containment: margins no longer collapse out of the container, and the container becomes the containing block for `position: fixed` descendants - a floating badge inside a container will anchor to the container, not the viewport. Both behaviors are usually desirable once known; both are bugs when unknown.

**Fallback without lying.** Support is broad but not total; the fallback must be one deliberate simplification, not a parallel implementation:

```css
@supports not (container-type: inline-size) {
  /* single-switch fallback: one decision, not a per-component mirror */
  .card { grid-template-columns: minmax(0, 1fr); }
}
```

**Style queries** (`@container style(--tone: danger)`) let components switch on custom-property values rather than geometry. Support is uneven across engines as of this writing; use them for non-critical theming variants, never for structural reflow a layout depends on.

### 2.6 Annotated snippets

Snippets are cited as S-01..S-10. Each carries its annotation; read the annotation before pasting.

**S-01 - Fluid display heading with a guarded floor.**

```css
.display{
  font-size: var(--fs-display);        /* designed scale from 2.2 */
  line-height: var(--lh-tight);
  overflow-wrap: break-word;           /* long product names break, not overflow */
  text-wrap: balance;                  /* two even lines beat one long one */
}
```

Why: the clamp carries the scaling, but the guards carry the content. `overflow-wrap` and `text-wrap: balance` are part of the type token's contract, not per-element extras - a display heading with no wrap guard fails at 320px on the first long compound word (see F2 in section 4).

**S-02 - Fluid section rhythm.**

```css
.section + .section{ margin-block-start: var(--space-section); }
.prose h2{ margin-block-start: var(--space-head); }
```

Why: rhythm is defined between sections, not inside them - a section never carries its own top margin, or the first section after a hero inherits a gap it did not earn. Adjacent-sibling spacing also survives section reordering (section 10, A-11).

**S-03 - The self-guarding card grid.**

```css
.cards{
  display: grid;
  gap: var(--s-md);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
}
.cards > :only-child{ max-inline-size: 34rem; margin-inline: auto; }
```

Why: the `min()` guard is the single most load-bearing expression in the file - at container widths below 17rem the track becomes `min(100%, 17rem)`, so the card never overflows its parent (R-DSN-22's good example, hardened). The `:only-child` cap handles `auto-fit`'s habit of stretching a lonely card to full width.

**S-04 - Container-adaptive card: compact to expanded.**

```css
.card-region{ container-type: inline-size; }
.card{ display: grid; gap: var(--s-2xs); }
.card .thumb{ inline-size: 100%; aspect-ratio: 16 / 9; object-fit: cover; }

@container (min-width: 26rem){
  .card{
    grid-template-columns: 9rem minmax(0, 1fr);
    align-items: start;
  }
  .card .thumb{ inline-size: 9rem; }
}
```

Why: the card owns its reflow, so the same component works in a rail, a grid cell, and a full-width row with no page involvement. The thumb keeps `aspect-ratio` in both variants - the reserved space from R-DSN-25 does not lapse because the layout changed.

**S-05 - Container-relative padding on a panel.**

```css
.panel{
  padding-block: clamp(0.75rem, 4cqi, 1.5rem);
  padding-inline: clamp(1rem, 5cqi, 2.5rem);
}
```

Why: `clamp` accepts cq units, so the panel breathes proportionally to its own box - the same component feels right in a 20rem rail and a 60rem main column. Bounds keep it honest: at extreme containers the padding pins to designed values instead of following the box off a cliff.

**S-06 - The reading measure.**

```css
.prose{
  max-inline-size: 65ch;
  margin-inline: auto;
  padding-inline: clamp(1rem, 0.68rem + 0.91vw, 1.75rem); /* --space-gutter */
}
```

Why: `ch` tracks the actual font, so the measure survives font swaps and user sizing in a way a px value cannot. 65ch sits inside the 45-75ch band for reading text. The gutter stays fluid so the measure, not the margin, absorbs the viewport - at 320px the text column is nearly full-width, which is correct.

**S-07 - Toolbar that wraps instead of overflowing.**

```css
.toolbar{
  display: flex;
  flex-wrap: wrap;
  gap: clamp(0.5rem, 1vw + 0.25rem, 1rem);
}
.toolbar .spacer{ margin-inline-start: auto; }  /* trailing group hugs the end */
```

Why: wrap plus gap is the whole fix for action rows that overflow at 320px (see F6). The clamp on gap is deliberately mild - gaps are micro-space in disguise, and micro-space does not scale hard (2.3). The `spacer` keeps the primary group's position stable when wrapping starts.

**S-08 - Sidebar layout with no media query.**

```css
.with-rail{ container-type: inline-size; }
.layout{ display: grid; gap: var(--s-md); grid-template-columns: minmax(0, 1fr); }

@container (min-width: 40rem){
  .layout{
    grid-template-columns: 15rem minmax(0, 1fr);
    grid-template-areas: "rail main";
  }
  .rail{ grid-area: rail; }
  .main{ grid-area: main; }
}
```

Why: the rail decision responds to the space the component actually gets, not the viewport - in a 50rem viewport with a 30rem main region, a viewport media query would wrongly deploy the rail. DOM order (rail source before main) is preserved; only placement changes, which matters for section 9's reading-order rules.

**S-09 - Type and leading locked together.**

```css
h1, .h1{ font: var(--weight-display) var(--fs-h1) / var(--lh-tight) var(--font-display); }
```

Why: the font shorthand forces size and leading to travel as a pair; assigning them separately is how a leading refactor misses one heading class. The composite pattern (`clamp` size + unitless ratio) means the heading's box height also scales smoothly - no snapping grid lines at intermediate widths.

**S-10 - The fallback that admits it is a fallback.**

```css
@supports not (container-type: inline-size){
  .card{ grid-template-columns: minmax(0, 1fr); }  /* always stacked */
}
```

Why: one switch, one sentence of intent. The anti-pattern is a mirror stylesheet replicating every container query as a media query - it doubles the audit surface and drifts the first time someone edits one copy. Old engines get the compact variant, which is a degradation, not a lie.

### 2.7 Fluid-system pitfalls

| Pitfall | Symptom | Guard |
|---|---|---|
| `clamp` floor below 16px on body | User font settings defeated | Body min is 1rem, always |
| Slopes that cross mid-scale | h3 overtakes h2 at 900px | Check hierarchy at both ends; flatten |
| `100vw` inside `calc()` | Horizontal scroll on Windows | Use `100%` or `dvw`; see F1 |
| Fluid values on borders | Hairlines blur at intermediate widths | Borders stay 1px; fluidity is macro-space only |
| `container-type: size` by default | Heights collapse, content clipped | `inline-size` unless both axes are truly fixed |
| Querying the wrong ancestor | Component reacts to a wrapper's width | Name containers; target `@container name` |
| rem-free media queries | Zoom-rem users get different breakpoints | Query in `em`; breakpoints are font-relative |
| Fluid padding on dense tables | Column headers misalign rows | Tables use density tokens (section 5), not fluid space |

The em-based media query deserves one line of code, because it is the difference between a breakpoint system and a device museum:

```css
@media (min-width: 48em){ /* 48em of the user's font, not 768px of ours */ }
```

## 3. Grid recipes

Six recipes that cover most page compositions. Each recipe states its intent, its anatomy, the CSS, and the notes that keep it honest under real content. The recipes assume the tokens from section 2 and the shape table from section 1; recipe numbers are cited as R1-R6.

### Recipe R1 - The browse card grid

**Intent:** shape 3, a filterable collection of similar units (fleet listings, parts, articles). The grid must absorb 0, 1, or 40 cards without code changes and never overflow its parent.

```text
|  card  |  card  |  card  |   <- track width = clamp of content and space
|  card  |  card  |  card  |
|  card  |                  <- lonely card capped, not stretched
```

```css
.cards{
  display: grid;
  gap: var(--s-md);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
}
.cards > :only-child{ max-inline-size: 34rem; margin-inline: auto; }
.cards > *{ min-width: 0; }        /* children may shrink; content may not */
```

Notes:

- `auto-fit` collapses empty tracks after wrapping; `auto-fill` keeps them. Choose `auto-fill` only when the empty-track skeleton look is intentional during loading states.
- The 17rem floor is a content decision: measure the longest expected card content at compact width, add the gap, and the floor falls out. It is not a style preference.
- Cards must be equal height per row (grid default) but never fake it with a fixed height; a `min-height` on the *card* is allowed, a height is not.
- If any field will be compared across cards (price, status, next-tide time), align it: give the field a fixed slot via `display: grid` inside the card so values sit on the same line row to row.

### Recipe R2 - The dashboard grid

**Intent:** shape 10, an at-a-glance overview where tile rank carries meaning (anomaly first) and tiles must not stretch into uselessness at ultra-wide.

```text
| alert   | alerts | kpis |     <- named areas, ranked left-to-right (LTR)
| vessels | tide   | kpis |
| log     | log    | kpis |
```

```css
.board{
  display: grid;
  gap: var(--s-md);
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-areas:
    "alert alert alert alert alert al al al k k k k"
    "vess  vess  vess  vess  tide tide tide tide k k k k"
    "log   log   log   log   log   log   log   log   k k k k";
}
@media (min-width: 64em){ .board{ /* widen rank columns when space proves it */ } }
@media (max-width: 39.9375em){
  .board{
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "alert" "k" "vess" "tide" "log";  /* rank survives reflow */
  }
}
```

Notes:

- The named-areas block encodes the ranking; the reading order of the *source* must match it (section 9.1). Never rank visually only - a screen reader reads the alert tile last if the DOM put it last.
- `minmax(0, 1fr)` on the 12 columns is mandatory: bare `1fr` tracks refuse to shrink below their content's minimum, and one wide chart label blows the board horizontally (this is F4's cousin).
- The `k` column (KPI stack) holds one grid-area across three rows so the stack keeps its own internal rhythm instead of inheriting row heights.
- Charts inside tiles keep `aspect-ratio` frames; a board is the worst place for CLS because six tiles reflowing under one late chart reads as a system failure, not a load.
- At the narrow switch, the reflow order *is* the ranking: alert, KPIs, vessels, tide, log. Rewriting the areas rewrites the priority - do it consciously.

### Recipe R3 - The editorial page grid

**Intent:** shapes 1 and 9 combined - long-form body with pull quotes, figures, and asides that may break out of the measure without breaking it.

```text
|   |      body (65ch)      | rail |
|   |   [ full-bleed fig ]  | rail |
|   |      body             | rail |
```

```css
.article-grid{
  display: grid;
  grid-template-columns:
    [full-start] minmax(var(--space-gutter), 1fr)
    [content-start] minmax(0, 65ch)
    [wide-start] minmax(0, 24rem)
    [content-end] minmax(var(--space-gutter), 1fr) [full-end];
  grid-template-rows: auto 1fr auto;
}
.article-body{ grid-column: content; }
.article-body figure.wide{ grid-column: wide; }   /* breakout: measure + rail */
.article-body figure.full{ grid-column: full; }   /* full bleed, page edges */
```

Notes:

- The named line trick (`full`, `content`, `wide`) makes breakout a one-line decision per figure; without it, breakouts are negative margins and magic numbers (section 10, A-09).
- Figures carry `aspect-ratio` and `width`/`height` attributes; an editorial page's CLS lives almost entirely in unreserved figure slots (R-DSN-25).
- The rail is optional per page: with no rail content, the `wide` band collapses and the measure centers itself - the same grid serves both.
- Pull quotes belong in the `content` column, not `wide`; a quote that floats outside the measure breaks the reading return point (R-DSN-24).
- Do not center the body text. The measure centers; the text stays start-aligned.

### Recipe R4 - Masonry option A: CSS multi-column

**Intent:** units of genuinely varying height (note cards, recipe cards, stamp catalog) where visual order is *column-major* - down, then across.

```css
.masonry-a{
  column-width: 17rem;
  column-gap: var(--s-md);
}
.masonry-a > *{
  break-inside: avoid;
  margin-block-end: var(--s-md);
}
```

Notes:

- Reading order is down each column, then to the next. For a chronological feed this is wrong (the eye reaches item 4 after item 9); for an unordered gallery it is fine. Say which one you have before choosing.
- `break-inside: avoid` keeps cards whole but may leave ragged column bottoms; that is the price of the option, not a bug to fix with forced heights.
- `column-width` (not `column-count`) lets the browser pick the count from available space - the same fluid-first reasoning as `auto-fit`.
- Interactive cards need care: multi-column content is one flowed region, so keyboard order follows the flow, and a tall card inside a narrow column is exactly what `break-inside` prevents. Test tab order at two column counts.

### Recipe R5 - Masonry option B: grid row-span

**Intent:** same visual effect as R4 but *row-major* order preserved - the eye reads 1, 2, 3 across the top row. Costs: item heights must be measurable in row units.

```text
| a | b | c |
| a | e | c |    <- spans repeat their column, row line count = unit
| d | e | f |
```

```css
.masonry-b{
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
  grid-auto-rows: 0.5rem;            /* fine-grained row unit */
  grid-auto-flow: dense;             /* backfill holes with later small items */
  gap: var(--s-md);
}
.masonry-b > *{ grid-row: span var(--span, 4); }   /* JS or attr sets --span */
```

Notes:

- Each item declares a span proportional to its height (`--span` set inline from measured height / row unit, or from a known size class). Without measurement this is a size-class system: small = 4, medium = 8, tall = 12.
- `grid-auto-flow: dense` backfills gaps with later items - which *changes display order versus DOM order*. For a gallery this is acceptable (section 9.1's decoration exception); for anything read in order it is not. If order matters, drop `dense` and accept the gaps.
- This option scales to tens of items without JS layout thrash, unlike a JS masonry engine that measures every item on every resize. Reserve JS masonry for the case where both order and pixel-perfect packing are contractual - and then measure its cost on a low-end phone.
- Spans are integers; a span that overshoots produces a visible hole under the item. Tune the row unit down (0.5rem here) to make spans cheap to compute and holes rare.

### Recipe R6 - The app shell

**Intent:** the four-area shell (header, nav, main, footer) with a detail rail that appears only when the content earns it. The shell is the layout most likely to accrete; this recipe is also the refactor target when it does.

```text
| header                        header                        |
| nav                           main                          |
| nav                           detail (optional)             |
| footer                        footer-note                   |
```

```css
.shell{
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto minmax(0, 1fr) auto;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas:
    "header header"
    "nav    main"
    "footer footer";
}
.shell > header{ grid-area: header; }
.shell > nav{ grid-area: nav; }
.shell > main{ grid-area: main; min-height: 0; }
.shell > footer{ grid-area: footer; }
@media (min-width: 48em){
  .shell{ grid-template-areas:
    "header header header"
    "nav    main   detail"
    "footer footer detail"; }
}
```

Notes:

- `min-height: 100dvh` (with the dvh contract from section 6.2) on the shell; `minmax(0, 1fr)` on the main column so the shell scrolls from `main`, not from a stray wide child.
- `min-height: 0` on `main` is load-bearing: without it, a scrollable `main` region refuses to shrink and the whole shell scrolls instead (flexbox's classic min-content trap, grid edition).
- The `detail` area entering at 48em is a *media* decision because the shell is page skeleton; anything inside `main` making the same kind of decision must be a *container* decision.
- Shells hold four to six areas. When a seventh area appears (banner, inspector, timeline rail, telemetry strip), split the shell: a shell that everything plugs into is a layout that nothing owns. Refactor before accreting - the areas block is readable; the twelve-area version is archaeology.
- Keyboard trap check: with `nav` before `main` in the DOM, tab order is header, nav, main - correct. If the visual design wants nav *after* main at narrow widths, reorder in the DOM at narrow, not with `order` (section 9.2).

## 4. Breakpoint logic

R-DSN-21 sets the rule: base styles target 320px, breakpoints are added only when content demonstrably breaks, and each one is named after the failure it fixes. This section is the working method behind that rule - how to find breakpoints, how to write them down, and the gallery of failures that produce most of them.

### 4.1 Finding breakpoints: the width sweep

Breakpoints are discovered, not declared. The sweep procedure, run per page template:

1. Start at 320px with *real* content - longest names, most fields, the chart that renders late. Fix everything until the page is clean.
2. Increase viewport width in 16px steps (320, 336, 352...) and watch for the moment the layout turns *worse*, not better: a rail that could fit, a form that wants two columns, a toolbar that stops wrapping.
3. At each degradation, write the breakpoint as a comment naming the failure: `/* 30em: filter rail fits beside results without a second scroll */`.
4. Repeat upward. Most pages earn two or three breakpoints; a page earning six is usually six pages in one (section 1's "two stacked patterns with a boundary").

The sweep runs with the scrollbar visible and at default zoom. A layout that only works with hidden scrollbars or at 90% zoom has already failed the sweep at every width.

### 4.2 Writing breakpoints down

Media queries are font-relative (`em`, never `px`), because 48em of a user's enlarged font is a different pixel width than ours - and that is the point: the breakpoint follows *their* reading size, not our hardware.

```css
/* breakpoint register: keep one, per project, near the top of the base layer */
/* 30em - results grid gains its filter rail (content earns the column)      */
/* 48em - app shell opens the detail area (R6)                               */
/* 64em - board rank columns widen; KPI stack gains its second column        */
/* 80em - measure ceiling reached; board stops stretching (max-width cap)    */
```

The register exists so the next person can audit breakpoints against failures. Grep the stylesheet for device names (`ipad`, `mobile`, `phone`) in comments and queries: any hit means a breakpoint was declared, not earned - R-DSN-21's verification does exactly this sweep.

### 4.3 The four that usually exist

Treat these as *expected*, not assumed - each still needs its failure observed before shipping:

| Floor | Typical earned failure | What it fixes |
|---|---|---|
| 30em | A rail or second column finally fits beside content | Shell detail area, filter rail |
| 48em | Two-column label forms, expanded cards, shell `detail` | Label-left forms, R6 detail |
| 64em | Dense surfaces want wider ranks or more columns | Dashboard rank widening |
| 80em | Content hits its ceiling | Measure cap, board max-width |

Ultra-wide (2560px and up) is not a breakpoint; it is a ceiling. The fix is `max-inline-size` on the content container, not a bespoke layout for cinema displays.

### 4.4 Common breakage gallery

Ten failures produce most breakpoint emergencies. Each: symptom, cause, fix. Cited as F1-F10.

**F1 - The 100vw horizontal scrollbar (desktop).** Symptom: a full-bleed section causes a horizontal scrollbar on Windows, where classic scrollbars occupy width. Cause: `100vw` includes the scrollbar width, so a `100vw` element is wider than the viewport's layout box. Fix:

```css
.full-bleed{ inline-size: 100%; }                 /* fills the box, scrollbar-aware */
html{ scrollbar-gutter: stable; }                 /* or: reserve the gutter up front */
```

**F2 - The long word overflow (320px).** Symptom: one unbreakable token (URL, compound product name) pushes the page wide. Cause: default `overflow-wrap` only breaks at allowed points. Fix, placed on the container level so every descendant inherits the guard:

```css
.prose, .card{ overflow-wrap: anywhere; }
```

**F3 - The flex item that will not shrink.** Symptom: a two-button flex row overflows though each button is small. Cause: `min-width: auto` - flex items refuse to shrink below their content's minimum. Fix:

```css
.flex-row > *{ min-width: 0; }   /* items may shrink; inner text wraps instead */
```

**F4 - The grid blowout.** Symptom: one wide child (chart legend, table) stretches the whole grid beyond the viewport. Cause: same refusal to shrink, grid edition - `1fr` means `minmax(auto, 1fr)`. Fix:

```css
.grid{ grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); }
```

**F5 - The fixed sidebar starving content.** Symptom: a 16rem fixed sidebar leaves 4rem of content at 640px. Cause: fixed track widths were chosen at desktop and never questioned downward. Fix - the sidebar yields before the content does:

```css
.split{ grid-template-columns: minmax(min-content, 16rem) minmax(0, 1fr); }
@container (max-width: 44rem){ .split{ grid-template-columns: minmax(0, 1fr); } }
```

**F6 - The orphaned action row.** Symptom: buttons wrap into a lonely "Cancel" on its own line. Cause: flex wrap with no strategy for group integrity. Fix - wrap *groups*, not buttons:

```css
.actions{ display: flex; flex-wrap: wrap; gap: var(--s-sm); }
.actions .group{ display: flex; gap: var(--s-2xs); flex-wrap: nowrap; }
```

**F7 - The table at 320px.** Symptom: a 9-column operational table truncates or overflows on phones. Cause: tables do not reflow; their content does not shrink. Fix - wrap in a scroll region that announces itself, and only after that fails, stack:

```html
<div class="table-scroll" role="region" aria-label="Landings table, scrolls sideways" tabindex="0">
  <table> <!-- the real table, untouched --> </table>
</div>
```

```css
.table-scroll{ overflow-inline: auto; }
.table-scroll:focus-visible{ outline: 2px solid var(--focus); }
```

**F8 - The anchor hidden under the sticky header.** Symptom: clicking a table of contents lands the heading under the fixed header. Cause: scroll targets stop at the viewport top with no offset knowledge. Fix (the structural half; behavior in motion-and-interaction-craft.md 6.3):

```css
section[id]{ scroll-margin-block-start: calc(var(--header-h) + 0.5rem); }
html{ scroll-padding-block-start: calc(var(--header-h) + 0.5rem); }
```

**F9 - The landscape phone squeeze.** Symptom: a phone in landscape shows cramped two-column content. Cause: a width media query treats landscape as "desktop". Fix - qualify with height when the failure is vertical space:

```css
@media (min-width: 48em) and (min-height: 30em){ /* two-column only with room */ }
```

**F10 - The warped media frame.** Symptom: reserved-space images distort when their slot changes width. Cause: `width`/`height` attributes alone set one ratio; the slot is fluid. Fix:

```css
figure img{ inline-size: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; }
```

### 4.5 After the fix: the regression check

Every F-fix lands with the same three checks: (1) the sweep re-run at the failing width with the same hard content; (2) one width above and below the new breakpoint, to prove the fix did not shift the failure; (3) the zoom pass at 200% (section 9.3), because several of these (F1, F2, F3, F4) are exactly what reflow at zoom looks like from the inside. Section 11 collects these into the handoff checklist.

## 5. Density systems

Density is a layout decision with token consequences. Marketing and reading surfaces run comfortable by default; operational tools run compact; power users running an operations console all day earn dense. The mistake generated layouts make is treating density as a font-size knob. It is a coordinated contract across row height, control size, padding, and type - and it switches as a unit or it misaligns.

### 5.1 The three tiers and who gets them

| Tier | Row height | Primary user | Typical surface |
|---|---|---|---|
| Comfortable | 44px+ | Occasional users, forms, settings | Admin settings, onboarding, marketing-adjacent tools |
| Compact | 36px | Regular users of data tools | List views, tables, mail clients |
| Dense | 28px | All-day operational users | Monitoring consoles, ledger views, log triage |

Two rules govern tier assignment. First, density follows the *surface*, not the user preference alone: a dense toggle on a settings page produces cramped forms nobody asked for. Second, tiers are declared per region (`data-density` on a panel), so one screen can run a dense triage table beside a comfortable detail form - the mixed-height admin screen is a legitimate shape, not a bug.

### 5.2 The density token block

Density switches through one attribute so every component reads the same tier:

```css
:root{
  /* comfortable baseline: targets, padding, type all agree */
  --row-h: 2.75rem;      --ctl-h: 2.75rem;    --ctl-px: 1rem;
  --cell-y: 0.625rem;    --cell-x: 1rem;      --fs-data: var(--fs-body);
  --icon-sz: 1.25rem;    --gap-dense: var(--s-xs);
}
[data-density="compact"]{
  --row-h: 2.25rem;      --ctl-h: 2.25rem;    --ctl-px: 0.75rem;
  --cell-y: 0.375rem;    --cell-x: 0.75rem;   --fs-data: var(--fs-small);
  --icon-sz: 1.125rem;   --gap-dense: var(--s-3xs);
}
[data-density="dense"]{
  --row-h: 1.75rem;      --ctl-h: 1.75rem;    --ctl-px: 0.5rem;
  --cell-y: 0.25rem;     --cell-x: 0.5rem;    --fs-data: var(--fs-small);
  --icon-sz: 1rem;       --gap-dense: 0;
}
```

Components then consume only the tokens - no component owns a density decision:

```css
tr{ height: var(--row-h); }
td{ padding-block: var(--cell-y); padding-inline: var(--cell-x);
    font-size: var(--fs-data); }
.btn-compact{ block-size: var(--ctl-h); padding-inline: var(--ctl-px); }
```

The invariant that makes this safe: within one tier, row height, control height, and cell padding are drawn from the same ramp, so a compact button inside a compact row is vertically centered by construction, not by nudging.

### 5.3 Spacing tokens per density, side by side

| Token | Comfortable | Compact | Dense | Notes |
|---|---|---|---|---|
| `--row-h` | 2.75rem | 2.25rem | 1.75rem | Table/list row contract |
| `--ctl-h` | 2.75rem | 2.25rem | 1.75rem | Inputs, buttons in data context |
| `--cell-y` | 0.625rem | 0.375rem | 0.25rem | Vertical cell padding |
| `--cell-x` | 1rem | 0.75rem | 0.5rem | First and last cell padding set this |
| `--fs-data` | body (16-18) | small (14-15) | small (14-15) | Never below 14px rendered |
| `--icon-sz` | 1.25rem | 1.125rem | 1rem | Icons scale with type, not rows |
| `--gap-dense` | s-xs | s-3xs | 0 | Gaps between stacked controls |

Note what does *not* appear: borders. Density changes spacing and size, never stroke width - hairlines stay hairlines (section 2.7) or dense tables turn into wireframe.

### 5.4 Component assignment

| Component | Default tier | Exceptions |
|---|---|---|
| Data table | compact | dense when row count > 30 and triage is the job |
| List rows (mail, tasks) | compact | comfortable when rows carry two-line previews |
| Forms and settings | comfortable | never dense; forms are reading surfaces with fields |
| Toolbars and filters | compact | comfortable on marketing-adjacent pages |
| Log / monitoring streams | dense | comfortable on shared screens (presentations, pair work) |
| Detail panels | comfortable | compact only when beside a dense master list |

### 5.5 The accessibility floor under density

- Target size does not scale down with density. WCAG 2.5.8 sets a 24px minimum; the corpus holds 44px for primary touch targets (R-DSN-42). Dense tiers keep *hit areas* generous via padding even when the visual row shrinks - `--row-h: 1.75rem` at dense still leaves checkboxes with expanded hit boxes (`min-inline-size` + padding, or a `::before` hit area).
- Dense mode is opt-in per user, never forced: a user preference toggle in the tool's own settings, persisted, and announced (the toggle changes layout measurably; say so in its label, not just its tooltip).
- Dense never goes below 14px rendered type. Below that, tabular figures lose legibility before rows lose compactness - the surface reads dense but scans slow, which is the opposite of dense mode's job.
- Zoom to 200% still works (section 9.3): density tokens are rem-based, so zoomed dense tables reflow instead of clipping.

### 5.6 Where density stops

Density belongs to data surfaces. Prose, marketing sections, onboarding, and empty states never inherit a density tier: reading rhythm comes from section 2's fluid space, and a "dense" reading column is just a cramped one. If a stakeholder asks for a dense landing page, they are asking for more content per view; the honest fix is cutting content, not compressing leading (R-DSN-23's grouping honesty, applied to rhythm).

## 6. Sticky, overlay, and fixed patterns

Anything that leaves the document flow promises to stay reachable without stealing space forever. Motion-and-interaction-craft.md 6.3-6.4 owns the scroll behaviors (smooth-scroll discipline, the obscured-focus sweep); this section owns the structural contracts those behaviors assume: how many layers exist, how tall they are, where safe areas apply, and who wins when things overlap.

### 6.1 The layer stack: a z-index policy

Z-index wars start when values are chosen per component. The policy: five named layers, defined as tokens, consumed by role. No magic numbers anywhere else.

```css
:root{
  --z-content:   0;     /* document flow */
  --z-sticky:   10;     /* sticky headers, sticky table heads, sticky rails */
  --z-dropdown: 20;     /* menus, selects, popovers anchored to content */
  --z-overlay:  30;     /* scrim, slide-over, non-modal sheets */
  --z-modal:    40;     /* dialog, command palette */
  --z-toast:    50;     /* toasts, which must outlive everything */
}
```

Rules that keep the ladder honest:

- Sibling conflicts inside one layer are *composition* bugs (two sticky elements stacked in the same region), solved by restructuring, not by `z-index: 11`.
- The top layer (native `<dialog>`, `popover`) sits outside the ladder entirely - it wins over everything without a z-index (6.5). Migrating components to the top layer is the actual fix for most escalation chains (A-04).
- Toasts sit above modal deliberately: an error toast about the failed action inside the modal must remain visible. If a toast can dismiss a modal, re-think the interaction, not the ladder.

### 6.2 Height contracts: vh, dvh, svh

Three unit families exist because mobile browser chrome is dynamic. The contract:

| Unit | Meaning | Use for |
|---|---|---|
| `100dvh` | Dynamic: tracks current chrome height | Full-height shells, hero fills - the default |
| `100svh` | Small: chrome at maximum | Content that must be fully visible even with toolbars shown (a CTA above a fixed bottom bar) |
| `100lvh` | Large: chrome at minimum | Backdrops, decorative fills where growth is harmless |

```css
.hero{ min-height: 100svh; }               /* CTA visible even with chrome shown */
.app-shell{ min-height: 100dvh; }          /* shell tracks the changing chrome */
.backdrop{ min-height: 100lvh; }           /* backdrop may underhang harmlessly */
```

A `100vh` fallback line precedes each `dvh`/`svh` use where legacy engines matter, and the keyboard caveat from R-DSN-26 applies: `dvh` shrinks when a virtual keyboard opens - never key a layout's correctness to that resize; sticky bottom sheets absorb it better.

### 6.3 The sticky header contract

A sticky header signs three contracts: it declares its height as a token (everything offsets from it), it never overlaps focused elements (scroll-margin, F8), and it shrinks rather than hides content (`min-height`, not `height`, so a two-line header state is legal).

**Z-01 - Sticky header with the full contract.**

```css
:root{ --header-h: 3.5rem; }
.site-header{
  position: sticky;
  inset-block-start: 0;
  min-height: var(--header-h);
  z-index: var(--z-sticky);
}
html{ scroll-padding-block-start: calc(var(--header-h) + 0.5rem); }
section[id], [tabindex="-1"]{
  scroll-margin-block-start: calc(var(--header-h) + 0.5rem);
}
```

Both sides of the contract appear: `scroll-padding` on the scroll container (html) and `scroll-margin` on the targets. One without the other leaves gap cases - per-fragment jumps versus programmatic focus - and the sweep (6.8) treats a miss in either as a bug.

**Z-02 - Sticky rail inside the shell.**

```css
.shell > nav{
  grid-area: nav;
  position: sticky;
  inset-block-start: calc(var(--header-h) + var(--s-sm));
  align-self: start;
  max-height: calc(100dvh - var(--header-h) - var(--s-sm) * 2);
  overflow-block: auto;
}
```

Why `align-self: start`: a stretched grid item cannot stick - it already fills the track. The rail sticks once it reaches the offset, and its own overflow scrolls beneath the header. Without `max-height` the rail's overflow is unreachable; without `align-self: start` nothing sticks at all.

### 6.4 Fixed bars and safe areas

**Z-03 - Fixed bottom action bar with safe areas.**

```css
.actionbar{
  position: fixed;
  inset-inline: 0;
  inset-block-end: 0;
  z-index: var(--z-sticky);
  padding-block-end: max(env(safe-area-inset-bottom), 0.5rem);
  padding-inline: max(env(safe-area-inset-inline), var(--space-gutter));
}
```

`max()` rather than `env()` alone: on devices without insets the bar still keeps a designed margin, and in landscape the inline insets keep the bar off the notch. The page must also end with padding matching the bar height, or the bar covers the footer's last line when scrolled to bottom:

```css
body{ padding-block-end: calc(4rem + env(safe-area-inset-bottom)); }
```

**Z-04 - The keyboard-aware composer.**

```css
.composer-wrap{ min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; }
.composer{ position: sticky; inset-block-end: 0;
           padding-block-end: max(env(safe-area-inset-bottom), 0.5rem); }
```

A sticky bottom composer (not `fixed`) participates in layout, so when the keyboard shrinks `dvh` the scroll region above shrinks with it and the input stays attached to the keyboard - the behavior users expect from chat surfaces. Fixed positioning fights the resize; sticky rides it.

### 6.5 Dialogs, popovers, and the top layer

**Z-05 - Native dialog with backdrop, no z-index spent.**

```css
dialog{
  border: none;
  padding: var(--s-md);
  max-inline-size: min(92vw, 40rem);
  margin: auto;
}
dialog::backdrop{ background: color-mix(in oklab, var(--ink) 40%, transparent); }
```

The top layer wins over every z-index and every stacking context; focus is trapped and returned by the element itself (motion-and-interaction-craft.md 6.1, movement 2). Hand-rolled modals re-implement all of this and usually miss the return trip - the corpus prefers native elements precisely because their behavior is not re-decided per feature.

**Z-06 - Popover with implicit anchoring.**

```css
[popover]{
  inset: auto;
  margin: 0;
  padding: var(--s-xs);
}
menu[role="listbox"][popover]{ min-inline-size: 12rem; }
```

`popover` elements also live in the top layer; positioning comes from the anchor API where supported, with `anchor()` fallbacks or manual positioning otherwise. The structural point: a popover that inherits `position: fixed` math from a legacy dropdown inherits the legacy z-index war too - migrate the primitive, and the ladder shrinks.

### 6.6 Sticky inside scroll containers

**Z-07 - Sticky table header inside its own scroll region.**

```css
.table-scroll{ max-block-size: 60dvh; overflow-block: auto; }
.table-scroll table{ border-collapse: separate; border-spacing: 0; }
.table-scroll thead th{
  position: sticky;
  inset-block-start: 0;
  z-index: 1;                    /* above cells inside this container only */
  background: var(--surface);
  box-shadow: inset 0 -1px 0 var(--line);
}
```

The `border-collapse: separate` switch is the hidden trap: collapsed borders ignore sticky painting and headers lose their bottom rule while scrolled. The inset box-shadow rebuilds the rule. `z-index: 1` is *local* to the scroll container's stacking context - it does not fight the page ladder (6.1).

**Z-08 - The sticky section index in a scrolling list.**

```css
.list{ overflow-block: auto; max-block-size: 100dvh; }
.list .day{
  position: sticky;
  inset-block-start: calc(var(--header-h) + var(--s-2xs));
  z-index: 1;
  background: var(--surface-2);
}
```

Each section label pins under the previous one as the list scrolls - the contact-list behavior. The pinned label needs an opaque background (content scrolls *under* it) and its offset must account for the page header, or the first label hides beneath it. This pattern is why section 5's density matters here: at dense row heights, pinned labels consume a visible fraction of the scroll area - cap the pin to two simultaneous labels or let older labels scroll away.

### 6.7 The structural sweep before handoff

Tab through every page at 100% and 200% zoom and ask at each stop: is every pixel of the focus ring visible? The usual suspects are the three sticky patterns above. Fixes in order of preference: shrink the sticky footprint, correct the scroll offsets, or stop sticking. What never fixes it: negative margins to pull focus above headers, and z-index escalation, which hides the problem behind the problem. The behavioral half of this sweep - when scrolling is allowed to move at all - lives in motion-and-interaction-craft.md 6.4.

## 7. RTL and internationalization layout

R-DSN-50 names the failure: physical properties that break right-to-left rendering. This section is the migration guide that makes the rule cheap to satisfy - ten before/after conversions covering nearly every side-assertion a stylesheet accumulates - plus the direction mechanics, the no-flip list, and the non-RTL internationalization constraints that treat "internationalize" as more than a checkbox.

### 7.1 The logical model in one table

CSS layout has two axes whose names are physical by default and logical by choice. Setting `dir="rtl"` on `<html>` flips the inline axis; every logical property follows:

| Axis | Physical reading | Logical name | Under `dir="rtl"` |
|---|---|---|---|
| Inline | Left-right | `inline-start` / `inline-end` | Start = right, end = left |
| Block | Top-bottom | `block-start` / `block-end` | Unchanged in horizontal writing |

Everything that was written as a side (left/right) should be written as a role (start/end). The properties affected: margins, padding, insets, borders, text alignment, border radius corners, overflow scrolling origins, and `float`. The conversion is mechanical - which is why it should be done once, centrally, and never re-litigated per component.

### 7.2 Migration guide: L-01 to L-10

Cited as L-01..L-10. Each shows the physical version, the logical version, and the one-line reason.

**L-01 - Margins.**

```css
/* before */ .meta{ margin-left: 0.5rem; }
/* after  */ .meta{ margin-inline-start: 0.5rem; }
```

The icon-to-label gap belongs to the reading direction, not to the west wall.

**L-02 - Padding.**

```css
/* before */ .panel{ padding-right: 1rem; }
/* after  */ .panel{ padding-inline-end: 1rem; }
```

Panel padding that yields to a scrollbar or a rail sits at the inline end.

**L-03 - Text alignment.**

```css
/* before */ .prose{ text-align: left; }
/* after  */ .prose{ text-align: start; }
```

This is R-DSN-24's version: reading text start-aligns so RTL mirrors for free; physical `left` is the bug the rule exists to catch.

**L-04 - Floats.**

```css
/* before */ .pull{ float: left; }
/* after  */ .pull{ float: inline-start; }
```

Float survives only for drop-cap-style intrusions; anything structural moves to grid (which is direction-aware by construction).

**L-05 - Absolute positioning.**

```css
/* before */ .badge{ position: absolute; left: 0.5rem; top: 0.5rem; }
/* after  */ .badge{ position: absolute;
                     inset-inline-start: 0.5rem; inset-block-start: 0.5rem; }
```

Badges on cards ride the reading corner; a physical `left` badge lands on the wrong corner in RTL.

**L-06 - Borders.**

```css
/* before */ .quote{ border-left: 3px solid var(--accent); }
/* after  */ .quote{ border-inline-start: 3px solid var(--accent); }
```

The quote rule marks the reading edge; it flips with the text or it lies.

**L-07 - Radius corners.**

```css
/* before */ .tab{ border-radius: 8px 8px 0 0; }
/* after  */ .tab{ border-radius: 8px 8px 0 0; }  /* symmetric: already safe */
```

```css
/* before */ .callout{ border-radius: 4px 12px 12px 12px; }
/* after  */ .callout{ border-start-start-radius: 4px;
                       border-radius: 12px; }
```

Symmetric radius needs nothing; asymmetric corners get logical longhands (`border-start-start-radius` and friends).

**L-08 - Flex row direction.**

```css
/* before */ .row{ flex-direction: row-reverse; }  /* "put actions on the left" */
/* after  */ .row{ flex-direction: row; }
```

`row` already follows the inline axis and flips with `dir`. A `row-reverse` used to *achieve* a mirrored look double-mirrors in RTL; the layout intent was almost always "trailing group", solved with `margin-inline-start: auto` on the trailing group instead.

**L-09 - Grid placement.**

```css
/* before */ .layout{ grid-template-columns: 15rem minmax(0, 1fr); }
/* after  */ .layout{ grid-template-columns: 15rem minmax(0, 1fr); }
```

Grid columns flow along the inline axis, so `dir="rtl"` mirrors the whole grid with zero changes. The conversion here is *deleting* the compensations: explicit `grid-column: 2` assignments and order hacks that existed to force a physical arrangement.

**L-10 - Scroll and overflow.**

```css
/* before */ .table-scroll{ text-align: left; }
/* after  */ .table-scroll{ text-align: start; }
```

Scroll containers follow the inline direction automatically (scroll origin flips with `dir`); the remaining work is content alignment and one honest test - confirm the region's scrollbar starts at the reading edge, not the far edge.

### 7.3 Direction mechanics

- `dir` lives on `<html>`, inherited everywhere. Components that render standalone (email, embeds, dialogs portaled to `body`) repeat it on their root.
- The `:dir(rtl)` pseudo-class is the *last-resort* selector for genuine non-mirroring cases; `[dir="rtl"]` attribute selectors are the compatibility fallback. Both are for exceptions - the migration above should make them rare.
- **The no-flip list.** Some things must not mirror: media controls (play is always rightward), clocks and timers, phone numbers, code, mathematical expressions, logos. Isolate each from the surrounding direction rather than fighting it:

```css
.no-flip{ direction: ltr; unicode-bidi: isolate; }
```

- **Embedded strings.** User content (names, addresses) mixed into RTL text needs isolation so a Latin brand name inside Arabic prose does not scramble punctuation:

```html
<span>Order <bdi>Order-2024-0037</bdi> shipped to <bdi lang="he">&#1497;&#1512;&#1493;&#1513;&#1500;&#1497;&#1501;</bdi></span>
```

The `<bdi>` element (or `unicode-bidi: isolate`) wraps the bidirectional boundary. Unisolated mixed-direction strings are the classic RTL bug that only appears with real data - which is why the flip test (7.5) runs with a Hebrew or Arabic record in the fixture, not with machine-translated filler text.

### 7.4 Beyond RTL: the rest of internationalization

- **Text expansion tolerance.** German runs roughly 35% longer than English; buttons, labels, and nav items must tolerate it. The guard is layout-level: no fixed widths on text containers, `min-inline-size` instead of `width`, and truncation only on the surfaces that already truncate (with `title` or `aria-label` carrying the full string). The test: render the longest-locale fixture and check for wrapping disasters.
- **CJK line breaking.** Chinese and Japanese break anywhere, which turns `overflow-wrap: anywhere` from F2's guard into a liability for headings; `word-break: normal` plus `line-break: strict` keeps punctuation and small kana from starting or ending lines awkwardly. Korean spaces between words; apply the Latin guards there.
- **Vertical writing modes.** `writing-mode: vertical-rl` swaps the axes' meanings - `inline` becomes vertical. Logical properties keep working (that is their point), but 7.1's table flips: block-start is now the right edge in `vertical-rl`. Component tests use `cqb` units for anything that measured with `cqi`.
- **Numerals and tabular figures.** Locale-aware digit rendering happens at the content layer (`lang` attribute, `Intl.NumberFormat`), but the layout layer must keep columns aligned when digit width changes: `font-variant-numeric: tabular-nums` on every numeric column, and end-alignment for money in LTR (start-alignment is for text; R-DSN-24's edge case).
- **Bidirectional data tables.** A table in an RTL locale mirrors its column order - the first column sits on the right. Column *meaning* follows the header row; nothing needs flipping in CSS, but tests must confirm sticky-first-column behavior (shape 2) sticks the *logical* first column, which it does automatically when the stick uses `inset-inline-start`.

### 7.5 The flip test

The migration is not done until it survives this five-minute procedure:

1. Set `dir="rtl"` on `<html>` in devtools.
2. Walk the page and screenshot every region with a side assertion: badges, borders, icon-label gaps, form label columns, sticky elements, scroll regions, breadcrumbs.
3. Anything that did not mirror is a physical property; run the grep: `margin-left|margin-right|padding-left|padding-right|text-align: left|text-align: right|border-left|border-right|left:|right:|float: left|float: right` - every hit must justify itself as a no-flip case or convert.
4. Flip back, set `lang` to the target locale, and re-run the expansion pass with the longest-locale fixture.
5. Record the no-flip list in the component's comment header, so the next contributor does not "fix" an intentionally unmirrored play button.

## 8. Print and email layout constraints

Both targets remove the assumptions the rest of this file stands on. Print removes the viewport (content is paged), hover and focus (ink does not hover), and dynamic chrome. Email removes the layout engine itself: most clients still render through legacy or sandboxed engines, so the modern CSS above does not exist there. Each gets its own contract, and both contracts are declared at frame time (R-DSN-06) - discovering them at QA is a rewrite.

### 8.1 Print: the second rendering pass

Print is not a resized screen; it is a re-typeset document. The screen layer's sticky elements, dark backgrounds, and web fonts all misrender by default. A print pass is one media block plus a handful of page rules, and it earns its keep the first time a user prints a receipt, a manifest, or a boarding document.

**The print reset and chrome removal:**

```css
@media print{
  /* stop interactive chrome from printing as empty boxes */
  header.site-header, nav, .actionbar, dialog, [popover]{ display: none !important; }

  /* sticky and fixed become static; offsets become meaningless */
  *{ position: static !important; }

  /* let the browser break anywhere except where we forbid it */
  .card, figure, tr, blockquote{ break-inside: avoid; }

  /* backgrounds drain ink; boundaries come from borders */
  body{ background: #fff; color: #000; }
  *{ box-shadow: none !important; text-shadow: none !important; }
}
```

Notes on the reset: `position: static !important` is deliberately blunt - a sticky table header printing mid-page is a rendering bug, and every sticky exception re-verified per component costs more than the blunt rule. Hide only what is chrome; a print of a dashboard that omits the table has hidden content, not chrome.

**Paging rules:**

```css
h2{ break-before: page; break-after: avoid; }   /* chapter start, heading kept with body */
p{ orphans: 3; widows: 3; }                     /* no stranded single lines */
```

`break-after: avoid` matters as much as `break-before: page` - a chapter heading alone at a page bottom is the classic print defect, and both properties together are the fix. `orphans`/`widows` are the typography-side contract: three lines minimum on either side of a break.

**Page setup and ink:**

```css
@page{ size: A4; margin: 2cm; }
.stat{ print-color-adjust: exact; }   /* the one element allowed to keep color */
a[href^="http"]::after{ content: " (" attr(href) ")"; font-size: 0.8em; }
```

- `@page` margins are the page's own gutter; screen gutters do not apply, and `--space-gutter` is meaningless here.
- `print-color-adjust: exact` is reserved for elements where color *is* the data (status chips, signal states). Everywhere else, ink is black-on-white and boundaries come from borders.
- URL expansion on printed links is the bridge between a click and a paper: without it, "read the full advisory" prints as text pointing nowhere.

**Print-specific unit rules.** Viewport units do not exist in print: `100dvh` and `dvw` compute against the page box or behave unpredictably, so any print-visible element must be sized in physical units (`mm`, `cm`, `pt`) or allowed to flow. A4 portrait minus 2cm margins gives roughly 17cm of content width - design the print sheet against that number, not against screen measures. Fixed bars, safe areas, and `scroll-margin` all vanish with the viewport; section 6's contracts simply do not fire.

**The print test.** Print-preview every template, not just the page you expect to print. The defect list is short and specific: content clipped by `overflow: hidden` on screen containers; dark surfaces printing as ink lakes; a modal's backdrop printing as a gray page; a table whose sticky header covers its own rows mid-break. Each maps to one of the blocks above.

### 8.2 Email: the table-layout contract

Email is where "modern CSS" goes to be rejected. Outlook desktop renders HTML through a word-processor engine: no grid, no flexbox, unreliable `max-width`, background images via VML only. The contract that survives every client: nested tables, inline styles, fixed container width, fluid images.

The corpus rules for email layout:

- One container width: **600px**. It is the widest safe render across clients with preview panes; treat it as the platform contract from R-DSN-06, not a preference.
- Layout is tables; spacing is table cells or padding; alignment is attributes (`align`, `valign`) with CSS as enhancement.
- Styles go inline on each element; a `<style>` block in `<head>` works on many clients but is stripped by some (Gmail historically until it accepted head styles, Outlook partial) - anything structural must be inline.
- Images declare `width`, `height`, and `alt` attributes always (R-DSN-25's reservation, email edition - many clients block images by default, so the reserved space is the layout).
- No JavaScript, no forms beyond simple mailto, no `position`, no `float` in Outlook - and no expectation of web-font loading: font stacks degrade to the client's serif or sans.

**E-01 - The shell: outer fluid, inner fixed.**

```html
<body style="margin:0; padding:0; background:#f2f5f7;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td align="center" style="padding:16px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
             style="width:600px; max-width:600px; background:#ffffff;">
        <tr><td style="padding:24px; font-family:system-ui,Segoe UI,Arial,sans-serif;
                       font-size:16px; color:#0c2340;">
          Message content lives here.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
```

The outer table is fluid; the inner is fixed at 600 with `max-width` for clients that do render fluidly. `role="presentation"` removes table semantics for screen readers - the tables are scaffolding, not data (the a11y layer says "cells are not cells").

**E-02 - The two-column row.**

```html
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td width="280" valign="top" style="padding:12px;">
      Left content: summary text.
    </td>
    <td width="40" style="font-size:1px; line-height:1px;">&nbsp;</td>
    <td width="280" valign="top" style="padding:12px;">
      Right content: supporting text.
    </td>
  </tr>
</table>
```

The middle cell is the gutter (a real grid gap, email edition). Widths sum to 600 exactly; `valign="top"` aligns unequal-height cells at the top, which is the flex `align-items: start` of this world.

**E-03 - The fluid image.**

```html
<img src="banner.png" width="600" height="200" alt="Fleet overview chart"
     style="display:block; width:100%; max-width:600px; height:auto;
            border:0; outline:none; text-decoration:none;">
```

`display: block` kills the image-baseline gap; attribute `width`/`height` reserve the slot while `style="height:auto"` lets it scale. The alt text is a real description - images are blocked by default on first send, and the reserved slot plus alt is what the subscriber actually sees.

**E-04 - The bulletproof button.**

```html
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td style="background:#0b6e99; border-radius:4px;">
      <a href="https://example.com/review"
         style="display:inline-block; padding:12px 24px;
                font-family:system-ui,Segoe UI,Arial,sans-serif; font-size:16px;
                color:#ffffff; text-decoration:none; font-weight:600;">
        Review the manifest
      </a>
    </td>
  </tr>
</table>
```

The bulletproof pattern: padding lives on the anchor, the background lives on the cell. Anchors that draw their own background get clipped by Outlook's engine; cell-based backgrounds survive everywhere. The label is a verb with its object (R-DSN-47's named object) - "Review the manifest", never "Click here".

**E-05 - Stack on mobile, inside the contract.**

```html
<tr class="stack">
  <td width="280" class="col" style="padding:12px;">Left content.</td>
  <td width="40" class="gutter" style="font-size:1px; line-height:1px;">&nbsp;</td>
  <td width="280" class="col" style="padding:12px;">Right content.</td>
</tr>
```

```css
@media only screen and (max-width: 620px){
  .stack, .stack td{ display: block; width: 100% !important; }
  .stack .gutter{ display: none; }
  .stack td{ padding: 12px 0 !important; }
}
```

Media queries are an enhancement, not the foundation: they work on iOS Mail and most modern clients, silently no-op on Outlook desktop (which is fine - 600px fixed still renders there). This is the email version of the 1.5 rule: the skeleton works everywhere; the refinement works where supported.

**E-06 - Dark mode, email edition.**

```html
<td style="background:#ffffff; color:#0c2340;" class="panel">...</td>
```

```css
@media (prefers-color-scheme: dark){
  .panel{ background:#12242f !important; color:#dbe9f2 !important; }
}
```

Partial-inversion clients (Outlook apps) darken backgrounds but not text, producing white text on white - the fix is declaring both properties on the same element so the client's inversion has less to guess. True dark-mode email support is a spectrum; test the two extremes (full inversion and none) rather than chasing a middle.

**What email layout forbids, compactly:** external stylesheets and web fonts as structure; `grid`, `flex`, `position`, `transform`; `div`-based layout (divs do not carry padding reliably in Outlook); background images without VML fallback (skip them); CSS variables (no client resolves them); `:hover` as a real state (touch and engine-dependent). The email build is HTML 4-era structure with inline CSS 2-era styling and one 620px media query - and it is still the channel with the highest reach, which is why it keeps its own contract.

**The email test.** Send the real fixture (not a screenshot service alone) to: Gmail web, Gmail Android app (which strips head styles), iOS Mail, Outlook desktop (the engine of truth), and one dark-mode client. The reserved-space rule from E-03 is checked first, because image-blocking is the default state of most of that matrix.

## 9. Accessibility of layout

Layout is an accessibility surface before any ARIA is written: the DOM order *is* the reading order and the tab order, the grid's visual arrangement is a promise the focus order must keep, and 200% zoom is a layout condition, not a styling footnote. Parts D and G of the rule catalog (R-DSN-21..26, R-DSN-39..46) enforce these; this section explains the mechanics well enough to design for them rather than patch for them.

### 9.1 Reading order is DOM order

Screen readers, tab order, and mobile reader modes all walk the DOM. Visual arrangement is presentation; sequence is structure. Two layout mechanisms tempt layouts to break that contract:

- **Grid and flex placement.** Placing an element into a different visual position than its DOM position (grid areas, `order`, flex `row-reverse`) creates two orders: the reading order and the visual order. When they diverge, one of them is a lie for someone.
- **Absolute positioning.** Positioned decorations are fine; positioned *content* is not - a viewport-level overlay containing real content (a promo rail absolutely placed to the right) may be read last when it visually appears first.

The policy: DOM order encodes reading priority; placement encodes visual arrangement; the two must agree on what comes first. The dashboard recipe (R2) encodes this directly - the alert tile is first in `grid-template-areas` *and* first in the DOM.

The one licensed exception: purely decorative reordering. When the DOM sequence is a collection of peer items (gallery cards, masonry tiles) with no reading priority, `grid-auto-flow: dense` backfill or visual spans may reorder freely - the reading order is unchanged in *meaning* because there is no meaningful order to break. The exception dies the moment any item's position carries information (ranked boards, step sequences).

```html
<!-- ranked board: DOM order = visual rank = reading order -->
<main class="board">
  <section class="alert" aria-labelledby="alert-h">...</section>   <!-- rank 1 -->
  <section class="kpis" aria-labelledby="kpi-h">...</section>      <!-- rank 2 -->
  <section class="vessels" aria-labelledby="vess-h">...</section>  <!-- rank 3 -->
</main>
```

### 9.2 Focus order versus visual order

Focus order *is* DOM order (plus `tabindex` distortions). The failure mode: a layout where tabbing jumps unexpectedly - from a left card to a right card and back - because the DOM was ordered for a desktop arrangement that the visual now contradicts. The tab sweep finds it: walk the page with the keyboard only, and at each stop ask "did the ring appear where I would look next?"

Common sources of divergence and their fixes:

| Source | Symptom | Fix |
|---|---|---|
| Flex `order` used for layout | Tab jumps against the row | Reorder the DOM; `order` only for genuine priority changes |
| `row-reverse` for mirroring | Double-mirrored in RTL (L-08) | Logical layout; drop the reverse |
| Grid placement across regions | Focus zigzags between columns | Move source, or accept and test that the zigzag reads correctly |
| `tabindex="1+"` positive values | A private tab order fights the page | Remove; positive tabindex is never the fix |
| Off-screen content (clipped rails) | Focus lands on invisible items | Keep focusable content in layout flow; disclose or remove |

The last row is the expensive one: content that is visually hidden but still focusable is a WCAG 2.4.7 failure and a screen-reader trap. Disclosure components (`<details>`, `hidden` until open) are the honest structure; `visibility: hidden`-based hiding at least removes focusability; `opacity: 0` alone removes nothing.

Focus *visibility* itself (the ring, `:focus-visible`, not obscured by sticky layers) is owned by motion-and-interaction-craft.md 6.1-6.4 and enforced by section 6's offsets here; what layout must add is only this: the ring lands where the eye expects, which is a DOM-order property, not a CSS one.

### 9.3 Reflow at 200% and 400%: zoom as a layout condition

WCAG 1.4.10 requires content to reflow to a single 320px-wide column at 400% zoom of a 1280px viewport (or 200% on smaller screens) without two-dimensional scrolling. In practice this collapses into one rule: **text content must survive 320px**, which is why the width sweep (4.1) starts there. The zoom math: a 1280px viewport at 400% presents exactly 320 CSS pixels of width; every 320px pass is simultaneously a reflow audit.

What breaks under zoom that ordinary testing misses:

- **Fixed-height containers.** A `height: 12rem` panel with enlarged text clips its content instead of growing. Fix: `min-height` and let content set the height, or size in `em` so the container scales with the user's font.
- **Two-dimensional scroll traps.** An `overflow-inline: auto` region containing *text* is legal only if it is a true data table; a text paragraph inside a scroll region is a 1.4.10 failure. Fix: let the text wrap; scroll regions hold tables, code, and logs - data whose shape is two-dimensional.
- **Sticky layers at zoom.** A sticky header that occupied 10% of 1280px occupies 40% of the 320px reflow view. Fix: shrink or unstick at narrow widths (`@media (max-width: 40em)`), and re-run the obscured-focus sweep at 200%.
- **Density tiers.** rem-based density tokens scale with zoom (good); px-based ones clip (bad). Section 5's tokens are rem-based for exactly this reason.
- **Grid `minmax` floors.** A track floored at 17rem is fine at 320px (one column), but a two-track layout floored at 20rem each refuses to reflow below 40rem. Fix: the `min()` guard from S-03, applied wherever tracks meet narrow containers.

The zoom test, which doubles as the 320px test:

```text
1. Set viewport to 1280px. Zoom to 400% (or set viewport to 320px).
2. Read the page top to bottom. No horizontal scrolling permitted for text.
3. Operate every control. Nothing may be clipped, overlapped, or unreachable.
4. Tab through. Every focus ring fully visible; no sticky-layer occlusion.
5. Repeat at 200% on a tablet-sized viewport (768px equivalent).
```

### 9.4 Structure that carries layout meaning

Landmarks, headings, and grouping elements are the non-visual grid: they answer "where am I" the way whitespace answers "what belongs together" (R-DSN-23). The layout pass assigns them, not an afterthought pass:

- One `<main>`, `<header>`, `<nav>` per landmark role; `<section>` only with a heading; `<article>` for self-contained units.
- Heading levels follow visual hierarchy without skipping; a layout that visually renders an h3 as the biggest text is lying twice (visually and semantically) - fix the visual, not the level.
- Forms group with `<fieldset>`/`<legend>`; the visual grouping (borders or spacing) must match the semantic grouping or the two orders diverge again.
- Spacing-only grouping is the R-DSN-23 baseline, but spacing alone is invisible to assistive tech: a group that matters gets a heading or a group label, even when visually the spacing carries it.

### 9.5 Where layout meets motion

Two intersections deserve their pointer. `scroll-behavior: smooth` is a layout-adjacent property that changes the camera's behavior; its discipline (opt-in per jump, reduced-motion parity) lives in motion-and-interaction-craft.md 6.3. And entrance choreography that animates layout properties (`width`, `height`, `margin`) reflows the page per frame - the compositor-safe rule (catalog Part F, R-DSN-37) exists partly because animated layout is a layout defect wearing a motion costume. When a layout change is genuinely required (accordion, disclosure), animate the wrapper's `grid-template-rows: 0fr -> 1fr` or let the layout jump happen behind an opacity crossfade - never per-frame reflow.

## 10. Anti-pattern gallery

Twelve layout failures that expose generated or junior work on sight. Each: the pattern, the symptom, why it fails, and the fix. Cited as A-01..A-12. Several cross-reference earlier sections; the gallery is where those threads meet their strongest statement.

**A-01 - The twelve-column everything grid.** Symptom: every section is a 12-column grid of bordered cards, including sections with two items. Why it fails: boxes mimic structure without encoding it (R-DSN-23); twelve columns inside a 65ch measure is a sub-5ch column - unreadable by construction. Fix: proximity and alignment first; the grid tier only where grouping is real; content-width patterns (R1, R3) for prose surfaces.

**A-02 - Device-named breakpoints.** Symptom: `@media (min-width: 768px) /* iPad */` and a `mobile` class fossilized in the codebase. Why it fails: hardware churns; the name is false within a year and the mapping (768 = tablet) was never a content truth. Fix: the width sweep (4.1) re-derives breakpoints from failures; the register (4.2) documents them; grep enforces the absence of device names.

**A-03 - The `height: 100vh` hero.** Symptom: on a phone, the hero's CTA sits under the browser chrome, reachable only by scrolling - or clipped entirely with a fixed bottom bar. Why it fails: `vh` assumes static chrome (R-DSN-26); mobile chrome is dynamic. Fix: `min-height: 100svh` for must-be-visible heroes, `100dvh` for shells (6.2), and the CTA in the small-height budget, not the large one.

**A-04 - The z-index escalation ladder.** Symptom: `z-index: 9999`, then `99999` on the next component that fought it; a comment reading "why does this work?". Why it fails: untyped values are a per-conflict arms race with no ceiling. Fix: the five-layer token ladder (6.1); top-layer elements (`dialog`, `popover`) migrate out of the war entirely.

**A-05 - Centered paragraphs.** Symptom: three-line body paragraphs with `text-align: center` because the design "felt symmetrical". Why it fails: centered multi-line text has no fixed return point; the eye re-finds each line's start (R-DSN-24). Fix: start-alignment for prose; centering earned by shortness - one heading, one sentence, one action.

**A-06 - The fixed-width card in a fluid grid.** Symptom: a `width: 300px` card that overflows its rail and leaves dead space at wide viewports. Why it fails: fixed widths replace tracks (R-DSN-22); the component ignores the box it lives in. Fix: `minmax(min(100%, 17rem), 1fr)` (S-03) and container queries for the card's own variants (S-04).

**A-07 - The skeleton that lies.** Symptom: loading placeholders whose height collapses to a different geometry than the content that replaces them; the page jumps on arrival. Why it fails: CLS is a trust signal (R-DSN-25); a lying skeleton is shift with extra steps. Fix: reserve with the content's real contract - `aspect-ratio` for media, `min-height` per item for feeds - and overlay-check skeleton against loaded state before shipping.

**A-08 - The keyboard-hostile scroll region.** Symptom: a horizontal-scrolling card strip with no focusable controls; keyboard and screen-reader users see three cards and lose the rest. Why it fails: overflow regions are not reachable by scrolling without focus (F7's cousin). Fix: the region is focusable (`tabindex="0"`, labelled), has visible affordances (prev/next controls in the tab order), and `scroll-snap` stays `proximity`.

**A-09 - Negative-margin offset arithmetic.** Symptom: `-50px` margins compensating a sticky header, breaking at every zoom level and every header state. Why it fails: magic numbers encode one geometry; the header's height, the user's font, and the zoom level all change. Fix: `scroll-margin`/`scroll-padding` against `--header-h` (Z-01), and named grid lines for breakout placement (R3).

**A-10 - Physical spacing in RTL.** Symptom: an Arabic build with icons attached to the wrong side of labels, quote borders on the wrong edge, badges on the wrong corner. Why it fails: `margin-left` is a compass heading, not a role (R-DSN-50). Fix: the L-01..L-10 migration; the grep in 7.5; the no-flip list for what legitimately stays.

**A-11 - The uniform section rhythm.** Symptom: every section identical padding, identical card grid, identical centered heading - the page reads as a repeated module, not a composition. Why it fails: rhythm is information; uniformity says "nothing here matters more" (entry point section 4's vary-rhythm rule). Fix: macro-space tokens applied *varyingly* - tighter where related, wider where topic shifts (S-02) - and one section allowed to break pattern as the signature move.

**A-12 - The print disaster.** Symptom: a printed page arrives as dark ink lakes, a sticky header smothering rows mid-break, and nav printing as empty boxes. Why it fails: print was never designed as a target; the screen styles are the only styles. Fix: the 8.1 reset and paging block, tested via print-preview on every template; content contracts (receipts, manifests) declared in the frame so the print pass is scoped, not improvised.

## 11. Verification checklist for layout work

This checklist closes the file the way the catalog's compliance sweep closes an audit: every claim a layout makes gets a check, every check produces evidence, and the evidence is attached to the handoff. It consolidates the checks scattered through sections 2-9 into one runnable pass. Run it in order; the groups are ordered cheapest-first so most failures surface before the slow checks.

How to run it: checks are executed against the *real* content fixtures (longest names, most fields, the late chart, the RTL locale record) - a checklist run on generated placeholder content verifies nothing. Each row names its verification method and the evidence artifact. A check without evidence is a claim, not a verification; "looks fine" is not evidence. Where a row cites a rule, the rule is the enforcement and the row is the method.

### 11.1 Base and 320px integrity (the mobile-first floor)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.1.1 | No horizontal scroll at 320px | Render at 320px; scroll right; nothing hidden appears | Screenshot pair (before/after scroll) |
| 11.1.2 | Base styles target 320px, not 768px | Inspect stylesheet: base layer has no min-width gate | File reference to base layer |
| 11.1.3 | Longest fixture content renders unbroken | Load the longest-name/most-field fixture | Fixture note naming which fixture was used |
| 11.1.4 | Hierarchy holds at 320px | Squint test at 320px: one element wins, a second follows | Note naming the winner |
| 11.1.5 | Touch targets >= 44px (or 24px floor with compensation) | Devtools target overlay on primary actions | Target-size measurement note |
| 11.1.6 | Media reserved space present | Lighthouse CLS on throttled load; CLS near zero | Score + timing |
| 11.1.7 | Wrapped action rows keep groups intact | Narrow viewport: no orphaned single button rows | Screenshot of narrow action row |
| 11.1.8 | `min-width: 0` discipline in flex/grid children | Grep for `min-width: 0` on shrink-prone children; audit one case | Grep output |

### 11.2 Fluid system integrity (section 2's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.2.1 | Type scale floors and ceilings render as designed | Render at 320 and 1200px; measure `--fs-display` and `--fs-body` | Computed-value screenshot pair |
| 11.2.2 | No scale step inverts mid-viewport | Render at 640, 900px; h1 > h2 > h3 > body still holds | Note per step pair |
| 11.2.3 | Body text never below 16px | Devtools computed size of body text at 320px | Computed value |
| 11.2.4 | Macro-space scales, micro-space does not | Compare card padding at 320 vs 1200px: identical; section gaps: different | Measurement pair |
| 11.2.5 | Container queries fire on container, not viewport | Narrow the card's parent at constant viewport: card reflows | Recording or paired screenshots |
| 11.2.6 | Container type is inline-size (size only where licensed) | Grep `container-type: size`; each hit carries a justification comment | Grep output |
| 11.2.7 | Fallback does not mirror the full system | `@supports not (container-type...)` block is one switch, not a stylesheet | File reference |
| 11.2.8 | Fluid values not used on borders/hairlines | Grep fluid functions on `border` properties | Grep output |

### 11.3 Grid and recipe integrity (section 3's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.3.1 | Card grid absorbs 0, 1, and 40 items | Render with empty, single, and full collections | Three screenshots |
| 11.3.2 | Lonely card capped, not stretched | Single-item render; card sits at cap width | Screenshot |
| 11.3.3 | Dashboard board rank survives reflow | Narrow viewport: alert tile still first in reading order | Screenshot + DOM order note |
| 11.3.4 | Board columns use `minmax(0, 1fr)` | Inspect `grid-template-columns` on the board | Devtools inspector value |
| 11.3.5 | Editorial breakouts hold the measure | Render widest figure; body text measure unchanged | Overlay screenshot |
| 11.3.6 | Masonry choice matches order contract | Confirm column-major (R4) or row-major (R5) against reading priority | One-line rationale |
| 11.3.7 | `grid-auto-flow: dense` only on orderless collections | Grep `dense`; each hit carries the order rationale | Grep output |
| 11.3.8 | Shell holds 4-6 areas; `main` has `min-height: 0` | Inspect `grid-template-areas` and `main` styles | Devtools values |
| 11.3.9 | Chart tiles keep aspect-ratio frames | Throttled load; board does not shift when chart arrives | CLS trace |

### 11.4 Breakpoint integrity (section 4's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.4.1 | Every media query names its failure | Grep `@media`; each query has a failure comment | Annotated query list |
| 11.4.2 | No device names anywhere in queries or comments | Grep `ipad|iphone|mobile|tablet|phone` case-insensitive | Grep output |
| 11.4.3 | Queries are em-based | Grep `@media (min-width: [0-9]+px` | Grep output (expect zero hits) |
| 11.4.4 | Width sweep re-run on final build | 320 -> 1600px in 16px steps on each template | Sweep note with found-and-fixed list |
| 11.4.5 | One width above and below each new fix | The 4.5 regression check per fix | Per-fix note |
| 11.4.6 | Ultra-wide capped | Render at 2560px; measure cap on content container | Computed max-inline-size |
| 11.4.7 | F1-F10 gallery absent | Spot-check: no `100vw` layout elements, no unguarded long words | Spot-check note |

### 11.5 Density integrity (section 5's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.5.1 | Density switches as a unit | Toggle `data-density` on a region; row, control, and type move together | Toggle screenshot pair |
| 11.5.2 | Mixed tiers on one screen align by construction | Dense table beside comfortable form: no nudged alignment | Screenshot |
| 11.5.3 | Dense type never below 14px rendered | Computed `--fs-data` at dense | Computed value |
| 11.5.4 | Hit areas survive visual shrink | Focus a dense-row checkbox; hit area >= target floor | Measurement |
| 11.5.5 | Density is user-settable where shipped | Toggle exists, persists, is labeled as a layout change | UI screenshot + note |
| 11.5.6 | Reading surfaces carry no density tier | Grep `data-density` outside data surfaces | Grep output |

### 11.6 Sticky, overlay, and fixed integrity (section 6's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.6.1 | Z-index values come from the ladder | Grep `z-index`; every value is a `--z-*` token | Grep output |
| 11.6.2 | No z-index escalation in review | Diff review: no new magic-number z-index introduced | Review note |
| 11.6.3 | Full-height surfaces use dvh/svh with fallback | Grep `100vh` - only as fallback lines above dvh/svh | Grep output |
| 11.6.4 | Fixed bars pad safe areas | Device emulation with notch insets; bar clears the indicator | Emulator screenshot |
| 11.6.5 | Page bottom padding accounts for fixed bars | Scroll to bottom; last content line fully visible | Screenshot |
| 11.6.6 | Anchors clear the sticky header | Click every table-of-contents target; heading visible below header | Per-target check list |
| 11.6.7 | Sticky table headers keep their rule while scrolled | Scroll the region; header bottom border intact | Screenshot mid-scroll |
| 11.6.8 | Top-layer primitives used for modal/popover | Grep hand-rolled `position: fixed` modals; migrate list | Grep output |
| 11.6.9 | Obscured-focus sweep clean at 100% and 200% | Tab through every page; every ring fully visible | Sweep note |

### 11.7 RTL and internationalization integrity (section 7's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.7.1 | No unjustified physical side properties | Run the 7.5 grep; every hit is a no-flip case or converts | Grep output with annotations |
| 11.7.2 | Full mirror passes the flip test | `dir="rtl"` walkthrough with screenshots per region | Screenshot set |
| 11.7.3 | No-flip list documented and isolated | Media controls, clocks, numbers wrapped in `.no-flip` or `<bdi>` | File reference |
| 11.7.4 | Mixed-direction strings isolated | Fixture with Latin brand name inside RTL prose: punctuation order correct | Fixture screenshot |
| 11.7.5 | Longest locale does not wrap or clip | German-length fixture on buttons, labels, nav | Fixture screenshot |
| 11.7.6 | Sticky first column sticks the logical first | RTL table render: sticky column is the reading-first column | Screenshot |
| 11.7.7 | Numeric columns use tabular figures and end alignment | Inspect `font-variant-numeric` on numeric columns | Devtools value |
| 11.7.8 | CJK fixture breaks without heading liability | Chinese/Japanese fixture rendered; headings wrap without orphan punctuation | Fixture screenshot |
| 11.7.9 | `lang` attribute present and correct per locale | Inspect `<html lang>` and per-content overrides | DOM inspection |

### 11.8 Print and email integrity (section 8's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.8.1 | Print preview on every template | Browser print-preview each page type | Preview screenshots |
| 11.8.2 | Chrome hidden, content kept | Printed dashboard shows the table, omits nav and bars | Preview screenshot |
| 11.8.3 | No sticky artifacts mid-page | Scroll a long table in preview; header does not smother rows | Preview screenshots at two breaks |
| 11.8.4 | Break rules hold | No heading stranded at page bottom; no orphan lines | Preview screenshots |
| 11.8.5 | Email shell renders at 600px in Outlook desktop | Send real fixture to Outlook desktop; screenshot | Client screenshot |
| 11.8.6 | Email survives image blocking | Render with images off: reserved slots and alt text hold the layout | Client screenshot |
| 11.8.7 | Email stacks on mobile clients | Gmail Android app render; columns stack, gutters gone | Client screenshot |
| 11.8.8 | Email dark mode extremes render legibly | Full-inversion and no-inversion clients: text always visible | Client screenshots |
| 11.8.9 | Email button is bulletproof | Outlook render: padded cell button, label intact | Client screenshot |

### 11.9 Accessibility of layout (section 9's contracts)

| # | Check | How to verify | Evidence |
|---|---|---|---|
| 11.9.1 | DOM order = reading order = visual priority | Read the source of each ranked surface; order agrees | Source excerpts |
| 11.9.2 | Tab sweep matches visual expectation | Keyboard-only walk; ring lands where the eye expects | Sweep note |
| 11.9.3 | No positive tabindex | Grep `tabindex="[1-9]` | Grep output (expect zero hits) |
| 11.9.4 | Reflow passes at 400% | The 9.3 zoom procedure, both zoom levels | Zoom test note |
| 11.9.5 | No text inside two-dimensional scroll regions | Audit `overflow-inline: auto` regions; only tables/code/logs inside | Region list |
| 11.9.6 | Sticky layers shrink or release at narrow | 200% zoom: header occupies a sane fraction or unsticks | Screenshot |
| 11.9.7 | Landmarks present exactly once each | Inspect `<main>`, `<header>`, `<nav>` counts | DOM inspection |
| 11.9.8 | Heading levels match visual hierarchy | Heading outline tool against rendered sizes | Outline screenshot |
| 11.9.9 | Semantic groups match visual groups | Fieldset/legend audit against bordered or spaced groups | Group list |
| 11.9.10 | Disclosure hides focus, not just visibility | Grep `opacity: 0` without paired `visibility` handling | Grep output |
| 11.9.11 | Reduced-motion parity on scroll-linked layout | `prefers-reduced-motion` render: smooth jumps become instant | Toggle comparison |
| 11.9.12 | Zoom-safe containers | 400% render: no fixed-height text container clips | Screenshot set |

### 11.10 The grep pack: one-line audits

Each check runs from the project root and names its expected result. These are the mechanical half of the checklist; the judgment half is everything above them. Adapt paths per project; the patterns are the durable part.

| # | Audit | Command pattern | Expected |
|---|---|---|---|
| 11.10.1 | Device-named breakpoints | grep -in "ipad\|iphone\|tablet\|mobile" src/styles/ | zero hits |
| 11.10.2 | Pixel media queries | grep -rn "@media.*min-width:\s*[0-9]px" src/styles/ | zero hits |
| 11.10.3 | 100vh as primary (not fallback) | grep -rn "100vh" src/styles/ | only fallback lines |
| 11.10.4 | Raw 100vw layout sizing | grep -rn "width:\s*100vw" src/styles/ | zero hits |
| 11.10.5 | Fixed-width grid children | grep -rn "width:\s*[0-9]\+px" src/components/ | each hit justified |
| 11.10.6 | Positive tabindex | grep -rn 'tabindex="[1-9]' src/ | zero hits |
| 11.10.7 | Outline removal without replacement | grep -rn "outline:\s*none" src/styles/ | paired focus-visible rules |
| 11.10.8 | Physical side margins | grep -rnE "margin-(left|right):" src/styles/ | no-flip exceptions only |
| 11.10.9 | Physical text alignment | grep -rn "text-align:\s*\(left\|right\)" src/styles/ | start/end or justified exceptions |
| 11.10.10 | z-index magic numbers | grep -rnE "z-index:\s*[0-9]+" src/styles/ | only --z-* tokens |
| 11.10.11 | Height on text containers | grep -rnE "^\s*height:\s*[0-9]+(rem|px)" src/components/ | min-height or licensed |
| 11.10.12 | Unreserved async content | grep -rn "<img[^>]*(?!.*width)[^>]*>" src/ | dimension attrs present |
| 11.10.13 | Layout-property animation | grep -rnE "transition:[^;]*(width|height|margin|top|left)" src/styles/ | zero hits (R-DSN-37) |
| 11.10.14 | Fake sequence numbering | grep -rn "0[123].\s" src/content/ | true sequences only (R-DSN-23) |

The grep pack is also the audit's cheap replay: after any layout refactor, re-run the pack before re-running the full sweep. A pack that was clean and stays clean after a change is strong evidence the change did not reopen a fixed class of defect.


### 11.11 The sign-off record

The checklist produces a document, not a feeling. The sign-off record names the page, the fixtures used, the result per check group, and the failures found and fixed. Two worked examples follow - the record template filled in for a data board page and a product detail page - because the record's value is its specificity: "PASS" without the fixture named is an unevidenced claim (R-DSN-05's honesty rule, applied to layout).

**The template:**

```text
LAYOUT SIGN-OFF
Page/template: <name>
Fixtures: <which real-content fixtures; longest names, most fields, locale record>
Viewport set: <the sweep set actually run>

11.1 Base/320        PASS | FAIL - <what, where>
11.2 Fluid system    PASS | FAIL - <what, where>
11.3 Grid/recipe     PASS | FAIL - <what, where>
11.4 Breakpoints     PASS | FAIL - <register delta>
11.5 Density         PASS | N/A - <why not applicable>
11.6 Sticky/overlay  PASS | FAIL - <what, where>
11.7 RTL/i18n        PASS | FAIL | N/A - <fixture used>
11.8 Print/email     PASS | FAIL | N/A - <why not applicable>
11.9 A11y layout     PASS | FAIL - <zoom level, sweep result>
11.10 Grep pack      <clean | N hits, disposition>

Fixed during this pass: <F/A/L ids or descriptions>
Not verified: <devices, engines, locales, print engine not tested>
Owner, date: <name, date>
```

**Worked example 1 - tide forecast board (data surface, shapes 10 + 4):**

```text
LAYOUT SIGN-OFF
Page/template: tide-board (vessel ops overview)
Fixtures: 34-char vessel name, 9-column landings table, Arabic locale record,
          chart rendering 2.1s late (throttled)
Viewport set: 320/336/352/375/640/768/1024/1280/2560 + 200% and 400% zoom

11.1 Base/320        PASS - no h-scroll; vessel name wraps via overflow-wrap;
                     alert tile first; CLS 0.01
11.2 Fluid system    PASS - display 40px at 320, 96px at 1280; hierarchy held
                     at 640/900; card padding static (16px both ends)
11.3 Grid/recipe     PASS - board at 0/1/40 alert cards OK; lonely card capped
                     at 34rem; rank preserved at narrow reflow (alert, kpi, vess)
11.4 Breakpoints     PASS - register has 30em (rail), 48em (detail), 64em (ranks),
                     80em (cap); zero device names; all em-based
11.5 Density         PASS - table compact by default, dense toggle persisted;
                     dense fs-data 14px; checkbox hit area 44px via padding
11.6 Sticky/overlay  PASS - header 3.5rem token; TOC anchors clear at 100% and
                     200%; table head rule intact mid-scroll (separate collapse)
11.7 RTL/i18n        PASS - Arabic record isolated with bdi; flip test: 3 physical
                     hits found (badge inset, quote border, row-reverse) all
                     converted to logical; sticky column = logical first column
11.8 Print/email     N/A - no print or email contract on this page (frame line)
11.9 A11y layout     PASS - 400% reflow: no text in scroll regions; header
                     unsticks at 40em zoom equivalent; landmarks unique
11.10 Grep pack      clean after fixes: 2 hits dispositioned (no-flip clock,
                     licensed 9px height on icon tile with min-height pair)

Fixed during this pass: F4 (board blowout on legend), F2 (vessel name),
                        L-08 double-mirror on action row, A-03 (hero svh)
Not verified: iOS Mail (no email surface), 2560px real hardware (emulated),
              Hebrew locale (Arabic fixture used as RTL proxy)
Owner, date: build team, ship gate 2
```

**Worked example 2 - product detail page (shape 12, editorial-adjacent):**

```text
LAYOUT SIGN-OFF
Page/template: product-detail (chart instrument listing)
Fixtures: longest variant name (28 chars), 12 spec rows, 3-review layout
Viewport set: 320/375/640/768/1024/1280

11.1 Base/320        PASS - buy action visible without scroll (svh hero budget)
11.2 Fluid system    PASS - measure 65ch; gutter 16-28px; body 16-18px
11.3 Grid/recipe     PASS - split collapses below 40em; specs table becomes
                     stacked cards (F7 pattern) with region role and label
11.4 Breakpoints     PASS - one new breakpoint earned: 40em split collapse
                     (register updated); sweep found no others needed
11.5 Density         N/A - no data-density surface on this page
11.6 Sticky/overlay  PASS - spec summary rail sticks with align-self start;
                     max-height accounts for header offset; ring never obscured
11.7 RTL/i18n        PASS - price column end-aligned with tabular figures;
                     German fixture: variant selector wraps, no clip
11.8 Print/email     PASS - print pass: reviews break-inside avoid; spec table
                     prints full width with repeated borders; nav hidden
11.9 A11y layout     PASS - DOM order = hero, specs, proof (matches visual);
                     tab sweep clean; 200% zoom ring check clean
11.10 Grep pack      clean

Fixed during this pass: A-07 (skeleton height matched to loaded gallery),
                        F10 (gallery frame object-fit)
Not verified: real screen reader pass (visual + keyboard only), email variant
Owner, date: build team, ship gate 1
```

Evidence conventions: screenshots land in the delivery folder named by check id (`11.6.6-toc-anchors.png`); grep output is pasted into the record, not summarized; every FAIL-then-PASS row names the fix's id (F4, A-07) so the anti-pattern gallery and breakage gallery stay connected to real ship history. The record is one file per template, stored next to the delivery, and referenced from the handoff note's not-verified list.

## 12. Cross-references

### 12.1 The corpus map for layout work

| Need | File | Section |
|---|---|---|
| The layout law (pattern table, ten rules) | [collestro-design.md](../../collestro-design/SKILL.md) | section 4 |
| Token worlds to copy (color, radius, elevation, fonts) | [tokens.md](tokens.md) | all six |
| Enforceable layout rules | [../rules/design-rule-catalog.md](../rules/design-rule-catalog.md) | Part D, R-DSN-21..26 |
| Grouping evidence behind R-DSN-23 | [../laws/gestalt.md](../laws/gestalt.md) | proximity and common region |
| Scroll and focus camera behaviors | [motion-and-interaction-craft.md](motion-and-interaction-craft.md) | 6.1-6.5 |
| Reduced-motion parity for scroll-linked layout | [motion-and-interaction-craft.md](motion-and-interaction-craft.md) | section 10 |
| Layout-property animation ban | [../rules/design-rule-catalog.md](../rules/design-rule-catalog.md) | Part F, R-DSN-37 |
| RTL enforcement | [../rules/design-rule-catalog.md](../rules/design-rule-catalog.md) | R-DSN-50 |
| Accessibility floor | [../rules/design-rule-catalog.md](../rules/design-rule-catalog.md) | Part G, R-DSN-39..46 |
| Quick how-to answers | [../faq/design-faq.md](../faq/design-faq.md) | layout questions |
| Anti-default fingerprints for layout | [anti-default.md](anti-default.md) | F1-F10 |
| Worked critique cases with layout defects | [../examples/critique-case-library.md](../examples/critique-case-library.md) | case index |
| Conflict decisions (structure vs decoration) | [../laws/ux-law-conflicts.md](../laws/ux-law-conflicts.md) | C-13 |

### 12.2 Reading paths by role

- **Design system author**: sections 2 and 5 first - the fluid tokens and the density tiers are the system's layout layer - then 6.1 (the ladder) and 11.10 (the grep pack ships as a lint config).
- **Feature engineer**: section 3 for the recipe you are composing, section 4.4 when something breaks, section 6 when anything sticks; keep section 11 open during PR review.
- **Content-heavy site builder**: sections 1 and 3 (shapes 1, 8, 9; recipes R1, R3), then 8.1 if print matters to the audience.
- **Email or print deliverer**: section 8 entire; section 11.8 for the client matrix; the frame (R-DSN-06) declares the platform contract before any table is nested.
- **Reviewer or auditor**: section 10 during critique, section 11 as the pass, section 12.4 to cite identifiers in findings.

### 12.3 Citation conventions

Findings that cite this file use the identifier forms established per section: snippets S-01..S-10 (section 2.6), recipes R1-R6 (section 3), breakage fixes F1-F10 (section 4.4), density tokens by name (`--row-h` at dense), sticky snippets Z-01..Z-08 (section 6), logical-property migrations L-01..L-10 (section 7.2), email and print snippets E-01..E-06 (section 8.2), anti-patterns A-01..A-12 (section 10), and checklist rows by number (11.x.y). Example: "reflow failure at 200% - F4, fix per 11.9.4". Identifiers are stable: if a snippet is corrected, its ID stays and its annotation changes, so past critiques keep pointing at the right evidence.

### 12.4 Identifier index

**Fluid snippets (section 2.6):**

| ID | One line |
|---|---|
| S-01 | Fluid display heading with wrap guards |
| S-02 | Section rhythm via adjacent-sibling margins |
| S-03 | Self-guarding auto-fit card grid |
| S-04 | Container-adaptive card, compact to expanded |
| S-05 | Container-relative panel padding with bounds |
| S-06 | The reading measure (65ch) with fluid gutter |
| S-07 | Toolbar that wraps instead of overflowing |
| S-08 | Sidebar layout with no media query |
| S-09 | Type and leading locked as a pair |
| S-10 | Container-query fallback as one switch |

**Grid recipes (section 3):**

| ID | One line |
|---|---|
| R1 | Browse card grid with lonely-card cap |
| R2 | Dashboard board with ranked named areas |
| R3 | Editorial grid with named breakout lines |
| R4 | Masonry via multi-column (column-major order) |
| R5 | Masonry via grid row-span (row-major order) |
| R6 | App shell with optional detail rail |

**Breakage fixes (section 4.4):**

| ID | One line |
|---|---|
| F1 | 100vw horizontal scrollbar on Windows |
| F2 | Long-word overflow at 320px |
| F3 | Flex item refusing to shrink |
| F4 | Grid blowout from a wide child |
| F5 | Fixed sidebar starving content |
| F6 | Orphaned action row on wrap |
| F7 | Table at 320px: scroll region first |
| F8 | Anchor hidden under sticky header |
| F9 | Landscape phone squeeze |
| F10 | Warped media frame ratio |

**Sticky and overlay snippets (section 6):**

| ID | One line |
|---|---|
| Z-01 | Sticky header with full scroll-offset contract |
| Z-02 | Sticky rail inside a grid shell |
| Z-03 | Fixed bottom bar with safe-area padding |
| Z-04 | Keyboard-aware sticky composer |
| Z-05 | Native dialog with backdrop |
| Z-06 | Popover on the top layer |
| Z-07 | Sticky table header in its own scroll region |
| Z-08 | Sticky section index in a scrolling list |

**Logical-property migrations (section 7.2):**

| ID | One line |
|---|---|
| L-01 | margin-left to margin-inline-start |
| L-02 | padding-right to padding-inline-end |
| L-03 | text-align left to start |
| L-04 | float to float inline-start |
| L-05 | absolute left/top to inset-inline-start |
| L-06 | border-left to border-inline-start |
| L-07 | Asymmetric radius to logical corner longhands |
| L-08 | row-reverse mirroring trap |
| L-09 | Grid compensation deletion |
| L-10 | Scroll container direction and alignment |

**Print and email snippets (section 8):**

| ID | One line |
|---|---|
| E-01 | Email shell: outer fluid, inner 600px |
| E-02 | Two-column email row with cell gutter |
| E-03 | Fluid email image with reserved slot |
| E-04 | Bulletproof padded-cell button |
| E-05 | Stack-on-mobile enhancement |
| E-06 | Email dark-mode pair declaration |

**Anti-patterns (section 10):**

| ID | One line |
|---|---|
| A-01 | Twelve-column everything grid |
| A-02 | Device-named breakpoints |
| A-03 | height: 100vh hero |
| A-04 | z-index escalation ladder |
| A-05 | Centered paragraphs |
| A-06 | Fixed-width card in a fluid grid |
| A-07 | Skeleton that lies about geometry |
| A-08 | Keyboard-hostile scroll region |
| A-09 | Negative-margin offset arithmetic |
| A-10 | Physical spacing in RTL |
| A-11 | Uniform section rhythm |
| A-12 | Print disaster |

### 12.5 Quick decision tables

Three choices this file makes repeatedly, compressed for the review conversation. Each table's rationale lives in the sections it points to; the tables are the summary, not the argument.

**Sticky, fixed, or disclosed?**

| Condition | Choice | Why |
|---|---|---|
| Must stay reachable while content scrolls under it | Sticky (6.3) | Participates in layout; offset contracts apply |
| Must stay reachable across route changes (actions) | Fixed (6.4) | Escapes layout; safe-area contract applies |
| Needed rarely; not worth permanent space | Disclosed (`details`, sheet) | No permanent layer cost; focus handled on open |
| Purely navigational on mobile | Collapsible nav region | Sticky nav at 200% zoom eats the reflow view (9.3) |

**Table or stacked cards at narrow?**

| Condition | Choice | Why |
|---|---|---|
| Users compare values across records | Table + scroll region (F7) | Comparison axis survives; scrolling is honest |
| Users act on one record at a time | Stacked cards | Action-first reading; comparison not needed |
| More than ~6 fields per record | Table + sticky first column | Card stacking hides the field labels' rhythm |
| Cells are dense numerics | Table, never stack | Decimal alignment is the whole point (shape 4) |

**Grid, columns, or row-span masonry?**

| Condition | Choice | Why |
|---|---|---|
| Reading order matters | Grid (R1) or row-span masonry (R5) | Row-major order preserved |
| Order free, heights vary, simple build | Multi-column (R4) | Column-major accepted; no JS |
| Pixel-perfect packing is contractual | JS masonry, measured | Cost it on a low-end device first (R5 note) |
| Heights are uniform | Plain grid | Masonry is solving a problem that does not exist |

### 12.6 Where the numbers come from

The file's load-bearing constants, with their sources. The rule catalog's Appendix E covers the corpus-wide numbers; these are the layout-specific additions:

| Number | Where used | Source |
|---|---|---|
| 320px | Base viewport, reflow target | WCAG 1.4.10 (1280px at 400%); R-DSN-21 |
| 65ch | Reading measure | 45-75ch readability band; line-length research |
| 75ch | Measure ceiling | Upper bound before return-point strain |
| 16px (1rem) | Body floor | User font-size preference respect; browser default |
| 44px / 24px | Touch target / accessibility floor | WCAG 2.5.8 floor; platform convention |
| 14px | Dense-mode type floor | Legibility limit before scanning slows |
| 600px | Email container | Client preview-pane history; de facto standard |
| 600-620px | Email media query trigger | Just above the container; enhancement only |
| 2cm | Print page margin | Document conventions; binding tolerance |
| 40px -> 80px | Section rhythm range | Scales at half the adjacent type slope (2.3) |
| 4-6 areas | Shell complexity ceiling | Readability of the areas block; refactor signal |
| 5 layers | z-index ladder | Content, sticky, dropdown, overlay, modal, toast |
| 16px steps | Sweep increment | Below human notice; catches early failures |
| 17rem / 9rem | Recipe track floors | Worked examples; derive per content (R1) |

Two of these are calibrated per project, not absolute: the recipe track floors (measure the content) and the section rhythm range (scale against your display slope). The rest are floors and ceilings to argue against, not values to relitigate per screen.

### 12.7 The layout contract, restated with pointers

The entry point's section 4 is ten lines of law. Here is the same contract with its working notes - where in this file each line is earned, enforced, and verified:

| Law | Earned in | Verified by |
|---|---|---|
| Mobile-first, breakpoints by content failure | 4.1-4.3 | 11.4.1-11.4.4, grep 11.10.1-2 |
| Grid with `minmax()` and `auto-fit` | 3 (R1-R5), 2 (S-03) | 11.3.1-11.3.2, grep 11.10.5 |
| Container queries for components | 2.5, 2.6 (S-04, S-08) | 11.2.5-11.2.7 |
| `clamp()` for fluid space | 2.1-2.3 | 11.2.1-11.2.4 |
| Proximity before borders | 1.4, 10 (A-01) | 11.9.9, catalog R-DSN-23 |
| Alignment is a decision | 7.2 (L-03), 10 (A-05) | grep 11.10.9 |
| Space reserved for media | 3 (R1, R3 notes), 10 (A-07) | 11.1.6, grep 11.10.12 |
| `100dvh`, safe areas, `scroll-margin` | 6.2-6.4 (Z-01, Z-03) | 11.6.3-11.6.6, grep 11.10.3 |
| Structure encodes information | 1.2, 3 (R2), 10 (A-01, A-11) | 11.3.3, catalog R-DSN-23 |
| Vary the section rhythm | 2.3 (S-02), 10 (A-11) | 11.2.4, critique pass |

The table is also the shortest form of a layout review: read the left column aloud against any screen and check whether each line has an owner.

### 12.8 FAQ pointers

The FAQ answers the quick questions with minimal snippets; this file carries the system behind each answer:

| Question | Quick answer | System here |
|---|---|---|
| "Why does my card overflow at narrow widths?" | `min-width: 0` / `minmax(0, 1fr)` | F3, F4 and the shrink refusal mechanics |
| "How do I center a card grid?" | `auto-fit` + `minmax(min(100%, X), 1fr)` | S-03, R1 |
| "Where do breakpoints come from?" | Content failures | 4.1 sweep, 4.2 register |
| "How do I make text bigger on mobile?" | Fluid scale tokens | 2.2 slope math, scale table |
| "Sticky header hides my anchor targets" | `scroll-margin` | F8, Z-01 |
| "How do I do RTL?" | Logical properties | 7.2 migration, 7.5 flip test |
| "Cards of different heights look messy" | Masonry options, with tradeoffs | R4-R5 decision |
| "How dense can a table get?" | Density tiers | section 5 |

When the FAQ answer raises the next question, this file is the next read.

### 12.9 What this file deliberately does not do

- It does not restate the entry point's pattern table; section 1.2 deepens it with build-deciding columns and four additional shapes.
- It does not re-derive the token worlds; [tokens.md](tokens.md) owns color, radius, elevation, and fonts, and this file assumes their vocabulary while adding the layers those worlds lack.
- It does not re-specify interaction states, latency handling, or undo; those live in [motion-and-interaction-craft.md](motion-and-interaction-craft.md) and the state encyclopedia.
- It does not pick a CSS framework or a utility vocabulary; every snippet is framework-free so the recipe survives the stack decision.
- It does not cover canvas, WebGL, or virtualized-list internals; a virtualized list is a data-structure decision whose layout surface is governed here, but its implementation is not.
- It does not set product-specific density policy; it provides the tiers and the guardrails, and the product decides which surfaces get which.

### 12.10 Maintenance and the cross-file change protocol

This file changes when the platform does, in two bands:

- **Track-the-platform band:** container queries, style queries, the anchor API, `dvh`/`svh` adoption, and email client rendering quirks. These sections (2.5, 6.5, 8.2) are re-verified against shipping browsers at each corpus revision, and a snippet that disagrees with a shipped browser loses - the browser wins, the correction lands with the ID intact.
- **Stable band:** the slope math, the breakpoint method, the density tiers, the logical-property migration, the checklist structure. These change only when the accessibility standards they encode change (1.4.10, 2.5.8, 2.4.11), and the change is versioned in the catalog first, then here.

When a neighbor changes, the protocol is one line per direction: a change to the catalog's Part D updates the "verified by" column in 12.7; a change to tokens.md's worlds does not touch this file (the layers here are world-independent); a new email client discovery updates 8.2's contract list and 11.8's matrix together, or neither.

### 12.11 The 30-minute layout review script

The compressed review for a PR-sized change: three ten-minute passes, run in order. The script assumes the checklist's fixtures exist; without them, the review is theater.

```text
MINUTES 0-10 - THE STATIC PASS
1. Open the changed template at 320px with the longest fixture.
   Scroll right. Anything hidden? Note it (11.1.1).
2. Squint. One element wins, a second follows? If two tie, note it (11.1.4).
3. Scroll the full page top to bottom watching for jumps.
   Any shift is a reservation failure (11.1.6).
4. Read the diff for media queries: each one named after a failure? (11.4.1)
5. Grep the diff: device names, px media queries, 100vw, raw z-index,
   physical margins (11.10.1-5, 11.10.8-10).

MINUTES 10-20 - THE INTERACTIVE PASS
6. Narrow the container at constant viewport (devtools):
   components reflow continuously, no jumps? (11.2.5)
7. Click every in-page anchor: headings clear the header? (11.6.6)
8. Tab through the changed region at 100% zoom:
   ring visible, order sane, nothing obscured? (11.9.2)
9. Find any overflow region: focusable? labelled? (11.9.5)
10. Toggle density if the surface has it: unit move, no nudging? (11.5.1)

MINUTES 20-30 - THE CONSTRAINT PASS
11. Set dir="rtl" and walk the changed regions (7.5).
12. Set the longest-locale fixture; look for wraps and clips (11.7.5).
13. Print-preview if any print contract exists (11.8.1).
14. Zoom to 400% and read: no horizontal scroll for text? (11.9.4)
15. Write the findings as identifiers (F, A, L, 11.x.y), not adjectives.
```

Notes on the script: pass three is where constraint surfaces are forgotten, because they need deliberate conditions (direction, locale, zoom, paper) rather than a narrow window. Step 15 is the review's output discipline - "feels cramped" is not actionable, "11.1.6 shift on chart arrival" is a work order. A finding without an identifier is a preference; an identifier without a fix proposal is half a finding.

For full audits (not PR-sized), this script is the first filter; the complete section 11 pass follows it, and the catalog's compliance sweep runs last so rule-level violations surface with the layout context already established.

### 12.12 Adopting this file in an existing codebase

The catalog's Appendix A gives the adoption path; the layout-specific sequence within it is:

1. Run the grep pack (11.10) first. It is cheap, mechanical, and produces the defect inventory that sizes the work.
2. Fix the base layer before anything else: 320px integrity (11.1) unlocks every later pass, and its fixes are mostly one-line (F1-F6).
3. Introduce the fluid tokens (2.2-2.3) as *new* tokens consumed alongside legacy values; migrate surfaces one at a time rather than re-tokenizing everything at once.
4. Convert physical to logical properties during each surface's migration, not as a separate RTL project - the diff stays reviewable, and the flip test (7.5) validates each surface as it lands.
5. Add the sticky/overlay ladder (6.1) when the first overlay conflict appears, not before - and delete the magic numbers it replaces in the same change.

### 12.13 Closing note

Layout is the craft of deciding what the page promises: what survives 320px, what stays reachable while everything moves, what order the reader meets. Every section here reduces to that promise stated and kept - the fluid system keeps the promise at every width, the recipes keep it in composition, the checklist keeps it at handoff. When a layout decision cannot state its promise in one sentence, it has not been made; go back to the three questions in 1.1 and let the pattern choose itself.

### 12.14 Glossary: the axes and units vocabulary

The terms this file assumes, in one table. When a review finding uses one of these words, it should mean exactly this:

| Term | Meaning here |
|---|---|
| Inline axis | The reading direction axis; flips with `dir` (7.1) |
| Block axis | The line-stacking axis; unchanged in horizontal writing |
| Start / end | Logical roles replacing left/right and top/bottom |
| Measure | The line length of reading text, in `ch` (S-06) |
| Floor / ceiling | A clamp's designed min and max (2.1) |
| Slope | Pixels of change per pixel of viewport (2.2) |
| Macro-space | Fluid spacing between sections and gutters (2.3) |
| Micro-space | Static spacing inside components (2.3) |
| cq unit | Length resolving against a container, not viewport (2.5) |
| Container | The nearest ancestor with `container-type` set |
| Top layer | Browser-level stacking for `dialog` and `popover` (6.5) |
| Safe area | The `env()` region reserved by device chrome (6.4) |
| Density tier | The comfortable / compact / dense token contract (5) |
| Reflow | Single-column presentation at high zoom (9.3) |
| Reading order | DOM order as experienced by readers and tab (9.1) |
| Reserved space | Geometry promised before async content arrives (R-DSN-25) |

### 12.15 One component, three placements: a worked mini-case

The container-query payoff, worked end to end for the card from S-04. The component ships once; the page places it three ways; the card adapts without page involvement.

**Placement 1 - inside a 16rem rail.** The card's region is narrower than the 26rem compact breakpoint, so the stacked variant renders: thumb full-width, text below. Nothing about the card knows it is in a rail.

**Placement 2 - inside a grid cell (R1's 17rem floor).** Same result as placement 1 at narrow tracks, but as the viewport widens the tracks pass 26rem and the card flips to the two-column variant *independently of the viewport*, because the container - not the screen - crossed the line. Two cards in the same row can render different variants when their spans differ.

**Placement 3 - full-width list row.** The region passes 26rem immediately; the two-column variant renders with the thumb pinned at 9rem and the measure-capped text beside it.

```css
/* the entire placement logic the page contributes: */
.doc-list{ container-type: inline-size; }
.doc-list .card{ /* no page-level overrides; the card owns itself */ }
```

The verification is 11.2.5 run on this component: narrow the *page* at constant container and nothing changes; narrow the *container* and each card moves at its own threshold. If a page override exists for this card, that override is the smell - the card's variants belong in the card, and the page's job ended at choosing the region size.

The lesson generalizes: every component that renders in more than one placement earns its container query, and every placement that needs an override is telling you which component deserves one next.

### 12.16 The failure taxonomy: complaints to causes

Field complaints arrive as symptoms; the taxonomy maps the common ones to their layout causes, so triage starts at the right section:

| Complaint | Likely cause | Where |
|---|---|---|
| "The page is cut off on my phone" | A fixed width or an unshrinkable flex/grid child | F3, F4, F5, A-06 |
| "The button is under the keyboard/browser bar" | vh-based hero or unpadable fixed bar | A-03, 6.2, Z-03 |
| "I clicked the link and landed mid-heading" | Missing scroll offsets under sticky layers | F8, Z-01 |
| "Things move when the page loads" | Unreserved media or lying skeletons | A-07, R-DSN-25 |
| "The Arabic version is broken" | Physical side properties | section 7, L-01..L-10 |
| "I can't reach the last row of the table" | Fixed bar without bottom compensation | Z-03 follow-up padding |
| "Zoomed in, everything needs sideways scrolling" | Fixed heights, px tokens, text in scroll regions | 9.3, density tokens |
| "Tabbing jumps around weirdly" | DOM order diverging from visual order | 9.2, A-08 |
| "The printed page is unusable" | No print pass; sticky and dark-surface artifacts | A-12, 8.1 |
| "The email looks fine in Gmail but breaks in Outlook" | Non-table layout or VML-less background | 8.2 contract |
| "Cards look squashed on tablets" | Breakpoint earned too late or floor too high | 4.1, S-03 guard |
| "The header covers content when I scroll up" | Sticky height not in the offset contract | 6.3, Z-01 |

Taxonomy use: confirm the cause by reproducing at the named condition (320px, RTL, 400%, Outlook), not by trusting the complaint's diagnosis - reporters diagnose from their own viewport, which is one of many.


### 12.17 The constraint-surface matrix

Not every deliverable binds every section. The matrix states which parts of this file are in force per deliverable type, so scoping a build starts from the right rows. Where a cell says "on contract", the frame (R-DSN-06) must declare it before component decisions begin.

| Deliverable | Binding sections | Notes |
|---|---|---|
| Marketing or reading page | 1 (shapes 1, 8, 9), 2, 3 (R1, R3), 4, 6 (header), 9, 10 | Density N/A; measure and rhythm carry the page |
| App shell or admin tool | 1 (shapes 3, 4, 5, 10), 2, 3 (R2, R6), 4, 5, 6, 7, 9, 10, 11 | The fullest surface: density and the ladder are in force |
| Embedded component or widget | 2 (2.5, 2.6), 3 (R1), 6 (top layer), 9 | Container queries mandatory - the host page is unknown |
| Email | 8.2 only, plus 11.8 | Table contract; no fluid system, no container queries |
| Print or PDF export | 8.1 only, plus 11.8 | Page rules replace viewport rules entirely |
| Kiosk or shared display | 1, 2, 3, 6 with a fixed-viewport license | Breakpoints still earned; zoom pass replaced by distance test |
| Documentation site | 1 (shape 9), 2, 3 (R3, R6), 4, 9 | The rail is the shape; F8 is the recurring defect |

Two rules the matrix enforces. First, unbound sections are still audited for *absence* of their defects - an email that imports the fluid system is a defect, not a feature upgrade. Second, the embedded-component row is the strictest per line of code: a widget ships into hosts nobody controls, so its layout must be self-sufficient (container-owned decisions, no viewport assumptions, top-layer overlays) or it will break on the first host that disagrees with it.

### 12.18 Decisions deliberately deferred

Layout looks responsible for several decisions that belong to other layers; this file's boundary is drawn here so reviews route findings to the right owner:

- **One job per screen, one primary action per view** - information architecture, owned by R-DSN-03 and entry point section 1. Layout expresses the result; it cannot fix a screen with two jobs, and cramming two jobs into one grid is how A-01 happens.
- **What gets animated when layout changes** - owned by the motion layer (motion-and-interaction-craft.md sections 4 and 11). Layout decides the geometry; motion decides whether the change is felt, eased, or skipped under reduced motion.
- **Whether a list is virtualized** - a data-structure and performance decision (catalog Appendix B's tool map). The layout surface of a virtualized window (fixed row heights, sticky headers, scroll anchoring behavior) is governed here; the windowing itself is not.
- **Copy and microcopy on layout surfaces** - owned by catalog Part H. Empty states, error text, and button labels are content decisions; layout reserves their slots (A-07) but does not write them.
- **Color and contrast on boundaries** - owned by Part B and Part G. `--line` at 3:1 is a token decision; this file consumes the token and never re-derives it.
- **Server-side rendering and hydration strategy** - the layout contracts here assume HTML arrives and stays; where hydration reorders DOM, that decision's accessibility consequences (9.1) belong to the architecture review, with this file cited for the reading-order requirement.

The routing matters because layout complaints often name the wrong layer: "the page feels busy" is usually IA (two jobs), not grid density; "it feels slow" is usually reservation failure (A-07), not paint cost. Triage by 12.16, assign by this list, fix in the owner's file.

### 12.19 The layout questions for the frame record

The six-line frame (R-DSN-01) is written before pixels, and five of its answers pre-bind most of this file. Asking them at frame time converts layout from a phase into a set of consequences:

| Frame question | Answer | What it pre-binds |
|---|---|---|
| What is the unit and what varies? | A shape row in 1.2 | The recipe family (3) and the 320px contract |
| Do users compare values across items? | yes / no | Table (shape 2) versus grid (shape 3); density (5) |
| Must navigation persist while content scrolls? | yes / no | Rails and sticky contracts (6.2-6.3); F8 is now foreseeable |
| Which constraint surfaces ship? | print / email / embed / kiosk | Section 8 rows of 12.17, declared on contract |
| What a11y level? | WCAG 2.2 AA default | The 9.3 reflow budget and the 11.9 pass are non-negotiable |

Each answer is one frame line, and the traceability rule applies at layout strength: a recipe chosen with no shape row behind it, or a sticky element with no persistence answer behind it, is scope creep wearing CSS. The frame questions also size the sign-off record (11.11) - a page whose frame says "no print contract" checks 11.8 as N/A with the frame line cited, rather than as an unverified gap.

### 12.20 A note on the worked domains

The examples throughout this file run on two concrete domains: a maritime vessel-operations console (borrowing tokens.md World 1's vocabulary - ink blue on fog white, signal-red reserved for warnings) and a chart-instrument storefront. The domains are load-bearing for one reason: concrete content exposes layout defects that placeholder content hides. "Vessel Northern Meridian, 34 characters" overflows where "Item 1" never will; a 9-column landings table breaks at 320px where a 3-column placeholder survives every width.

The recipes and snippets themselves are domain-free: swap the vessel names for your units and every primitive - the `min()` guard, the named-area board, the slope math, the logical properties - carries over unchanged. The discipline to keep when porting: keep the *fixtures* as extreme as the examples (longest real name, widest real table, latest real chart), because the fixture quality is what makes the checklist (11.1.3) mean anything at your domain.

And when the subject matches one of tokens.md's six worlds, adopt that world's tokens first (step 2 of the execution loop) and then read this file's layers against it: the density tiers, the fluid scale, and the z-index ladder are world-independent, which is precisely why they can be specified once and reused everywhere.

### 12.21 The default kit: answers to reach for first

Twelve recurring layout decisions, each with a default that is correct more often than not, and the condition that licenses departing from it. Defaults compress decisions; escape conditions keep them honest.

| Decision | Default | Escape when |
|---|---|---|
| Page structure | Single measure-capped column | The content has a second axis (comparison, rail) |
| Collection layout | Auto-fit grid, `min()` guard | Order matters chronologically (rail) or comparison matters (table) |
| Media queries | None until a failure is observed | Never as a starting point |
| Component adaptation | Container query on the component's region | The component renders in exactly one placement ever |
| Space scaling | Fluid macro-space, static micro-space | A surface renders at exactly one size (kiosk, email) |
| Type scaling | The derived clamp scale of 2.2 | Editorial requirement for stepped sizes, with the sweep re-run |
| Reading measure | 65ch | Dense data columns: measure is the column, not the page |
| Grouping | Proximity and alignment first | The group is the unit users act on (one border tier, R-DSN-23) |
| Sticky behavior | Nothing sticks by default | A navigation or action must persist; contract of 6.3 applies |
| Density | Comfortable | A data surface with a regular user base (compact), triage job (dense) |
| z-index | Ladder tokens only | Top-layer primitives, which leave the ladder entirely |
| RTL strategy | Logical properties everywhere | No-flip list items, isolated explicitly (7.3) |

Reading the table during review is fast: any decision that departed from its default without naming its escape condition is a finding, and any default that produced a failure in 12.16's taxonomy is evidence the default needs a rider in its owning section, not a per-project exception.

### 12.22 If you read nothing else

The twelve moves that carry most of this file's value, for the reader with one screen and one hour:

1. Derive clamp preferred values from the slope math; never pick them by feel (2.2).
2. Guard every auto-fit track with `min(100%, Nrem)` (S-03).
3. Fluid macro-space; static micro-space (2.3).
4. Components adapt by container query; the page skeleton by earned media queries (1.5).
5. Name every breakpoint after the failure it fixes (4.2).
6. `minmax(0, 1fr)` wherever a wide child could blow out a track (F4).
7. Reserve media geometry before it arrives (R-DSN-25, A-07).
8. `dvh`/`svh` with safe-area padding on anything fixed (6.2, Z-03).
9. Logical properties for every side assertion; isolate the no-flip list (7.2-7.3).
10. Density switches as a unit through tokens (5.2).
11. DOM order is the promise; placement decorates it (9.1).
12. Run the grep pack before every handoff (11.10); sign the record (11.11).

Everything else in this file exists to make these twelve defensible under questioning - the slope tables so the floors are argued, the galleries so the failures are named, the checklist so the promises are evidenced. A layout that keeps these twelve survives most audits; a layout that keeps all of them plus the checklist survives all of them.

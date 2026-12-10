# Target-Specific Design Workflows

Nine complete, target-specific workflows for the requests that cover most design work: a landing page from a real brief, a dashboard, an e-commerce product page and checkout, an onboarding flow, a form-heavy fintech or health screen, a mobile app screen, a design token system for an existing product, an email template, and the redesign critique of a generic page. Each workflow runs the FRAME -> TOKENS -> LOGIC -> CRITIQUE -> CRAFT -> BUILD -> AUDIT -> SECURE -> DELIVER loop defined in [collestro-design.md](../../collestro-design/SKILL.md) and fills in the decisions, code, and checks that are specific to that target.

Read the loop once in the main skill, then jump straight to the workflow that matches the request. When a request spans two targets (a landing page that contains a pricing table, a dashboard with embedded forms), run the primary workflow and borrow the named steps from the secondary one; section 10 covers the seams between workflows and the handoff into the security and build skills.

## Table of contents

- [How to use this file](#how-to-use-this-file)
- [1. Landing page from a real brief](#1-landing-page-from-a-real-brief)
- [2. Dashboard design (is anything wrong in three seconds)](#2-dashboard-design-is-anything-wrong-in-three-seconds)
- [3. E-commerce product page and checkout](#3-e-commerce-product-page-and-checkout)
- [4. Onboarding flow (first value under two minutes)](#4-onboarding-flow-first-value-under-two-minutes)
- [5. Form-heavy fintech and health screen](#5-form-heavy-fintech-and-health-screen)
- [6. Mobile app screen with platform conventions](#6-mobile-app-screen-with-platform-conventions)
- [7. Design token system for an existing product](#7-design-token-system-for-an-existing-product)
- [8. Email template (table-safe, dark mode)](#8-email-template-table-safe-dark-mode)
- [9. Redesign critique of a generic page (anti-default pass)](#9-redesign-critique-of-a-generic-page-anti-default-pass)
- [10. Combining workflows and handoff](#10-combining-workflows-and-handoff)
- [Cross-references](#cross-references)

## How to use this file

### What each workflow contains

Every workflow has the same seven parts:

| Part | What it answers |
|---|---|
| Purpose | The one sentence that defines "done" for this target. |
| Preconditions | What must be collected or decided before step 1; what to assume if it is missing. |
| Decision tree | The branching choices that change the shape of the design, as an ASCII diagram. |
| Steps | FRAME through SECURE/DELIVER, each with numbered sub-steps and a Verify gate. |
| Deliverables | The artifacts this target must produce, no more and no less. |
| Failure points | The ways this target typically goes wrong, each with the corrective fix. |
| Exit criteria | The checks that must pass before the result leaves your hands. |

### Verify gates

Each step ends with a `Verify:` block. A gate is pass, fix, or waive-with-reason - never skip. The gates make the audit checklist (section 10 of the main skill) incremental instead of a post-hoc scramble: the TOKENS gate checks computed contrast, the LOGIC gate checks the map, the BUILD gate checks the rendered result, and AUDIT re-checks everything end to end. If a gate fails, fix before the next step. Two failed gates in a row usually means a precondition was wrong - go back to FRAME rather than pushing forward.

### Picking a workflow

| The request says | Run |
|---|---|
| "landing page", "marketing site", "make people sign up" | 1 |
| "dashboard", "admin panel", "analytics", "status page", "monitoring" | 2 |
| "product page", "store", "checkout", "cart", "purchase flow" | 3 |
| "onboarding", "first-run", "activation", "empty states for new users" | 4 |
| "KYC", "intake form", "application", "medical history", "loan" | 5 |
| "mobile app screen", "iOS", "Android", "native app" | 6 |
| "design system", "tokens", "theming", "dark mode retrofit" | 7 |
| "email", "newsletter", "transactional email", "receipt", "digest" | 8 |
| "redesign", "critique", "it looks AI-generated", "make it not generic" | 9 |

### Related files

This file covers sequence; the sibling files carry depth:

- Laws and perceptual rules: [ux-laws.md](../laws/ux-laws.md), [gestalt.md](../laws/gestalt.md), [information-architecture.md](../laws/information-architecture.md), [accessibility.md](../laws/accessibility.md), and the encyclopedia in [ux-laws-encyclopedia-part-01.md](../laws/ux-laws-encyclopedia-part-01.md) through part 07.
- Tokens and subject worlds: [tokens.md](../references/tokens.md). Anti-default tells: [anti-default.md](../references/anti-default.md).
- State catalog: [ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) through part 07, plus the visual guide in [35-ui-ux-states-visual-guide.md](../references/35-ui-ux-states-visual-guide.md).
- Screen baselines by domain: [screen-specification-library.md](../templates/screen-specification-library.md).
- The skill-catalog format this file complements: [design-intelligence-skills.md](design-intelligence-skills.md).
- Recurring questions answered: [design-faq.md](../faq/design-faq.md).
- Icon, motion, and component sources: [component-library-repos.md](../sources/component-library-repos.md), [motion-icons-tooling-repos.md](../sources/motion-icons-tooling-repos.md).

---

## 1. Landing page from a real brief

**Target:** one marketing page with one primary action. **Runs:** the full loop from [collestro-design.md](../../collestro-design/SKILL.md), with landing-specific content in every pass.

### Purpose

Turn a real brief into a page where the first viewport carries the promise, the proof, and the primary action together; every later section either supports the action or is cut; and no section survives the swap test unchanged (could it be pasted onto another product's site with zero edits - if yes, it is still a default). The domain preset in section 12 of the main skill and the fingerprint list in section 9 both apply; this workflow sequences them into an executable order.

### Preconditions

1. SUBJECT in one sentence, in concrete nouns: "a trip-planning tool for overnight ferries", not "a travel solution".
2. One primary action named: sign up, book, buy, or download. If the brief lists five goals, rank them and demote the rest (see [design-faq.md Q2](../faq/design-faq.md)).
3. Audience and arrival context: device mix, source (ad, search, referral), and what they already know about the subject.
4. Real content available: product name, the honest claim, and at least one verifiable proof artifact (a measured number, a screenshot of real output, a named quote, an integration list).
5. Constraints: stack (single HTML or framework), brand rules if any, WCAG 2.2 AA, deadline.
6. If the brief is only "make it beautiful", extract subject nouns from the product itself before designing (see [design-faq.md Q1](../faq/design-faq.md)).

### Decision tree

```text
START: brief received
 |
 +-- Subject and action known?
 |    no  -> extract from product nouns; state assumptions inline; one question max
 |    yes
 +-- Which conversion leads the page?
 |    "start using"   -> signup-led hero: the product's truth first, form or CTA near it
 |    "book a demo"   -> demo-led hero: what the call covers + calendar, sales motion
 |    "buy now"       -> price-led hero: price visible above the fold, links to WF3
 |    "read / get"    -> content-led hero: the artifact itself previewed (report, track, file)
 |
 +-- Proof exists?
 |    yes -> proof adjacent to each claim, never quarantined in a testimonial band
 |    no  -> the product itself is the proof: live demo block, real output, real data table
 |
 +-- Which objections must die before the visitor acts?
 |    price / time / trust / effort / fit -> each objection gets exactly one home in the map
 |
 +-- Real content volume?
      one screen worth -> single tall viewport, no scroll story
      3-5 sections     -> varied rhythm, one deliberate break-the-grid moment
      more             -> cut; landing pages convert on clarity, not volume
```

### Steps

#### Step 1 - FRAME

1. Write SUBJECT, AUDIENCE (device plus context), JOB (one action), TONE (three adjectives from the subject's world, never "modern, clean, minimal"), CONSTRAINTS - one line each, per section 1 of the main skill.
2. Name three real-world artifacts from the subject's domain whose material language the page borrows: a timetable, a spec sheet, a packing slip, a lab label, a tide table.
3. Write the honest claim: what the product does for whom, in one sentence a skeptic would accept without a footnote.
4. List the top five objections a visitor must have answered before they act, in their words, not the company's.

Verify: JOB is exactly one action; tone adjectives are not generic; the three artifacts are named and drawable; each objection maps to a planned section below.

#### Step 2 - TOKENS

1. Derive the palette from the subject's materials, not from a mood board of other websites. If a world matches, start from the filled sets in [tokens.md](../references/tokens.md) and adjust to the brand.
2. Pick one family, or two clearly distinct ones: a display face from the subject's world, a body face readable at 16px, a mono face only if the subject genuinely uses mono artifacts (code, manifests, coordinates).
3. Write the full token block on `:root`: color roles, fluid type steps, 4px-based space scale, three radii, elevation that varies by hierarchy, motion durations.
4. Dark mode redefines every color token and sets `color-scheme`; reduced-motion and forced-colors blocks are in place from the start.
5. Compute contrast: body text at least 4.5:1, large text and UI boundaries at least 3:1. Record the pairs and the ratios.

Verify: no raw hex outside the token block; both modes computed with numbers written down; accent is used for action and meaning only, never decoration.

#### Step 3 - LOGIC

1. Draft the section map, one line per section, in this order: promise plus action (viewport 1), proof adjacent to the promise, how it works (the product shown, not described), objections answered, action repeated, footer facts.
2. Mark the fold explicitly: what is visible at 1440px and at 375px with no scrolling. Promise, action, and one proof must sit inside both.
3. Give every objection exactly one home: price -> pricing section with real numbers; time -> "running locally in four commands" with the commands; trust -> named, checkable proof; effort -> the first-run path shown.
4. Fix the CTA rhythm: one primary action, repeated at each decision point, with an identical label throughout ("Start free" everywhere - never "Start", then "Get started", then "Try it").
5. Navigation stays minimal: logo, three to five links, skip-to-content link. No megamenu on a landing page.

Verify: promise, proof, and action are visible without scroll at both widths; exactly one h1; the CTA label is identical in nav, hero, and closing band; no section exists that serves neither an objection nor the action.

#### Step 4 - CRITIQUE

1. Run the fingerprint scan: [anti-default.md](../references/anti-default.md) tells F1-F10 and the ten patterns in section 9 of the main skill - checked against the plan, not only against markup.
2. Swap test each planned section: if it could move to another site unchanged, rework it from the subject's artifacts until it cannot.
3. Copy pass: no "Built for teams who...", no "Say goodbye to...", no unlock/seamless/elevate; every claim specific or cut (tells F9, F10).
4. Cut one planned section on purpose. The page must survive without it; if it cannot, the page was thin, not rich.

Verify: zero unmotivated fingerprint matches; the weakest section is rewritten or cut; every remaining claim is checkable by a skeptic.

#### Step 5 - CRAFT

1. Choose the one signature move, drawn from the three artifacts: an unusual type pairing, a data-driven visual, a tactile texture at 3-6% opacity, an unexpected layout axis.
2. Apply the restraint ratios: roughly 70% neutral surface, 20% ink and structure, 8% secondary, 2% accent - accent marks action or meaning, never decoration.
3. Vary the rhythm: alternate dense and airy sections, change alignment once with intent, and break the grid exactly once.
4. Replace every rounded marketing number ("10,000+ users", "99.9% uptime") with a specific, checkable figure and its context (F9), or delete it.

Verify: the signature move is nameable in one sentence; one accessory has been removed; the squint test shows a single winner in viewport 1.

#### Step 6 - BUILD

1. Semantic skeleton first: `header`, `main`, `section` elements with real `h2`s, `footer` with facts. Headings nest; they never skip levels for styling.
2. Reserve space for every image and embed (`width`/`height` or `aspect-ratio`) so the hero never shifts on load.
3. Make the LCP element obvious and fast: real text or a sized image, no blocking scripts ahead of it.
4. Wire states: every link and button carries hover, focus-visible, active, and disabled; any form follows section 5 of the main skill exactly.

```html
<main id="main">
  <section class="hero" aria-labelledby="claim">
    <h1 id="claim">Crossing plans that survive a tide table</h1>
    <p class="hero-proof">Median crossing-time error: 4 minutes across 1,923 checked sailings.</p>
    <a class="cta" href="/signup">Plan a crossing</a>
    <img src="timetable.webp" width="1200" height="760"
         alt="Timetable view comparing two overnight sailings and their arrival odds">
  </section>
  <section aria-labelledby="how">
    <h2 id="how">How a plan is built</h2>
    <p>Three steps, each shown with the actual product output, not an illustration of it.</p>
  </section>
</main>
```

5. Load honestly: at most two font files with `font-display: swap`, lazy-load below the fold, modern image formats, no library that exists for one effect.

Verify: 375px and 1440px render with no horizontal scroll; the LCP element is identified and lands under 2.5s on a mid-range phone; heading order is valid; the console is clean.

#### Step 7 - AUDIT

1. Run the checklist in section 10 of the main skill line by line; fix findings before continuing, not after delivery.
2. Re-check contrast for the pairs actually shipped, including the CTA on its real surface, in both modes.
3. Keyboard pass: skip link works, focus ring visible at every stop, nothing essential is hover-only, tab order matches reading order.
4. Reduced motion: the single orchestrated entrance collapses to an instant state with no loss of meaning.
5. Zoom: 200% reflows without loss; 400% produces no two-dimensional scrolling.
6. Squint test at both widths: one element wins in the first viewport, a second follows, the rest recede.

Verify: every checklist line is checked or consciously waived with a written reason; if a render tool exists, screenshots at 375px and 1440px were inspected and the console read.

#### Step 8 - SECURE and deliver

1. Run the Security Gate in [collestro-secure](../../collestro-secure/SKILL.md): form handling, external requests (pinned, SRI where supported), inline scripts, and any third-party embeds.
2. Deliver per section 13 of the main skill: the artifact first, then at most four lines - the one bold decision, the palette and type pairing in a phrase, assumptions made, what to tweak next.

Verify: gate passed or exceptions named in the delivery note; delivery is artifact plus four lines, no self-praise.

### Deliverables

- The page itself (single HTML or component file), tokens on `:root`, light and dark values complete.
- The section map with fold marks and objection homes, kept as a comment or handed off in the note.
- The contrast table: pair, ratio, verdict - both modes.
- The delivery note: four lines maximum, per section 13 of the main skill.

### Failure points

- The brief said "make it beautiful" and subject nouns were never extracted: the page drifts to the nearest default (F1, F6). Fix: FRAME steps 1-2 are not optional.
- Proof quarantined in a testimonial band at the bottom: claims read as unverified. Fix: move proof adjacent to each claim (F8).
- CTA drift: "Learn more", "Get started", and "Try free" all on one page. Fix: one action, one label, repeated.
- Hero image without dimensions: layout shift on load, CLS penalty. Fix: `width`/`height` before any styling.
- Every section centered with identical padding: the template rhythm tells (F7 and item 9 of section 9). Fix: alternate density and break the grid once.
- Five nav links each promising a different conversion. Fix: rank the goals; the page serves one.
- Rounded marketing numbers as the only data on the page (F9). Fix: specific numbers with context, or removal.
- Light-only delivery because dark mode "was not in the brief". Fix: the token block defines both modes from step 2 onward.

### Exit criteria

- Promise, proof, and the primary action are visible without scroll at 375px and 1440px.
- Every claim has adjacent, checkable proof or has been cut.
- No fingerprint from section 9 or F1-F10 matches by accident; every section fails the swap test in the good sense.
- All component states present; contrast computed in both modes; keyboard-complete with a visible focus ring.
- Security Gate passed; delivery note is four lines.
- A cold reader can state the product, the action, and one proof within ten seconds of landing.

### Reference shelf

- Domain preset: section 12 "Landing page" in [collestro-design.md](../../collestro-design/SKILL.md); screen baseline: e-commerce and marketing entries in [screen-specification-library.md](../templates/screen-specification-library.md).
- Laws to cite when defending cuts: [ux-laws.md](../laws/ux-laws.md) on Hick's law, serial position, and the aesthetic-usability effect.
- Copy and claim discipline: [design-faq.md](../faq/design-faq.md) section 8; de-default pass: the end of [anti-default.md](../references/anti-default.md).

---

## 2. Dashboard design (is anything wrong in three seconds)

**Target:** an operational or analytics dashboard. **Job:** a person opening it cold answers "is anything wrong?" within three seconds, then acts or moves on.

### Purpose

- Design the answer, not the data: status first, anomalies before averages, every number next to its comparison.
- Keep chrome quiet so the data is the loudest thing on screen; density is a feature here, decoration is not.
- Make every view reproducible and shareable: filters, ranges, and drill state live in the URL.

### Preconditions

1. The question the dashboard answers, in one sentence: "are shipments on time today", "is the fleet healthy", "are payments settling".
2. A metric inventory with semantics: name, unit, period, source, owner, and the threshold separating fine from not-fine.
3. Data reality: acceptable staleness, latency, refresh cadence, and the defined behavior when a source is down.
4. The two audiences and their verbs: responders (act now) and reviewers (explain later); the board may need a mode for each.
5. Environments: ops rooms (dark), laptops (light), a wall TV (large type, both modes).
6. If thresholds do not exist, propose them from the data's own history and mark them as derived - never invent alarming reds for drama.

### Decision tree

```text
START: metric inventory in hand
 |
 +-- What kind of question dominates?
 |    "anything broken now?"  -> status-first board: anomaly lane on top
 |    "how is it trending?"   -> trend-first board: chart row on top, deltas beside
 |    "why did it change?"    -> drill-first board: one large chart + breakdown panel
 |
 +-- Thresholds defined?
 |    yes -> status tokens map to them exactly, and the mapping is printed on the board
 |    no  -> derive from history (for example p95 of known-good weeks); label as derived
 |
 +-- Update cadence?
 |    push/realtime -> changes announced politely, focus never stolen, no full re-render
 |    manual        -> explicit refresh control + "updated 4 min ago" stamp near the data
 |
 +-- Audience density?
      responder, expert  -> dense grid, keyboard-first, saved views, bulk actions
      reviewer, occasional -> fewer panels, larger type, annotations welcome
```

### Steps

#### Step 1 - FRAME

1. Write the question, the audience verbs, and the three-second test in one line: "a cold reader, squinting, finds the worst thing in three seconds".
2. Classify every metric: lead (demands action now), lag (context), diagnostic (only useful when drilling).
3. Choose the reference world from the subject's domain: control-room consoles, flight status boards, financial tickers, hospital whiteboards - not other dashboards.

Verify: the question is one sentence; every metric carries a class; the three-second test is written where the reviewer will see it.

#### Step 2 - TOKENS

1. Status colors are semantic tokens (`--ok`, `--warn`, `--danger`) and every use pairs them with a text label and an icon - never color alone.
2. Numbers render in `--font-mono` or with `font-variant-numeric: tabular-nums`; decimal precision follows each metric's real meaning, not a uniform two places.
3. Chrome recedes: `--surface` for panels, `--line` for hairlines, `--ink-soft` for labels; the loudest token on screen must be data or status.
4. Dark mode is tuned for ops rooms: no pure black, surfaces separated by lightness steps, status hues lifted enough to survive low ambient light.

Verify: contrast computed for ink-on-surface and status-on-surface in both modes; a grayscale print still communicates status through labels and icons.

#### Step 3 - LOGIC

1. Lay out in zones: anomaly lane (what needs action) top-left, trend row (context) beside or beneath, detail area (drill-in) below. The anomaly lane wins the prime position.
2. Pair every number with a comparison: versus previous period, versus target, or versus sibling average. A number alone is not information.
3. Give every panel a state model: loading (skeleton matching final layout), stale ("updated 4 min ago" plus refresh), partial (some sources failed, named), offline (cached, banner), empty (a genuinely quiet day stated in words).
4. Serialize filters, time range, and drill state into the URL so a view can be shared and restored exactly.
5. For expert audiences: sorting, saved views, bulk actions, and keyboard shortcuts documented on-screen.

Verify: URL round-trip works (copy, open, identical view); every panel has loading/stale/partial/offline/empty defined; every number has a comparison.

#### Step 4 - CRITIQUE

1. Dashboard fingerprint scan: six identical KPI cards; pie charts for time series; gauges everywhere; red/green with no labels; decorative gradients on charts; vanity rounding ("99.9%").
2. Check each finding against section 9 of the main skill and [anti-default.md](../references/anti-default.md) F3/F6/F9; replace decoration with information.
3. Axis honesty: truncated y-axes that exaggerate, unexplained gaps (weekends), mixed time zones - fix or annotate each one.

Verify: no unmotivated match survives; every chart has labeled axes and units; the worst anomaly is findable without reading a single tooltip.

#### Step 5 - CRAFT

1. The signature move is the anomaly lane itself: a scannable strip that reads like a departure board - mono numerals, one row per incident, status label first.
2. Restraint: accent marks actionable status only. If everything is important, nothing is; cap simultaneous high-emphasis alerts at what fits one glance.
3. Density is the craft here: row height, alignment on the decimal, consistent units, one hairline family - polish the grid, never the cards.

Verify: the board still reads at six feet on a wall; the squint test puts the status column first and numbers second.

#### Step 6 - BUILD

1. Grid areas for zones, not floats; panels are `section` elements with `aria-labelledby`; the anomaly lane is an ordered list, one row per incident.
2. Charts: inline SVG with `role="img"`, a title, and a data-table alternative (visually hidden or an adjacent "view data" toggle).
3. Live updates: an `aria-live="polite"` region announces "3 new incidents"; never re-render the whole board under a reading user; preserve scroll and focus across refresh.

```html
<section class="anomaly-lane" aria-labelledby="lane-h">
  <h2 id="lane-h" class="visually-hidden">Incidents needing action</h2>
  <ol class="incident-rows">
    <li class="incident is-critical">
      <span class="dot" aria-hidden="true"></span>
      <span class="status-label">Critical</span>
      <span class="what">Payments failing - EU acquirer</span>
      <span class="num">312 events</span>
      <span class="delta">+288 vs last hour</span>
      <a class="drill" href="/incidents/4821">Open</a>
    </li>
  </ol>
  <p class="updated" role="status">Updated 12 seconds ago</p>
</section>
```

4. Numbers update in place with tabular numerals so digits do not jitter; deltas carry direction and unit ("+288 events", not "+288").

Verify: the three-second test passes with three different readers on data with a planted anomaly; a screen reader hears incidents as a list with status text; refresh does not move focus.

#### Step 7 - AUDIT

1. Run the main checklist (section 10) plus dashboard specifics: tabular numerals everywhere, zero layout shift on update, deltas include direction and unit.
2. Color-vision pass: deuteranopia simulation - status survives via labels; grayscale print test repeated.
3. Performance: the update cycle never blocks input; charts animate transform/opacity only; reduced-motion collapse verified.
4. Zero states: a quiet day renders as "No incidents in the last 24 hours" in words, not an empty box.

Verify: all gates re-checked end to end; the planted-anomaly test repeated after any styling change.

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)): exported views must not leak scope, drill links authorize server-side, no tokens or PII in URLs.
2. Deliver per section 13: the board plus the metric-semantics table and threshold provenance; note what was not verified (real data volume, wall display).

Verify: gate passed; the delivery note names the one bold decision and the unverified items.

### Deliverables

- The dashboard code with the token block, both modes.
- Metric table: name, unit, period, comparison, threshold, and provenance for each.
- State map per panel: loading, stale, partial, offline, empty.
- Contrast table plus the three-second test results (three readers, planted anomaly).

### Failure points

- Vanity metrics without comparisons: nobody can tell good from bad. Fix: pair every number or remove it.
- Color-only status: fails color-blind readers and grayscale print. Fix: label and icon always.
- Auto-refresh that resets scroll or steals focus. Fix: targeted DOM update plus a polite live region.
- Sparklines with no alternative: invisible to screen readers. Fix: data-table toggle or an adjacent text summary.
- Averages hiding incidents (mean latency, aggregate uptime). Fix: show the distribution or the worst-N.
- Time-zone drift: "today" differs between server and viewer. Fix: state the timezone on the board itself.
- Thresholds invented for drama. Fix: derive from history and print the provenance.
- A dense grid that breaks at 200% zoom. Fix: reflow contract tested at 200% and 400%.

### Exit criteria

- A cold reader answers "is anything wrong?" correctly within three seconds, in both modes.
- Every number has a comparison and a unit; every status has text, not just color.
- All panel states designed and reachable; the URL restores the exact view.
- Main checklist and Security Gate passed; unverified items named explicitly.

### Reference shelf

- Domain preset: section 12 "Dashboard" and "Admin or data tools" in [collestro-design.md](../../collestro-design/SKILL.md); baselines: operations and analytics entries in [screen-specification-library.md](../templates/screen-specification-library.md).
- States to design first: STATE-31 (old data), STATE-11 (offline), STATE-08 (no results) in [ui-state-encyclopedia-part-02.md](../references/ui-state-encyclopedia-part-02.md).
- Perception rules for the grid: [gestalt.md](../laws/gestalt.md) on proximity, common region, and the cue-strength ranking.
---

## 3. E-commerce product page and checkout

**Target:** the product detail page plus the checkout flow that follows it. **Job:** complete a purchase without doubt - image, price, and the primary action stay visible; every fee is known before the payment step.

### Purpose

- Keep the decision triangle (product image, price, add-to-cart) visible and stable through the whole product page, on every width.
- Remove doubt at each step of checkout: what it costs, when it arrives, how it comes back. Uncertainty, not price, is what abandons carts.
- Ship a checkout a guest can complete without an account, that survives slow networks, and that recovers from payment failure without losing the cart.

### Preconditions

1. Catalog data shape: variants (size, color, model), stock per variant, and which attributes actually change the price.
2. Shipping and returns reality: delivery estimate method, carrier cutoffs, the return window, and who pays return shipping.
3. Payment provider constraints: hosted fields or redirects, supported methods, 3DS behavior, and failure codes you will receive.
4. Tax and display rules for the markets served: inclusive or added at checkout, currency rounding.
5. Legal floor: required disclosures (address, terms link, invoice), unsubscribe-free but privacy-honest touchpoints.
6. Analytics baseline: where abandonment happens today, so the redesign can be measured.
7. If the store is single-product, this workflow still applies - the product page just gets the full viewport, and checkout becomes one page.

### Decision tree

```text
START: purchase flow in scope
 |
 +-- How complex is selection?
 |    one variant       -> price + CTA fixed in the buy box
 |    few variants      -> segmented control, price updates on pick, stock per pick
 |    many variants     -> picker page + deep link back with price and stock preserved
 |
 +-- Checkout length?
 |    simple physical goods -> one page, sections stacked, order summary sticky
 |    regulated or B2B      -> stepped flow, each step one decision, progress honest
 |
 +-- Guest or account?
 |    guest first, account offered after purchase ("save these details?")
 |
 +-- Express wallets available (Apple Pay, Google Pay, Link)?
 |    yes -> express button above manual card entry, but never replaces it
 |    no  -> manual entry first-class, autofill-complete
 |
 +-- Where do trust cues go?
      payment step: security line, total breakdown, returns reminder
      product page: stock honesty, delivery estimate, returns window
```

### Steps

#### Step 1 - FRAME

1. Write the job as the buyer experiences it: "understand the product, trust the price, and pay in under two minutes without a surprise".
2. Audience: mobile-heavy by default; assume one-handed browsing on a commute and desktop completion at a desk - the cart must travel between both.
3. List the real anxieties for this category: fit (apparel), compatibility (electronics), dosage or interaction (health), authenticity (collectibles). Each one names the content the page owes the buyer.
4. Note the constraints: legal copy, marketplace rules, brand price-display rules (psychological pricing or honest rounding).

Verify: the category anxieties are written and each maps to planned content; the flow works for a guest from an ad click on a phone.

#### Step 2 - TOKENS

1. Trust palette: high ink contrast, a single accent for actions, status colors for stock and delivery states - never a sale-red that collides with error-red.
2. Price typography: tabular numerals everywhere money appears; the current price is the largest numeric on the page; the compare-at price is strikethrough at 60-70% opacity, still readable.
3. Spacing discipline: the buy box is a dense cluster (price, CTA, stock) with proximity doing the grouping; the gallery breathes.
4. Dark mode defined for both product imagery and checkout forms: images keep their own surfaces; form fields follow `color-scheme`.

Verify: contrast computed for price-on-surface, CTA pair, and form ink in both modes; sale and error colors are distinguishable in grayscale.

#### Step 3 - LOGIC

1. Product page anatomy: gallery (swipeable, zoom on tap, all imagery alt-texted), buy box (price, variants, stock, CTA, delivery estimate), content (specs, materials, care), social proof near the decision, returns and shipping in the buy box, not buried in a footer tab.
2. Sticky mobile buy bar: price and CTA pinned to the bottom edge with `env(safe-area-inset-bottom)`; it appears after the hero buy box scrolls away.
3. Checkout step map: contact -> shipping -> payment -> review -> done. Each step: one decision, minimal fields, errors preserving input.
4. Address block uses correct `autocomplete` tokens (`given-name`, `street-address`, `postal-code`), `inputmode` for numbers, and a manual-entry escape from any address autocomplete widget.
5. Order summary is always visible (sticky on desktop, collapsible-but-open on mobile); totals update in place, never jump.
6. Stock honesty: out-of-variants are selectable-but-marked or disabled-with-reason; "2 left" only when true from live data.

Verify: guest checkout reaches confirmation with zero account walls; every fee appears before the payment step; the back button never loses a filled cart.

#### Step 4 - CRITIQUE

1. Dark-pattern scan, ranked by trust damage: fake urgency countdowns, pre-checked add-ons, hidden fees revealed at payment, unsubscribe-hostile coupons, "only 1 left" theater.
2. Template scan against [anti-default.md](../references/anti-default.md): star-only ratings with no review text, badge walls, three identical "why shop with us" cards (F3), trust badges as decoration rather than as verifiable policies.
3. Fees audit: shipping, taxes, and duties appear with a real estimate on the product page or at cart - never as a surprise line at the payment step.

Verify: no dark pattern survives; every trust element is verifiable (a policy, a number, a name) rather than decorative; fee surprise eliminated.

#### Step 5 - CRAFT

1. Signature move: the honesty line - one specific sentence per product answering the category's real anxiety ("Fits true to size; 41% order their usual", "Works with 2019+ firmware only").
2. Real imagery logic: if photography is weak, lead with spec typography, material close-ups, or a size chart rendered as data - never a stock gradient (section 14, item 7).
3. Microcopy carries the load: buttons say what happens ("Pay 43.20 EUR", "Add to cart - ships Thursday"), errors say the fix ("Card expired 03/24 - try another").

Verify: the signature line exists per product and is checkable; CTA labels carry real numbers where available; no button just says "Submit".

#### Step 6 - BUILD

1. Variant picker markup that announces stock and price changes politely and moves focus nowhere on selection.
2. The sticky buy bar and the summary bar are `position: sticky` with safe-area padding; totals are `aria-live="polite"` off unless a total actually changes.
3. Double-submit protection: the pay button becomes a busy state with the amount retained, and the request carries an idempotency key.

```html
<fieldset class="variants">
  <legend>Size</legend>
  <div class="size-grid" role="radiogroup" aria-label="Size">
    <button role="radio" aria-checked="true"  data-stock="ok">M</button>
    <button role="radio" aria-checked="false" data-stock="low">L</button>
    <button role="radio" aria-checked="false" disabled
            title="Sold out - notify me">XL</button>
  </div>
  <p class="stock-line" role="status">Size L: 2 left - ships Thursday</p>
</fieldset>
<div class="buy-box">
  <p class="price"><strong>43.20 EUR</strong> <s>52.00 EUR</s></p>
  <button class="cta">Add to cart - ships Thursday</button>
</div>
```

4. Payment fields: provider-hosted iframes where possible; card `inputmode="numeric"` with server-side validation; autocomplete tokens on every manual field.

Verify: keyboard-complete purchase at 375px; variants announce changes; slow-3G test shows skeletons matching final layout and no silent total change; 3DS redirect returns to the same step with input intact.

#### Step 7 - AUDIT

1. Run the main checklist (section 10) plus commerce specifics: totals stable, prices tabular, gallery keyboard-operable, reviews readable by screen reader (rating in text, not stars-as-image-only).
2. Error paths: wrong card number, expired card, shipping address rejected, stock sold out mid-checkout - each has a designed state with recovery (STATE-05, STATE-18 in the encyclopedia).
3. Zoom and reflow: 200% keeps the buy box functional; 400% shows no clipped totals.
4. The full guest purchase walked on a real phone: ad click -> product -> checkout -> confirmation, timing each step.

Verify: all payment-failure states demonstrated; guest flow timed under target on a mid phone; checklist passed in both modes.

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)): no card data touches your DOM or logs beyond provider fields; checkout origin isolated; success pages not cacheable; no PII in URLs.
2. Deliver per section 13: flow + pages, the fee-transparency table (what shows where), and the state map for payment failures.

Verify: gate passed; delivery note names the honesty-line decision and any untested payment methods.

### Deliverables

- Product page and checkout code, token block, both modes.
- Fee-transparency map: which fee appears on which screen and when it first becomes visible.
- State map: payment failure, stock-out mid-flow, address rejection, timeout, guest-return-to-cart.
- Contrast table and the timed guest purchase walkthrough.

### Failure points

- Total changes silently between steps (tax added late): the classic abandonment cause. Fix: show the real estimate from the product page.
- Variant out-of-stock yet selectable, failing at payment. Fix: stock state per variant, surfaced at selection.
- Address autocomplete fighting manual entry with no escape. Fix: "enter address manually" always one click away.
- Cart lost on back navigation or session expiry. Fix: cart persisted server-side, STATE-13/STATE-14 patterns.
- Coupon field placed mid-checkout: buyers leave to search coupons and never return. Fix: coupon at cart, or auto-apply with a visible line.
- Guest checkout hidden behind small print. Fix: guest is the default path; account is offered after purchase.
- Trust badges as decoration instead of verifiable policy text. Fix: replace with the actual returns window and carrier.
- Reviews as star images with no text alternative. Fix: rating in text plus real review excerpts near the decision.
- Sticky bar covering the last row of the page. Fix: bottom padding on the scroll container equal to bar height plus safe area.

### Exit criteria

- A guest completes purchase on a phone without an account, under two minutes, on a throttled network.
- Every fee is visible before the payment step; totals never change silently.
- All failure states designed and demoed: payment, stock-out, address, timeout.
- Image, price, and primary action visible together at 375px throughout the product page.
- Checklist and Security Gate passed; unverified payment methods named in the delivery note.

### Reference shelf

- Domain preset: section 12 "E-commerce" in [collestro-design.md](../../collestro-design/SKILL.md); baselines: "E-commerce - Product detail", "Cart", "Checkout" in [screen-specification-library.md](../templates/screen-specification-library.md).
- States: STATE-18 (timeout), STATE-05 (error), STATE-13 (session expired), STATE-14 (unsaved changes) in [ui-state-encyclopedia-part-04.md](../references/ui-state-encyclopedia-part-04.md).
- Laws to defend the flow: [ux-laws.md](../laws/ux-laws.md) on Jakob's law (checkout familiarity), Hick's law (field count), peak-end rule (confirmation moment).

---

## 4. Onboarding flow (first value under two minutes)

**Target:** the first-run experience of a product, from landing on the empty state to the first real outcome. **Job:** a cold user reaches their first moment of value in under two minutes, without a support ticket.

### Purpose

- Engineer the shortest honest path to the activation event - the first time the product does the thing it was bought for.
- Defer everything that is not the activation event: naming workspaces, inviting teammates, profile photos, notification preferences.
- Make the flow resumable and skippable: refresh, back button, and abandonment must not cost progress.

### Preconditions

1. The activation event defined precisely and countable: "first invoice sent", "first board with 3 cards", "first query under 500ms returned". If it cannot be measured, it cannot be designed for.
2. What the product genuinely needs before value: an account (email? password? none?), data (sample, import, or manual), configuration (usually none).
3. Platform: web, mobile, or desktop; whether an install gate exists.
4. The realistic content for sample data: a seed dataset that looks like the customer's world, not lorem rows.
5. Analytics on current drop-off, if the product already exists; else a stated assumption of where users stall.
6. A definition of "done" for the flow: the screen the user lands on after first value, already useful.

### Decision tree

```text
START: activation event named
 |
 +-- Does value need data before anything works?
 |    no  -> straight to the core action; signup deferred or minimal
 |    yes -> can sample data deliver the first value?
 |            yes -> seed sample on first run; import offered as the second step
 |            no  -> import first (CSV, connector), one screen, with a live preview
 |
 +-- Does signup block the core action?
 |    no  -> action first, save requires account at the end ("save your work?")
 |    yes -> minimal signup: email + password or SSO, nothing else
 |
 +-- Does the product need configuration before value?
 |    no  -> smart defaults everywhere; settings exist in the product, not the flow
 |    yes -> exactly one config screen, defaults preselected, skippable
 |
 +-- Is the flow resumable?
      yes -> state survives refresh and close; a returning user never sees step 1 again
      no  -> fix this before styling anything
```

### Steps

#### Step 1 - FRAME

1. Write the activation event as a user sentence: "I sent my first invoice and saw what it looks like when a client opens it."
2. Time-budget the flow: 120 seconds cold, allocated per step (signup 20s, seed 15s, core action 60s, result 25s).
3. List what is explicitly deferred: invites, workspace naming, integrations, billing, profile. Deferred means a later empty state offers it, not that it is forgotten.
4. Reference world: museum wayfinding, recipe cards, flight safety cards - instructions that work at a glance under stress.

Verify: the activation event is measurable; the 120-second budget is allocated; the deferred list is written and each deferral has a future home.

#### Step 2 - TOKENS

1. Calm and encouraging: high ink contrast, one accent for the primary path, progress green that is a color-plus-check state, never confetti.
2. Motion budget: one orchestrated welcome (400ms, ease-out), feedback micro-motions at 120-220ms; celebration is a state change, not an animation festival (F7).
3. Empty-state tokens: the sample-data surface must be visually distinct from real data - a subtle "sample" tag token, so nobody confuses seeded rows with their own.
4. Dark mode from the start; onboarding is the first impression and half of it happens at night.

Verify: contrast computed; the celebration is a state, not a parade; sample-data tagging is a token, not a per-screen hack.

#### Step 3 - LOGIC

1. Step map with skips: every step has a skip that still lands somewhere useful; skipping setup lands in the product with sample data and a task list.
2. Progress model: a checklist the user controls ("Connect data - done", "Send first invoice", "Invite a teammate - optional"), not a fake wizard progress bar counting optional steps.
3. State machine for the flow itself: `arrived -> working -> first-value -> saved|abandoned`, with resume state persisted; every screen renders correctly for every state including "returned after a week".
4. Empty states prepared for everything the core action touches: first project, first query, first report - each says what belongs here plus the action (STATE-01).
5. Back and refresh: URL carries the step (`/onboarding/2`); form input survives; nothing double-fires on re-entry.

Verify: skip-everything path lands in a useful product; refresh mid-flow restores exactly; the checklist counts only real completed units.

#### Step 4 - CRITIQUE

1. Anti-pattern scan: mandatory seven-step wizards; tutorial carousels before the product; email verification gating first value; confetti plus autoplay video plus tooltip tour stacked on one screen; progress bars that lie.
2. Fingerprint check: decorative motion on every step (F7), icon-in-circle step markers (F5), stock copy on the welcome screen (F10) - "Say goodbye to spreadsheets" is a tell, replace with what actually happens first.
3. Honest-progression audit: would the checklist still make sense if the user did everything in a different order? If not, it is a wizard in costume.

Verify: no gated value behind verification loops; no stacked modal tour; the checklist survives reordering.

#### Step 5 - CRAFT

1. Signature move: the "first result" moment - the screen where the user sees their own data doing the thing. Design it as the product's front door, not a success modal: real output, centered, with the next two obvious actions beside it.
2. Restraint: the welcome screen is one sentence, one action, one thumbnail of truth. Remove the hero illustration if it does not teach something.
3. Human fingerprint: the sample data uses the domain's real vocabulary and edge cases (a customer named with a 38-character name, a price with cents, a timezone edge) so the first impression doubles as documentation.

Verify: the first-result screen exists and is distinct from a generic success toast; sample data would teach a domain stranger something real.

#### Step 6 - BUILD

1. The checklist is a real list with states, not a decorative stepper; each item links to its task and shows honest completion.
2. Seed logic idempotent: a refresh mid-seed never duplicates rows; seed data is clearly tagged.
3. Resume: step and input state persist; returning users see "Welcome back - you were sending your first invoice".

```html
<ol class="tasklist" aria-label="Getting started">
  <li class="done"><span class="check" aria-hidden="true"></span>
    <span>Explore the sample ledger</span></li>
  <li class="current"><a href="/invoices/new">Send your first invoice</a>
    <span class="hint">About 3 minutes with the seeded client</span></li>
  <li class="optional"><a href="/invite">Invite a teammate</a>
    <span class="hint">Optional - the product works alone</span></li>
</ol>
<p class="resume" role="status">Welcome back - your draft from Tuesday is saved.</p>
```

4. The core action is reachable from every onboarding screen in one click; the tour, if any, never overlays the input being explained.

Verify: cold-start timing on a throttled connection lands under 120 seconds; every step skippable; resume works across a closed browser; no modal traps the core action.

#### Step 7 - AUDIT

1. Main checklist (section 10) plus onboarding specifics: skip paths exercised, sample data tagged, first-value screen reachable by keyboard alone.
2. Screen reader walk of the whole flow: step changes announced (heading changes, focus moves), checklist items meaningful out of context.
3. The abandonment test: bail at every step, return a day later, verify nothing was lost and nothing double-fired.
4. Reduced motion: celebration collapses to a state change; the welcome entrance collapses to an instant render.

Verify: all paths demonstrated, including the weird ones (skip everything, do step 3 before step 1, refresh mid-seed).

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)): no PII prefilled from referrers, sample data synthetic, signup rate-limited with honest messaging, no tokens in URLs.
2. Deliver per section 13: the flow, the activation-event definition, the deferral map (what was moved where), and the timing measurements.

Verify: gate passed; delivery note names the first-result decision and the measured cold-start time.

### Deliverables

- The onboarding flow code with tokens, both modes.
- The activation-event definition and the step map with time budget and skips.
- The deferral map: deferred items and the later screens that offer them.
- Cold-start timing results and the abandonment/resume test log.

### Failure points

- Email verification gates first value: the user does the work, then waits at a mailbox. Fix: verify at save-time, not at value-time.
- Workspace naming and team invites before any value. Fix: defer to a later empty state (STATE-01 with action).
- Progress bar counts optional steps, so it stalls at 80% when the user is done. Fix: checklist with honest units.
- Sample data indistinguishable from real data. Fix: the sample tag token, used everywhere seeded.
- Tutorial modal overlays the actual input. Fix: inline hints beside fields; the product itself is the tutorial.
- No resume: a refresh restarts the flow. Fix: state machine with persistence, tested with close-and-return.
- Confetti and autoplay celebration with no way past. Fix: celebration is a state; reduced-motion honored.
- The first-value screen is a dead end ("You did it!" and nothing else). Fix: two obvious next actions beside the real output.

### Exit criteria

- Median cold user reaches the activation event under 120 seconds on a throttled connection.
- Every step skippable; skip always lands somewhere useful; nothing lost on refresh or back.
- The first-result screen shows the user's own output with two next actions.
- Checklist counts real units; sample data tagged; dark mode complete.
- Checklist and Security Gate passed; timing and abandonment tests logged.

### Reference shelf

- Domain preset: section 12 "SaaS onboarding" in [collestro-design.md](../../collestro-design/SKILL.md); baselines: onboarding and empty-state entries in [screen-specification-library.md](../templates/screen-specification-library.md).
- States: STATE-01 (empty), STATE-24 (first-time user), STATE-25 (completion), STATE-36 (deferred deep link) in [ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) and part 06.
- Laws: [ux-laws.md](../laws/ux-laws.md) on the goal-gradient effect (visible progress), Zeigarnik effect (resume), and Doherty threshold (instant first response).
---

## 5. Form-heavy fintech and health screen

**Target:** data-entry and decision screens where the stakes are money or health: applications, KYC, intake, claims, consent, payment setup. **Job:** a cautious user completes an consequential form correctly, understands what they agreed to, and trusts the result.

### Purpose

- Make clarity and trust win over novelty: plain language, explicit confirmation of consequential actions, privacy cues where data is sensitive.
- Design the error surface first - validation, recovery, session loss, and review - because in this domain the error path is the product.
- Keep every consequential action reversible or explicitly confirmed, with the consequence stated in the user's words.

### Preconditions

1. The consequence model: for each field and action, what happens if it is wrong (a mis-typed IBAN, a missed medication, a wrong beneficiary) - ranked by irreversibility.
2. Regulatory context in one page: which notices are required, what must be retained, which language is mandated, where consent must be explicit.
3. Backend error taxonomy: the actual error codes and messages the server returns, so client copy can be written against reality.
4. Data sensitivity map: which fields are PII, health, or financial, and where privacy cues are mandatory.
5. Draft-persistence policy: what may be saved, where, for how long, and what must never persist (never credentials or full health records in local storage).
6. Session realities: idle timeout length, re-authentication triggers, and what a mid-form expiry must preserve.
7. Help resources: the real support channel, its hours, and the response-time promise you may legally print.
8. If no regulatory page exists, ask for one line: "which jurisdiction's rules apply" - it changes consent copy, retention cues, and the review step.

### Decision tree

```text
START: consequence model in hand
 |
 +-- How irreversible is the action at the end?
 |    editable later      -> inline confirmation + success with "change" link
 |    hard to reverse     -> review step: values shown back, edit links per section
 |    truly irreversible  -> review step + explicit confirmation restating the
 |                           consequence; typed confirmation only when a wrong
 |                           submission harms the user (rare; prefer review)
 |
 +-- Where does data come from?
 |    user types it       -> full validation ladder (Q51)
 |    prefilled from source-> show source ("from your bank, 12 Mar"), allow edit
 |    imported (CSV/scan)  -> verification screen, diffs highlighted, one pass
 |
 +-- How sensitive is the data?
 |    ordinary PII        -> privacy cue on the section ("why we ask")
 |    health / financial  -> privacy cue per field + retention line + masked
 |                           display of stored values (IBAN: ****4821)
 |
 +-- Session risk?
      long form + idle timeout -> warning at T-2min, extend button, draft saved
```

### Steps

#### Step 1 - FRAME

1. Write the user's stake in one sentence: "if I get one field wrong, my claim is denied" - the tone follows from it.
2. Map every field to the data model and classify: identity, financial, health, preference. The class decides validation strictness and privacy cues.
3. Decide who reads the values back: the user (review step), a reviewer, an automated system - the review step's design follows.
4. Reference world: the subject's own paperwork - a bank application form, a lab requisition, an insurance policy schedule. Paper forms solved chunking and review decades ago; borrow the structure, not the beige.

Verify: every field classified; the consequence sentence written; the reference artifacts named.

#### Step 2 - TOKENS

1. Use the clinical or ledger world from [tokens.md](../references/tokens.md): cool white or warm paper surfaces, high ink contrast, near-square radii - trust reads as precision.
2. Status tokens are distinct and always carry text: `--danger` (must fix), `--warn` (check before continuing), `--ok` (validated). A green checkmark alone is never a success state (Q72).
3. Money and identifiers render in the mono/tabular voice; masked values (****4821) get their own token treatment so real vs masked is always visible.
4. Dark mode complete; forms in dark mode are the most common half-done retrofit (`color-scheme` set, fields themed, Q103).

Verify: contrast computed for field ink, hint text, error text, and borders in both modes; the three status levels distinguishable in grayscale with labels.

#### Step 3 - LOGIC

1. Chunk by the user's mental units, not the database schema: "About you", "Income", "Consents" - with the section count honest (7 sections is fine; 40 fields on one page is not).
2. Validation ladder: validate on blur, then on change after the first error, never on first keystroke; errors adjacent to the field, wired with `aria-describedby`; a summary with links on submit (Q52).
3. Smart defaults from verified sources only: prefill from the bank feed shows source and date; never prefill a field the user must legally confirm by typing.
4. The review step shows every value back with edit links per section, computed totals, and the plain-language consequence line above the confirm button.
5. Draft model: autosave to the server per section; expiry warning at two minutes out with an extend action; nothing sensitive in local storage.
6. Privacy cues: one line per sensitive field or group - "We ask because... visible to... deleted when...". Written in plain language, linked to the policy, never a modal.

Verify: a user can complete the form keyboard-only; drafts survive refresh and session expiry; every value is reviewable before the consequential action; every sensitive field carries its cue.

#### Step 4 - CRITIQUE

1. Anti-pattern scan: placeholder-as-label; hostile on-keystroke validation; green-checkmark spam on untouched fields; security theater (password rules with no stated reason); legal walls of text above the confirm button; inline labels that vanish on input.
2. Language pass: no jargon without a plain-language inline definition ("Beneficiary - the person or charity who receives the payout"); numbers with units; dates unambiguous (spell the month or use the locale's explicit format).
3. Fingerprint check: identical card grid of "why it's safe" badges (F3), stock trust icons, decorative motion on validation (F7) - replace with specific, verifiable statements.

Verify: no anti-pattern survives; every error message states what happened and the fix; jargon is defined inline where it must appear.

#### Step 5 - CRAFT

1. Signature move: the plain-language consequence line - one sentence above each consequential control restating what it does ("This schedules 12 monthly transfers of 200 EUR starting 1 May").
2. Numbers are craft here: money in tabular numerals with the currency outside the digits, rates to the precision that matters, totals computed visibly ("12 x 200.00 EUR").
3. Restraint: this is the least decorative surface in the product; accent only marks the primary action and the focus ring. Trust comes from precision, not badges.

Verify: the consequence line exists for every irreversible or scheduled action; every number carries a unit and a real precision; the screen would survive a compliance read-aloud.

#### Step 6 - BUILD

1. Field anatomy as a component: visible label, hint, input, error slot - hint and error joined to the input with `aria-describedby`, error also mirrored in the submit summary.
2. Money input: `inputmode="decimal"`, currency displayed outside the field, thousand separators display-side only, server-side parsing as truth.
3. Idle timeout: warn at T-2min in a non-blocking banner with Extend; on expiry, preserve the draft server-side and require re-auth without data loss (STATE-13, STATE-43).

```html
<div class="field">
  <label for="iban">IBAN</label>
  <p class="hint" id="iban-hint">Found on your bank statement. Example: DE89 3704 ...</p>
  <input id="iban" name="iban" inputmode="text" autocomplete="off"
         aria-describedby="iban-hint iban-error" required>
  <p class="error" id="iban-error" hidden>
    That IBAN fails the checksum. Check the two check digits after the country code.
  </p>
</div>
<p class="consequence">This schedules 12 monthly transfers of 200.00 EUR starting 1 May.
You can cancel any transfer up to 24h before it runs.</p>
```

4. Confirm button carries the consequence or the amount ("Confirm standing order - 200.00 EUR monthly"); double-submit protection with a busy state; success screen restates what was set up and the first change/cancel path.

Verify: screen reader announces hint and error association; paste works everywhere (no clipboard blocking, 3.3.8); expiry preserves the draft; the busy state prevents double submission.

#### Step 7 - AUDIT

1. Main checklist (section 10) plus domain specifics: every field's `autocomplete` token correct; errors reachable in the DOM order; masked values stable across modes.
2. Full keyboard walk including the review step and the confirm; then a screen reader pass listening for the consequence lines.
3. The failure tour: wrong IBAN, expired session mid-form, server 500 on submit, duplicate click on confirm - each state designed and demonstrated.
4. Text-spacing tolerance (1.4.12): increase line, letter, and paragraph spacing - nothing clips or overlaps.

Verify: failure tour clean; both modes audited; no clipped text at 200% zoom; checklist passed.

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)): client validation never replaces server validation; no sensitive values in local storage or URLs; CSRF on submit; logging excludes field values.
2. Deliver per section 13: the flow, the consequence-line inventory, the privacy-cue map, and the draft-persistence policy actually implemented.

Verify: gate passed; delivery note names the review-step decision and any compliance copy still awaiting legal sign-off.

### Deliverables

- The screen and flow code, token block, both modes.
- Consequence-line inventory: every consequential action and its plain-language line.
- Privacy-cue map: field, cue text, retention note.
- Draft-persistence and session-expiry behavior, as implemented and tested.
- Failure-tour log: wrong input, expiry, server error, double submit.

### Failure points

- Validation on first keystroke: hostile, and it lies (valid prefixes flagged invalid). Fix: blur, then change-after-error.
- Errors as color or icon only, screen reader silent. Fix: text adjacent, `aria-describedby`, submit summary with links.
- Review step skipped "because the form is short". Fix: the review step is where typos die; ship it for anything consequential.
- Draft saved to local storage including sensitive fields. Fix: server-side drafts, storage only for non-sensitive progress markers.
- Re-auth wipes the form. Fix: preserve server-side draft through the re-auth round trip.
- Session timeout with no warning. Fix: warn at T-2min, extend action, draft preserved.
- Jargon without definition ("beneficiary", "member ID"). Fix: inline plain-language definitions.
- Autofocus that yanks scroll to the top field on mobile. Fix: no autofocus on page load; focus moves only after intentional actions.
- Green checks on untouched fields implying the server verified them. Fix: checkmarks only after real validation, labeled as such.

### Exit criteria

- Keyboard-only completion of the full flow, including review and confirm.
- Every error says what happened and how to fix it, adjacent to its field, wired for assistive tech.
- Every consequential action has a plain-language consequence line and a review step.
- Draft survives refresh, back navigation, and session expiry; nothing sensitive persists client-side.
- Privacy cue on every sensitive field; retention stated where data persists.
- Checklist and Security Gate passed; compliance copy sign-off status named.

### Reference shelf

- Domain preset: section 12 "Forms-heavy, fintech, health" and "Auth screens" in [collestro-design.md](../../collestro-design/SKILL.md); baselines: KYC, intake, and consent entries in [screen-specification-library.md](../templates/screen-specification-library.md).
- States: STATE-09 (validation), STATE-33 (multi-step form), STATE-13 (session expired), STATE-43 (idle timeout warning) in [ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) and part 07.
- WCAG specifics: [accessibility.md](../laws/accessibility.md) SC 3.3.7 (redundant entry) and 3.3.8 (accessible authentication); FAQ section 5 for the validation ladder.
- Token worlds: World 2 (ledger) and World 3 (clinical) in [tokens.md](../references/tokens.md).

---

## 6. Mobile app screen with platform conventions

**Target:** one screen (or one flow) inside a native or cross-platform mobile app. **Job:** honor the platform's conventions so the screen feels native, keep the primary action in the thumb zone, and give every gesture a visible alternative.

### Purpose

- Ship a screen a platform user would call "native": the OS's navigation model, component vocabulary, dynamic type, and back behavior - respected unless the brand deliberately overrides, with the override documented.
- Design for one hand, interruptions, and platform accessibility (VoiceOver, TalkBack) from the first build, not as a port.
- Make gestures additive: everything a gesture does, a visible control can do too.

### Preconditions

1. Platform and version floor: iOS 16+/Android 13+ changes what conventions you may assume (dynamic type ranges, gesture nav, permission APIs).
2. The navigation model already in the app: stack, tabs, drawer; this screen must join it, not fight it.
3. Component reality: native components available (SwiftUI/UIKit, Compose/Views) versus a cross-platform toolkit - which parts may look custom and which must stay stock.
4. Interruption model: what happens on a call banner, permission dialog, or app switch mid-flow; state preservation expectations.
5. Orientation and device range: smallest supported phone through tablet, safe areas (notch, home indicator) as hard constraints.
6. Gesture policy: which gestures the app already uses; the alternative-control rule applies to each.
7. If the screen is a web view in a native shell, run this workflow for the chrome plus workflow 5 or 1 for the content, and note the seam in the handoff.

### Decision tree

```text
START: screen and platform known
 |
 +-- Where does the screen sit in navigation?
 |    top of a stack    -> large title / app bar with back, consistent with app
 |    inside tabs       -> tab stays visible; this screen never hides it
 |    modal task        -> explicit done/cancel, Esc-equivalent, no orphan back
 |
 +-- How frequent is the primary action?
 |    every session     -> bottom bar / FAB / sticky bottom button (thumb zone)
 |    rare              -> top-right or inline where context puts it
 |
 +-- Does the screen need OS data or hardware (camera, contacts, notifications)?
 |    yes -> primer screen before the OS prompt (STATE-37), denial path designed
 |    no  -> proceed
 |
 +-- Platform convention vs brand override?
      convention exists -> use it (HIG / Material 3 component names in the spec)
      brand override    -> document what and why; accessibility still wins
```

### Steps

#### Step 1 - FRAME

1. Write the context line: one-handed, on a train, mid-task, interruptions expected - mobile FRAME differs from web FRAME on device and stress, not on job.
2. List the platform conventions this screen touches: navigation bar style, back affordance, toolbar placement, sheets vs full modals, system haptics, dynamic type.
3. Name the reference world honestly: the platform's own system apps (Messages, Clock, Camera) - Jakob's law is strongest inside the OS ([ux-laws.md](../laws/ux-laws.md)).
4. Write the interruption contract: state survives a banner, a permission prompt, and an app switch.

Verify: conventions list is per-element; the interruption contract is written; the screen's job fits one sentence.

#### Step 2 - TOKENS

1. Platform tokens first: system dynamic type styles (Body, Title, Caption) rather than fixed pt sizes; system spacing grids; platform elevation/shadow rules (Material) or blur/depth rules (iOS).
2. Brand tokens map onto platform roles: brand accent into the platform accent role, surfaces into `secondarySystemBackground`-equivalents - so the OS dark mode and high-contrast settings flow through.
3. Motion: platform durations and curves (spring on iOS, emphasized easing on Material) unless `prefers-reduced-motion`/OS reduce-motion says otherwise; the OS setting must collapse your animations.
4. Both appearances from token day one; test with the OS forced dark and increased-contrast modes, not just a design toggle.

Verify: no hardcoded pt sizes where dynamic type applies; dark and increased-contrast verified via OS settings; reduced-motion collapse proven.

#### Step 3 - LOGIC

1. Screen anatomy in platform terms: nav title, content, bottom action area - mapped to named platform components, with deviations listed explicitly.
2. State map per screen: loading (skeleton or platform spinner with context), empty (what belongs here + action, STATE-01), error (retry, offline cached, STATE-11), stale (pull-to-refresh plus timestamp, STATE-45).
3. Back behavior per platform: edge swipe (iOS) and gesture nav (Android) both work; the screen never creates a custom back that fights the system one.
4. Permission primers precede OS prompts: why the screen needs the camera, what happens on denial, and the settings deep link (STATE-37).
5. Gesture inventory with alternatives: swipe-to-delete paired with an edit-menu delete; pull-to-refresh paired with a refresh control; long-press paired with a visible "more" affordance.
6. Thumb-zone map: primary action bottom (sticky bar or bottom tab action), destructive actions out of the arc, no double-tap-only paths.

Verify: anatomy uses named platform components; every gesture has a control alternative; permission denial path designed; state map covers the OS interruptions.

#### Step 4 - CRITIQUE

1. Web-in-mobile scan: 8pt-but-tiny targets, hover-dependent UI, underline-blue links everywhere, browser-style back buttons, centered everything, modals stacked on modals.
2. Platform-mixing scan: Material FAB on an iOS screen, iOS large-title on Android, mixed icon sets (SF Symbols beside Material icons), custom pull-to-refresh that ignores the OS one.
3. Anti-default check: identical card grids (F3), decorative motion per section (F7), emoji as icons (item 7 of section 9) - platform chrome is quiet, the content is loud.

Verify: no platform mixing survives; targets meet 44pt/48dp with spacing; no essential behavior is hover- or double-tap-only.

#### Step 5 - CRAFT

1. Signature move within platform vocabulary: one distinctive but native-feeling element - a custom chart in the platform's own surface style, a domain-specific list row anatomy, a tactile haptic on the key confirmation.
2. Haptics as craft, not garnish: success, warning, and selection have distinct patterns, used consistently, never on every tap.
3. Restraint: the OS already provides chrome; the screen's personality lives in content typography and one custom element, not in re-skinned system controls.

Verify: the signature element is nameable and uses platform primitives underneath; haptic vocabulary has three meanings, documented.

#### Step 6 - BUILD

1. Build with the platform's accessibility primitives wired from the start: labels, traits, groups, and announcement order - retrofitting accessibility onto a mobile screen costs more than building with it.
2. Dynamic type at the largest accessibility sizes must not clip: test the screen at the top setting; rows wrap, action bars grow, nothing truncates into meaninglessness.
3. Interruptions: state preserved across app switches; the flow resumes where it left; no double submissions from a pause/resume cycle.

```kotlin
// Compose: thumb-zone action bar with safe-area and dynamic type
Scaffold(bottomBar = {
  Surface(tonalElevation = 3.dp) {
    Box(Modifier.navigationBarsPadding().padding(horizontal = 16.dp, vertical = 12.dp)) {
      Button(
        onClick = onConfirm,
        modifier = Modifier.heightIn(min = 48.dp).fillMaxWidth()
      ) { Text(stringResource(R.string.confirm_order, total)) }
    }
  }
}) { /* content */ }
```

4. Load states match final layout (skeleton geometry identical to content) so no shift occurs when data lands; refresh control uses the platform's own.

Verify: VoiceOver/TalkBack order matches visual order and reads meaningful labels; largest dynamic type renders without clipping; interruption contract demonstrated on a real device.

#### Step 7 - AUDIT

1. Main checklist adapted to mobile: both appearances, increased contrast, reduced motion, dynamic type max, dark-mode system toggle live.
2. One-handed reach test on the largest supported device: primary action reachable; destructive actions outside accidental-tap range.
3. Screen reader walkthrough of the full task with vision off (Q106 method); gesture alternatives exercised instead of the gestures.
4. Interruption drills: incoming call banner, permission denial mid-task, backgrounding during an upload - all recovered.

Verify: all drills pass; reader walkthrough lists every label read aloud and any that failed; checklist passed in both appearances.

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)): sensitive screens consider screenshot masking, biometric re-auth boundaries, and no secrets in logs; deep links authorize server-side.
2. Deliver per section 13: the screen, the platform-deviation list (what was overridden and why), and the gesture-alternative table.

Verify: gate passed; deviations documented; delivery note names the signature element and untested devices.

### Deliverables

- The screen code with platform token mapping, both appearances.
- Platform-deviation list: each override with its reason.
- Gesture-alternative table: gesture, alternative control, where it lives.
- Interruption and permission-denial behavior, as designed and tested.
- Screen reader walkthrough notes with the largest dynamic type.

### Failure points

- Targets under 44pt because the design was drawn at desktop scale. Fix: 44pt/48dp floor with spacing, verified by tap testing.
- Gestures without visible alternatives. Fix: the alternative table is a deliverable, not an afterthought.
- Fighting the system back behavior (custom back buttons, swallowed edge swipes). Fix: platform back wins; custom actions are explicit buttons.
- Fixed-size text that breaks at accessibility sizes. Fix: dynamic type roles, wrap-test at max setting.
- Safe areas ignored: content under the notch or the home indicator. Fix: safe-area insets are hard constraints in the build.
- Material and iOS idioms mixed in one app. Fix: one platform vocabulary per app; the deviation list records exceptions.
- Modals stacked on modals with no exit path. Fix: one modal layer; sheets close in platform order.
- Pull-to-refresh as the only refresh path. Fix: visible refresh affordance plus the gesture.
- Sensitive data visible in the app switcher snapshot. Fix: masking on background transition for sensitive screens.

### Exit criteria

- Every gesture has a visible alternative; the table documents all of them.
- Primary action in the thumb zone; 44pt/48dp targets verified on the largest device.
- Dynamic type at maximum renders without clipping; VoiceOver/TalkBack walkthrough clean.
- Platform conventions honored or deviations documented with reasons; no platform mixing.
- Interruption contract demonstrated: banner, denial, backgrounding all recovered.
- Checklist and Security Gate passed; untested devices named.

### Reference shelf

- Domain preset: section 11 "Mobile app" in [collestro-design.md](../../collestro-design/SKILL.md); baselines: mobile entries per domain in [screen-specification-library.md](../templates/screen-specification-library.md).
- States: STATE-37 (OS permission primer), STATE-45 (background refresh), STATE-11 (offline) in [ui-state-encyclopedia-part-06.md](../references/ui-state-encyclopedia-part-06.md) and part 01.
- Platform accessibility: [accessibility.md](../laws/accessibility.md) "Material 3 and Apple HIG notes"; Fitts's law and target size in [ux-laws.md](../laws/ux-laws.md).
- Web-implementation seam (hybrid screens): [collestro-web](../../collestro-web/SKILL.md) for the shared component layer.
---

## 7. Design token system for an existing product

**Target:** a token layer retrofitted onto a product that already ships - styles scattered across components, a half-defined palette, dark mode requested last week. **Job:** one source of truth for color, type, space, shape, and motion that both modes flow through, adopted without a rewrite.

### Purpose

- Replace scattered constants with a two-layer system: primitives (the ramp) and semantics (the roles), named so a rebrand or a dark-mode retrofit touches definitions, not call sites.
- Migrate by strangulation - new components first, shared components next, screens by traffic - with lint and CI keeping raw values from creeping back.
- Leave behind governance: who adds a token, how one dies, and how the pair list stays contrast-checked in both modes.

### Preconditions

1. Read access to the real code: styles in components, globals, inline styles, and any theme objects in JS.
2. The brand constants that are non-negotiable (logo colors, one accent if the brand has one) - and the freedom to derive everything else.
3. The CSS architecture reality: global stylesheets, CSS modules, Tailwind, styled-components - the delivery mechanism follows it.
4. Screen inventory with rough traffic ranking, so migration order is data-informed.
5. Baseline renders of representative screens in both modes (screenshots or a visual-regression harness) before anything changes.
6. A named owner for the token file - governance without an owner dies in the first month.
7. If the product is a single HTML file or a small app, this workflow compresses to steps 1, 2, and 6; the governance layer is a README paragraph, not a process.

### Decision tree

```text
START: retrofit scope agreed, baseline captured
 |
 +-- What exists today?
 |    nothing structured    -> define primitives from the audit's real clusters
 |    scattered constants   -> alias layer over current names, then migrate under it
 |    a partial system      -> audit for gaps; extend it, never fork a second system
 |
 +-- Naming convention?
 |    semantics by role      (--accent, --surface, --ink) - the only layer components see
 |    primitives as the ramp (--gray-0..900, --teal-600) - never used in components
 |
 +-- Delivery mechanism?
 |    CSS custom properties (default: themeable at runtime, works everywhere)
 |    build-time extraction only when the framework demands static output
 |
 +-- Dark mode strategy?
 |    ramp design now (semantic remap per mode) - not a bolted-on filter invert
 |
 +-- Migration order?
      new components -> shared components -> screens by traffic -> aliases retired
```

### Steps

#### Step 1 - FRAME

1. Audit what exists, by counting: raw hex values and their clusters, font sizes in use, spacing values actually used, radii, shadows, z-index values. The clusters - not the aspiration - become the primitives.
2. Name the product's surface types: page, card, input, overlay, chip. The semantic layer must cover every type or components will improvise.
3. Map the stakeholders: who reviews token PRs, who owns the design-library sync, who can approve a breaking rename.
4. Write the goal line: "a component author never types a hex, a px font-size, or a raw z-index again".

Verify: the audit counts exist as a table; surface types listed; the token file has a named owner before migration starts.

#### Step 2 - TOKENS

1. Build primitives by collapsing near-duplicates: eight greys within 6% lightness become four; document the merge table so nobody hunts for a deleted value.
2. Define semantics as roles on top of primitives: bg, surface, surface-2, ink, ink-soft, line, accent, accent-ink, danger, warn, ok, focus - the working set from Q13.
3. Derive interactive states with `color-mix()` from the base tokens instead of inventing per-state hexes (Q14); focus gets its own token and a two-layer ring (Q73).
4. Design the dark ramp properly: background darkest, surfaces lifting by lightness steps, saturation reduced, no pure black or white (Q15) - not an inversion filter.
5. Write the token table: name, value (both modes), role, used-by. This table is the deliverable reviewers will actually read.

Verify: every semantic pair that renders together is contrast-computed in both modes and recorded (Q22); components reference semantics only - zero primitives in component code.

#### Step 3 - LOGIC

1. Alias layer: keep old names (`--color-primary`, `--text-main`) as aliases to new semantics so existing call sites keep working during migration.
2. Migration order, strangler style: new components consume semantics from day one; shared components next; then screens by traffic; aliases get a removal date when their last call site converts.
3. Codemod plan: mechanical replacements (hex -> token) scripted; judgment calls (which grey "is" `--ink-soft`) reviewed in small batches with before/after renders.
4. The lint rule and CI gate are scheduled with the migration, not "later": raw hex in components fails the build from the moment the token file lands.
5. Visual-regression baseline from the preconditions becomes the acceptance bar: migration changes definitions, not pixels, except where a bug is being fixed deliberately.

Verify: aliases resolve; codemod output diffs are reviewable; the lint gate is live before the first screen migrates.

#### Step 4 - CRITIQUE

1. Token-system anti-patterns, checked against the plan: semantics named by value (`--blue-500` used as a role), forty shades nobody uses, tokens for one-off paddings (Q20), an "everything is a token" reflex that makes the file unusable.
2. Dark mode check: if the plan contains `filter: invert(1)` or a JS-driven class swap with no `color-scheme`, stop and redesign the ramp - these are the two most common retrofits that feel broken forever.
3. Sprawl forecast: who can add a token? If the answer is "anyone, anytime", the file will triple in a year; the governance step exists for this.

Verify: no value-named semantics; dark mode is a remap, not a filter; the sprawl answer is a documented rule, not a person's memory.

#### Step 5 - CRAFT

1. The craft artifact here is the token table itself: readable, complete, with the rationale column filled - it is what makes the system adoptable.
2. Governance rules written down: a token needs a name, a role, both mode values, a contrast-checked pair entry, and a reviewer; deprecation sets a removal date, never a soft "do not use".
3. Naming style guide: roles lowercase-hyphenated, primitives `family-weight` (`gray-700`), sizes via the step scale, one accent unless the brand truly has two.

Verify: the table reads on its own; the deprecation rule has a date mechanism; the naming guide fits in a screen.

#### Step 6 - BUILD

1. Ship the token file with layers, both modes, aliases, and the forced-colors block in one place - the single file every component imports from.

```css
@layer tokens, components;
:root {
  /* primitives (ramp) - never used directly by components */
  --gray-0:#ffffff; --gray-100:#f4f5f7; --gray-500:#697077; --gray-900:#171a1f;
  --teal-600:#0d9488; --teal-200:#99f6e4;
  /* semantics - the only layer components may reference */
  --bg:var(--gray-100); --surface:#ffffff; --surface-2:var(--gray-100);
  --ink:var(--gray-900); --ink-soft:var(--gray-500); --line:#d4d8dd;
  --accent:var(--teal-600); --accent-ink:#ffffff; --focus:var(--teal-600);
  /* aliases (migration) - dated for removal */
  --color-primary:var(--accent); --text-main:var(--ink);
}
@media (prefers-color-scheme:dark){ :root{
  color-scheme:dark;
  --bg:#101214; --surface:#181b1f; --surface-2:#22262b;
  --ink:#e8eaed; --ink-soft:#9aa1a9; --line:#33383e;
  --accent:var(--teal-200); --accent-ink:#101214; --focus:var(--teal-200);
}}
@media (forced-colors:active){ :focus-visible { outline: 2px solid CanvasText; } }
```

2. The lint rule (stylelint or ESLint) bans raw hex, px font sizes, and undeclared z-indexes in component code, pointing offenders at the token table.
3. The codemod: one mapping file (old value -> token), applied per screen, reviewed as diffs with the baseline renders side by side.
4. CI contrast job: parse the token file, compute the pair list in both modes, fail under 4.5:1 or 3:1 (Q22 script).

Verify: the token file passes the CI job itself; the lint rule catches a deliberately planted hex; one screen migrated end to end renders pixel-identical in both modes.

#### Step 7 - AUDIT

1. Grep the codebase for survivors: raw hex, `style="`, `font-size: \d+px`, undeclared z-indexes - the count is the migration's progress bar.
2. Diff migrated screens against baseline in both modes; every pixel change needs a written reason (a bug fix, a contrast fix).
3. Re-run the contrast pair table after merges; both modes; print the verdicts next to the table.
4. 200% zoom pass on migrated screens; forced-colors spot check (Q105).

Verify: survivor count trending down with dates; zero unexplained pixel diffs; pair table green in both modes.

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)): the theme-bootstrap inline script (for the manual toggle, Q16) is CSP-compatible and pre-paint only; no tokens encode secrets; dark mode does not rely on blocking remote scripts.
2. Deliver per section 13: the token file, the token table, the migration report (counts, dates, remaining aliases with removal dates), and the governance rules.

Verify: gate passed; the delivery note states the one bold decision (usually the alias-and-dates strategy) and the screens still unmigrated.

### Deliverables

- The token file (primitives, semantics, aliases, both modes, forced-colors) with the CI contrast job.
- The token table: name, value in both modes, role, used-by, rationale.
- The lint rule and codemod mapping, as merged.
- The migration report: survivor counts by date, aliases with removal dates.
- The governance note: who adds, who reviews, how tokens die.

### Failure points

- Semantics named by value (`--brand-blue` as the accent role): the rebrand breaks the name's meaning. Fix: role names only, Q12.
- Dark mode via `filter: invert(1)`: images, shadows, and brand marks break subtly and forever. Fix: proper ramp remap, Q15.
- Alias layer that never dies: two systems forever. Fix: removal dates in the alias definitions, enforced by lint.
- Lint too weak (only checks hex): px font sizes and magic z-indexes creep back. Fix: the rule set matches the goal line from step 1.
- Contrast never computed for the new dark pair: shipped dark mode fails 1.4.3 on `--ink-soft`. Fix: the CI pair job, before migration.
- Forty primitives nobody can navigate. Fix: collapse near-duplicates in step 2; the merge table documents it.
- Token sprawl by committee: every PR adds two tokens. Fix: governance note with the add-token checklist.
- Migration without baseline renders: pixel drift ships unnoticed. Fix: visual-regression baseline from preconditions.
- Tokens defined but the design file diverges: two truths. Fix: the sync decision from Q23, written down.

### Exit criteria

- Zero raw hex and px font sizes in component code; the lint gate enforces it.
- Both modes contrast-computed with a green pair table in CI.
- Every migrated screen renders pixel-identical to baseline except documented, justified fixes.
- Token table complete and readable; governance rules written with an owner named.
- Alias layer has removal dates; survivor count is tracked and falling.
- Security Gate passed; unmigrated screens listed in the delivery note.

### Reference shelf

- The full retrofit procedure with codemods: workflow 7 is itself; the token shape comes from section 2 of [collestro-design.md](../../collestro-design/SKILL.md).
- Filled worlds to start from: [tokens.md](../references/tokens.md) - six complete `:root` blocks with dark modes.
- The FAQ token section (Q11-Q24) answers the naming, dark-ramp, and CI questions this workflow raises.
- Multi-platform and governance sources: [design-skill-repos.md](../sources/design-skill-repos.md) for system tooling references.

---

## 8. Email template (table-safe, dark mode)

**Target:** an HTML email - transactional (receipt, reset, alert), lifecycle, or marketing - that must render in Gmail, Apple Mail, and Outlook with images on or off, in light and dark mode. **Job:** the reader gets the one fact or one action in under five seconds, from any client, with images blocked.

### Purpose

- Build with what clients actually support: table layout, inline-critical CSS, 600px width, bulletproof buttons - email is not the web, and the workflow starts from that constraint.
- Keep meaning independent of images: alt text, real text for facts, and a plain-text version that is authored, not auto-dumped.
- Handle dark mode as a first-class render: both the media-query clients (Apple Mail) and the app-forced clients (Gmail app), without black-on-black logos.

### Preconditions

1. Email type and its one job: receipt (fact first), reset (one action), alert (fact + link), newsletter (sections, one CTA per block).
2. The client matrix that matters for this audience - typically Gmail web, Gmail app (Android/iOS), Apple Mail, Outlook desktop (Word engine), Outlook web - and an inbox testing tool or seed accounts.
3. ESP constraints: what gets inlined, what gets stripped (`<style>` support varies), header/footer injection, unsubscribe handling.
4. Legal floor: sender address, physical postal address, unsubscribe mechanism, and the disclosure stance for tracking.
5. Brand assets with dark-mode-safe variants (logos that survive on dark surfaces), or the decision to use text wordmarks.
6. If only one email type is needed, build that one; the workflow's structure step is where types diverge.

### Decision tree

```text
START: email type and clients known
 |
 +-- Which type?
 |    transactional (receipt, reset, alert) -> the fact is the hero; chrome minimal
 |    lifecycle / notification             -> one fact, one action, nothing else
 |    marketing / newsletter               -> stacked sections, one CTA per block
 |
 +-- Which clients must pass first?
 |    Gmail + Apple Mail + Gmail app + Outlook desktop (the big four)
 |
 +-- Dark mode strategy?
 |    partial: media-query overrides (Apple Mail) + colors that survive app forcing
 |
 +-- Images?
 |    meaning never remote-only; alt on everything; logo as text or alt-safe
 |
 +-- Button?
      bulletproof: padded TD with bgcolor, radius as progressive enhancement
```

### Steps

#### Step 1 - FRAME

1. Write the email's job as one sentence: "confirm order 4821 arrived, show the total, link to tracking" - the job decides what earns pixels.
2. Design the skimmer path: subject line, preheader, first 100 characters of body text. Most readers decide in that strip; the preheader is set deliberately, never left to auto-extract.
3. Reference world: printed receipts, bank statements, postcards - artifacts that are read at a glance, carry a fact, and survive being folded. Not websites.

Verify: the job is one sentence; subject and preheader are written as a pair; the reference artifact is named.

#### Step 2 - TOKENS

1. Email tokens are fallback-safe: no `color-mix`, no CSS variables in Gmail (mostly stripped) - write computed values inline, and keep a token comment block at the top documenting the system.
2. Typography: system stacks only (`-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`); web fonts are a progressive enhancement, never load-bearing.
3. The palette: one accent for actions, muted ink on white, and a dark set that avoids pure black (`#0f1115` family) - app-forced dark uses its own background, and your colors must survive on it.
4. Spacing scale in multiples of 4, expressed as `padding` on `td` elements - margins are unreliable in Outlook.

Verify: contrast computed for ink-on-light and ink-on-dark (Q101); the accent pair works on both; no margin-based spacing in the layout plan.

#### Step 3 - LOGIC

1. Structure skeleton: hidden preheader text, header (wordmark), body sections as stacked tables, one CTA block per message, footer with postal address and unsubscribe. `role="presentation"` on every layout table.
2. Transactional fact order: the fact in the first line of body text (order number, amount, status), then the details table, then the action, then support. The fact must survive with images off and in the plain-text version.
3. Plain-text version authored by hand: same facts, same action, same links - not an auto-generated strip of the HTML.
4. Links absolute and tracking-parametered deliberately; the unsubscribe link is one click, no interstitial demands.
5. Details render as real tables with `th`/`td` (label-value pairs) - screen readers read them as tables, and they survive client CSS stripping.

Verify: the fact is readable in the plain-text version with zero images; every layout table has `role="presentation"`; the unsubscribe is one click.

#### Step 4 - CRITIQUE

1. Email anti-pattern scan: one giant image as the email; 1200px width; the unsubscribe in 8px grey; misleading subject lines ("Re:"); tracking pixels without disclosure; remote-only CTA (an image button with no text fallback).
2. Meaning audit: turn images off mentally - does every fact, action, and status still land through alt text and real text? The order number in a banner image with no alt is a failed receipt.
3. Subject/preheader honesty: they must match the body's first sentence; the mismatch pattern reads as phishing and trains users to ignore real mail.

Verify: images-off meaning audit passes; no remote-only meaning; subject and body agree.

#### Step 5 - CRAFT

1. Signature move: one distinctive, table-safe element - a header rule in the brand's material color, the order number set in mono, a stamp-style status badge built from a bordered TD. One, not three.
2. Real content: real order numbers, real dates with timezones ("12 Mar 2026, 14:32 CET"), real amounts with currency - a receipt that reads like a receipt, not a template.
3. Restraint: 600px, one accent, one type family. The email's craft is in spacing rhythm and alignment, which survive every client.

Verify: the signature element renders in Outlook desktop (the strictest engine); content is real; the layout survives a 2x text-size settings bump in Apple Mail.

#### Step 6 - BUILD

1. Boilerplate first - the skeleton below is the starting point; inline critical CSS, keep styles per-element (clients strip classes).

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <meta name="color-scheme" content="light dark">
  <meta name="supported-color-schemes" content="light dark">
  <style> /* Gmail-stripes this: duplicate critical bits inline */
    u + .body .gmail-blend { background:#ffffff !important; }
  </style>
</head>
<body class="body" style="margin:0;padding:0;background:#f4f5f7;">
  <div style="display:none;max-height:0;overflow:hidden;">Order 4821 confirmed - total 43.20 EUR</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td align="center" style="padding:24px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0"
             border="0" style="width:600px;max-width:600px;background:#ffffff;">
        <tr><td style="padding:24px;font-family:Arial,sans-serif;font-size:16px;color:#171a1f;">
          <p style="margin:0 0 16px;">Order <strong>4821</strong> confirmed.</p>
          <!-- fact table, then CTA -->
        </td></tr>
        <tr><td align="center" style="padding:0 24px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0"><tr>
            <td bgcolor="#0d9488" style="border-radius:6px;">
              <a href="https://example.com/orders/4821" style="display:inline-block;
                 padding:12px 24px;font-family:Arial,sans-serif;font-size:16px;
                 color:#ffffff;text-decoration:none;">Track the order</a>
            </td>
          </tr></table>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
```

2. Dark mode layer: a `prefers-color-scheme` media block for Apple Mail class-based overrides; keep backgrounds not-white-but-light for app-forced clients; test the logo on both.
3. Images: `width`, `height`, `alt` on every `<img>`, decorative ones `alt=""`; the CTA is never an image.
4. The plain-text version is written to match, fact for fact.

Verify: renders checked in the big four, plus images-off; the preheader strip reads correctly in Gmail's list; the bulletproof button renders square-but-intact in Outlook if radius fails.

#### Step 7 - AUDIT

1. Render matrix: Gmail web, Gmail app (dark), Apple Mail (dark), Outlook desktop (light) - screenshots at 375px and desktop, images on and off, recorded in a table.
2. Meaning audit repeated on the worst render: images off, dark, Gmail app.
3. Copy audit: subject matches body; amounts and dates carry currency and timezone; the footer has the postal address and unsubscribe; no lorem, no "Lorem ipsum" alt text.
4. Accessibility pass: heading structure inside the email (real `h1`-`h3` tags where supported), table headers labeled, link text descriptive ("Track order 4821", never "click here").

Verify: matrix table complete; worst render passes the meaning audit; footer compliant.

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)): the email must not train phishing - consistent from-address, no credential fields in the email itself (reset links go to a page that asks), tracking disclosed in the privacy policy, links `https`.
2. Deliver per section 13: HTML + plain text + the render matrix; the delivery note names the dark-mode strategy chosen and any client left untested.

Verify: gate passed; the phishing-lookalike check done (does your receipt template resemble a credential ask? it must not).

### Deliverables

- The email HTML (inline-critical, table-safe, 600px) plus the authored plain-text version.
- The render matrix: client x mode x images-on/off, with screenshots.
- The dark-mode strategy note: media-query overrides and app-forcing behavior.
- The footer compliance block: postal address, unsubscribe, disclosure status.

### Failure points

- Margins on `p` or `h1` collapsing in Outlook. Fix: spacing via `padding` on `td`, margins zeroed inline.
- Gmail stripping `<style>`: classes vanish. Fix: inline critical styles; `<style>` only for enhancement.
- `border-radius` unsupported in Outlook desktop: the button renders square. Fix: bulletproof padded TD - square in Outlook, rounded elsewhere, always functional.
- Images blocked: meaning gone. Fix: alt on everything, facts in real text, CTA as HTML.
- Dark-mode logos turning black-on-black. Fix: test on dark; use the dark-safe variant or a text wordmark.
- Link colors unstyled blue. Fix: inline `color` on every `a`, including the visited state.
- 800px-wide tables on mobile. Fix: 600px max, fluid inner tables with percentage widths.
- Auto-generated plain-text version missing the action link. Fix: author it by hand, fact for fact.
- Tracking pixels undisclosed. Fix: disclosure in the privacy policy and (better) an internal rule that email tracking is aggregate-only.
- Unsubscribe in 8px grey. Fix: one click, legible size, at the footer top - legal floor and trust cue.
- Subject line mismatching the body's first sentence. Fix: subject, preheader, and first line written together in step 1.

### Exit criteria

- The big four clients render correctly in both modes, with images on and off - matrix recorded.
- Every fact and action survives images-off and exists in the plain-text version.
- 600px width; bulletproof CTA; footer compliant; subject/preheader/body agree.
- Accessibility pass done: real text for meaning, descriptive links, labeled tables.
- Security Gate passed with the phishing-lookalike check noted.

### Reference shelf

- Output rules by target: section 11 "Email" in [collestro-design.md](../../collestro-design/SKILL.md).
- Contrast computation for the muted surfaces: Q101; dark-mode pitfalls: Q103.
- Baselines: notification and receipt entries in [screen-specification-library.md](../templates/screen-specification-library.md) - the fact-first order transfers directly.
- Landing-page copy discipline applies to the newsletter type: workflow 1, step 4 (F9, F10).
---

## 9. Redesign critique of a generic page (anti-default pass)

**Target:** an existing page that looks generated or interchangeable - a template hero, card grids, stock copy - belonging to a real product with real users. **Job:** diagnose what makes it generic, rank the problems by user impact, fix them with concrete edits, and preserve everything that already works.

### Purpose

- Produce a critique in the format of section 11 of the main skill: what works, the top five issues ranked by user impact, concrete fixes with code or spec, and quick wins under 30 minutes.
- Run the anti-default machinery ([anti-default.md](../references/anti-default.md) F1-F10 plus section 9 of the main skill) as a diagnostic, not a vibe - each finding names the fingerprint, the code-level tell, and the fix drawn from the subject's world.
- Change the minimum necessary: a redesign that re-opens every decision is a rewrite, and rewrites lose the working parts.

### Preconditions

1. The page itself: code or full renders at 375px and 1440px, both modes if it has them.
2. The page's purpose and audience restated in one sentence each - inferred from the page if the owner cannot state them (that inference is finding zero).
3. Analytics or behavioral evidence if available: drop-off points, dead sections, search terms that miss. Taste ranks below evidence.
4. The product's subject nouns: what the thing is, who uses it, the domain's artifacts. The fixes will come from here, not from a different aesthetic.
5. Permission scope: may copy change? May sections be removed? Is the brand palette fixed?
6. A before-render kept untouched, for comparison and for regression honesty.
7. If the page is a working tool (dashboard, form), run the matching workflow's audit instead - this workflow is for marketing and content surfaces where genericness is the disease.

### Decision tree

```text
START: page in hand, purpose restated
 |
 +-- What is it for? (borrow the intent)
 |    pitch / signup    -> workflow 1's LOGIC and CRITIQUE apply wholesale
 |    product / shop    -> workflow 3's fee-and-doubt rules apply
 |    docs / content    -> typography rules (section 3) become the main lens
 |
 +-- Diagnose first or rebuild?
 |    diagnose first: fingerprint scan + impact ranking (always)
 |    rebuild only the sections whose job is broken, not the whole page
 |
 +-- Effort budget?
 |    under 30 min per fix  -> quick wins list (top of the delivery)
 |    a day                 -> the top two structural fixes
 |    a week                -> full pass with before/after verification
 |
 +-- Does the page have a subject world?
      yes -> fixes draw from it (materials, artifacts, vocabulary)
      no  -> FRAME step rebuilds one from the product's nouns first
```

### Steps

#### Step 1 - FRAME

1. Restate the page's purpose and audience from evidence: what the page says it is versus what a visitor would think it is - the gap is the first finding.
2. Inventory the content: every claim, every proof, every action, every section - in a table. Generic pages usually have claims with no proofs and actions with no reasons.
3. Name the subject's world from the product's own materials: read the app, the docs, the support pages; list the domain's artifacts and vocabulary.
4. Write the constraint line: what may not change (brand palette, legal copy, working nav) so the critique proposes fixes, not fantasies.

Verify: purpose restated with evidence; the claim/proof/action table complete; the subject world has at least three named artifacts.

#### Step 2 - TOKENS

1. Audit the existing palette and type: which fonts, how many weights, what the accent actually marks. Generic pages run one family, two weights, and an accent used as decoration.
2. Compare against what the subject's world would dictate: materials, temperature, contrast. The delta is the fix direction - not a personal preference.
3. Check the technical floor first, because it outranks aesthetics: contrast computed (body 4.5:1, boundaries 3:1), dark mode defined or absent, tokens existing at all.
4. Note the tells: raw hex scattered, three radius values, shadow soup, gradient washes (F2, F6).

Verify: contrast numbers computed for the shipped pairings; the token delta list written; tells matched to F-numbers.

#### Step 3 - LOGIC

1. Hierarchy test by squint: one thing should win; on a generic page, six cards win equally, which means nothing wins.
2. Map the visitor's job against the section order: does the promise land in viewport 1 (workflow 1's fold rule)? Do objections get answers before the footer? Is the proof adjacent to its claim?
3. Mark the missing states: hover-only reveals, links with no focus styles, images without dimensions (CLS), forms without error designs.
4. Information architecture check: labels that mean nothing to the audience ("Solutions", "Platform"), nav that hides the one thing visitors came for ([information-architecture.md](../laws/information-architecture.md) labeling rules).

Verify: the fold assessment done at both widths; every claim marked with present-or-missing proof; missing states listed with their locations.

#### Step 4 - CRITIQUE (the core pass)

1. Run the full fingerprint scan and record matches with locations: F1 font sandwich, F2 gradient hero, F3 identical card grid, F4 eyebrow-everything, F5 icon soup, F6 stock-palette mint, F7 decorative motion, F8 testimonial band + CTA slab, F9 rounded numbers, F10 stock copy.
2. Rank findings by user impact, in this order: trust killers (fake numbers, hidden fees, dark patterns) > task blockers (missing price, dead CTA, broken mobile) > comprehension failures (no proof, no fold discipline) > genericness. Genericness is real but ranks last - a distinctive page that lies is worse than a plain page that works.
3. Write the "what works" list first, honestly: working nav labels, a genuinely good section, functioning states. The critique keeps these; the fix list works around them.
4. For each of the top five issues, draft the fix as code or a spec line - not "make it more premium".

Verify: every F-number finding has a location and a proposed fix; the ranking is by impact with the reason stated; the what-works list exists and the fixes preserve it.

#### Step 5 - CRAFT

1. Choose the one signature move for the rebuilt parts, from the subject's artifacts - and design the quiet system around it, so the page stops being uniform noise.
2. Apply the restraint ratios to the fixed page: the generic page is usually over-accented (every CTA glows); the fix is subtraction, not more styling.
3. Break the uniformity deliberately: vary section rhythm, demote two of the five identical cards to text rows, let one section be dense where others breathe.
4. Replace stock copy with the concrete version of each claim (F10): who it is for, what it does, what it costs - or cut the section.

Verify: the signature move is named and drawn from the subject; at least as much styling was removed as added; every rewritten claim is checkable.

#### Step 6 - BUILD (the fixes)

1. Fix in impact order, shipping the quick wins (under 30 minutes each) first: contrast fixes, alt text, image dimensions, focus styles, CTA label changes, dead-link removals.
2. Structural fixes next, with before/after code for each - the critique's value is the diff, not the opinion.

```css
/* before: the template tell */
.hero { background: linear-gradient(135deg, #7c3aed, #2563eb); }
.card { border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,.1); }

/* after: subject's surface + one accent, varied hierarchy */
.hero { background: var(--surface); border-block-end: 1px solid var(--line); }
.feature { border-radius: var(--r-md); }
.feature + .feature-row { border-block-start: 1px solid var(--line); }
```

3. Rewrite the copy against the claim table: every stock sentence replaced with the specific version, every unsourced number deleted or sourced.
4. Re-render after each structural fix and compare against the before-render; keep a change log with reasons - this is what makes the critique auditable.

Verify: quick wins shipped and listed with times; each structural fix has before/after; the change log exists.

#### Step 7 - AUDIT

1. Re-run the fingerprint scan on the fixed page: F1-F10 and section 9 - the page must now fail the swap test section by section.
2. Re-run the technical floor: contrast table green in both modes, keyboard path complete, 375px and 1440px clean, no CLS from the remaining imagery.
3. The preservation check: every item from the what-works list still works; nothing working was broken by the fixes.
4. The evidence check: if analytics existed, the fixed page is instrumented the same way so impact can be measured rather than asserted.

Verify: fingerprint scan clean; floor checks green; what-works preserved; measurement plan stated.

#### Step 8 - SECURE and deliver

1. Security Gate ([collestro-secure](../../collestro-secure/SKILL.md)) on the changed parts: new embeds, form handling, external requests introduced by fixes.
2. Deliver per section 11's critique format: (1) what works, (2) top five issues ranked by impact, (3) concrete fixes with code, (4) quick wins under 30 minutes - plus the change log and the measurement plan.

Verify: gate passed; the delivery is the critique format, not an essay; every claimed fix is in the diff.

### Deliverables

- The critique document in the four-part format, with the fingerprint table (finding, F-number, location, fix).
- The fixes: merged code or spec lines, with the change log and before/after renders.
- The quick-wins list with rough times, marked done/not done.
- The measurement plan: what will be watched to confirm impact.

### Failure points

- Ranking issues by taste instead of impact: the redesign fixes the accent while the mobile CTA is broken. Fix: the impact order in step 4 is not negotiable.
- Redesigning everything at once: unmeasurable, and the working parts break. Fix: the what-works list and the preservation check.
- "More design" as the fix (more decoration on the same template): genericness with extra steps. Fix: fixes come from the subject's world, not from adding effects.
- Keeping the type and swapping colors only: the F1 sandwich survives the rebrand. Fix: the token delta list drives both.
- No before-render: nobody can verify what changed or catch regressions. Fix: preconditions step 6 is mandatory.
- Fixing genericness by copying a different template (the mint-editorial default, F6). Fix: the subject's artifacts, not another site's aesthetic.
- Deleting sections without checking why they exist: someone's campaign, legal copy, or a working funnel dies. Fix: the constraint line from step 1.
- Shipping the critique as opinions with no diff. Fix: the delivery format is fixes with code; opinions stay in the ranking rationale.

### Exit criteria

- Fingerprint scan clean: every F-number finding fixed or consciously waived with a reason.
- Top issues ranked by impact, each with a shipped fix and a before/after.
- Quick wins shipped; what-works list preserved and verified.
- Technical floor green: contrast both modes, keyboard, 375/1440, no CLS.
- Measurement plan stated; Security Gate passed on the changed parts.

### Reference shelf

- The diagnostic core: [anti-default.md](../references/anti-default.md) F1-F10 with code-level tells; section 9 of [collestro-design.md](../../collestro-design/SKILL.md).
- The critique delivery format: section 11 "Critique of existing UI" in [collestro-design.md](../../collestro-design/SKILL.md).
- Intent-lending workflows: 1 (landing), 3 (commerce), 2 (dashboard) - borrow their LOGIC and CRITIQUE steps per the decision tree.
- The FAQ's craft section (Q98-Q115) answers the "it still feels bland" escalation this workflow ends with.

---

## 10. Combining workflows and handoff

### 10.1 Request-to-workflow map

Real requests rarely name a workflow. This is the lookup:

| Request contains | Primary workflow | Borrow from |
|---|---|---|
| "landing page for X" | 1 | 8 if a matching email is in scope |
| "pricing page" | 1 | 3 for fee-transparency rules |
| "admin panel", "analytics" | 2 | 5 for embedded forms, 7 for theming |
| "status page", "monitoring" | 2 | - |
| "store", "checkout" | 3 | 1 for the marketing surfaces around it |
| "sign-up flow", "first-run" | 4 | 6 if mobile, 5 if data-heavy setup |
| "KYC", "intake", "application" | 5 | 4 for the post-submit empty states |
| "mobile screen", "app redesign" | 6 | the content workflow matching the screen's job |
| "design system", "tokens", "dark mode" | 7 | - |
| "email template", "receipt", "digest" | 8 | 1 for campaign copy discipline |
| "it looks AI-generated", "redesign" | 9 | the target workflow matching the page's intent |
| "make it beautiful" (no subject) | 1, 2, or 9 after framing | FAQ Q1 first |

### 10.2 Borrowing guide

Which steps transfer between workflows without re-targeting, and which must be redone per target:

| Step | Transfers freely | Must be re-targeted |
|---|---|---|
| FRAME | the discipline and the five lines | every line's content is target-specific |
| TOKENS | the token block shape, contrast method | the values come from the subject's world |
| LOGIC | state modeling, URL-state rule | the section/anatomy maps are per target |
| CRITIQUE | the fingerprint scan itself | which fingerprints dominate differs per target |
| CRAFT | restraint ratios, "one signature move" | the move itself is always subject-drawn |
| BUILD | semantic markup, state wiring | the boilerplate (email, mobile, web) is per target |
| AUDIT | the main checklist | the target-specific additions per workflow |
| SECURE | the gate itself | the risk surface differs per target |

Rule: when borrowing, borrow the gate, not the content. The dashboard's LOGIC gate ("URL restores the view") is meaningless on an email; the email's gate ("meaning survives images-off") is meaningless on a dashboard.

### 10.3 The seams

The places where two workflows meet, and the contract each seam must satisfy:

- **Landing page -> checkout (1 -> 3):** the CTA label on the landing page must match the checkout's first-screen language ("Start free" leads to a page whose action reads "Start free"); price claims on the page come from the same source as the checkout total; the fold promise ("from 12 EUR") and the pricing page agree.
- **Dashboard -> embedded forms (2 -> 5):** a form inside a panel keeps the form workflow's validation ladder and error wiring, but its feedback lives in the panel's own state model (stale/partial), not a page-level toast that fights the board's live region.
- **Onboarding -> mobile (4 -> 6):** the activation path is designed once, with the mobile variant honoring platform nav; the checklist survives platform interruptions (STATE-43) and resumes through deep links (STATE-36).
- **Product screens -> token system (any -> 7):** new components consume the semantic layer from day one - a workflow's TOKENS step never invents values that bypass the token file; if a needed token is missing, it is added through governance, not inline.
- **Email -> landing (8 -> 1):** the email's claim, the landing page's claim, and the product's actual behavior are the same sentence; the email's preheader and the page's hero are written in one sitting.
- **Redesign -> target workflow (9 -> N):** the critique's fix list is executed through the target workflow's BUILD and AUDIT gates, so fixes inherit verification instead of shipping as opinions.

### 10.4 Handoff matrix

Where each workflow's output goes after delivery:

| Output | Hands off to | What crosses the line |
|---|---|---|
| Any workflow's artifact | [collestro-secure](../../collestro-secure/SKILL.md) | the gate checklist, the risk surface named per workflow |
| Web builds (1, 2, 3, 4, 5) | [collestro-web](../../collestro-web/SKILL.md) | component contracts, token file, state machines |
| Built changes (all) | [collestro-build](../../collestro-build/SKILL.md) | the audit gates as test cases |
| Reviews and critiques (9) | [collestro-review](../../collestro-review/SKILL.md) | the fingerprint table and the impact ranking |
| Any workflow | [design-faq.md](../faq/design-faq.md) | the recurring questions each workflow raised |

### 10.5 Escalation map

When a workflow step stalls, escalate to the file that owns the depth:

| Stuck on | Open |
|---|---|
| Why a layout reads wrong (grouping, paths) | [gestalt.md](../laws/gestalt.md), worked layout audit |
| Defending a cut or a placement | [ux-laws.md](../laws/ux-laws.md) - name the law, state the prediction, propose the test |
| Navigation, labels, findability | [information-architecture.md](../laws/information-architecture.md) |
| A state that has no design | the state's entry in [ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) onward, or the visual guide |
| A screen with no baseline | the domain's entry in [screen-specification-library.md](../templates/screen-specification-library.md) |
| A palette that keeps drifting to defaults | [tokens.md](../references/tokens.md) and FAQ Q11-Q24 |
| Copy that reads generated | [anti-default.md](../references/anti-default.md) F9/F10, FAQ section 8 |
| Icon or motion sources | [component-library-repos.md](../sources/component-library-repos.md), [motion-icons-tooling-repos.md](../sources/motion-icons-tooling-repos.md) |

### 10.6 Workflow quick cards

```text
WF1  Landing page - job: promise + proof + action above the fold
  Gates: fold marks at 375/1440; one CTA label; contrast table; swap test
  Tells you skipped it: proof quarantined in a band; CTA label drift
```

```text
WF2  Dashboard - job: "is anything wrong?" in 3 seconds
  Gates: planted-anomaly test; every number has a comparison; URL restores view
  Tells you skipped it: color-only status; refresh that steals focus
```

```text
WF3  Commerce - job: purchase without doubt
  Gates: guest checkout works; fees visible pre-payment; failure states demoed
  Tells you skipped it: silent total change; stock theater
```

```text
WF4  Onboarding - job: first value < 120s
  Gates: skip-everything lands useful; resume works; honest checklist
  Tells you skipped it: verification gates value; progress bar lies
```

```text
WF5  Fintech/health forms - job: consequential forms done right
  Gates: keyboard-only; consequence lines; draft survives expiry; failure tour
  Tells you skipped it: validation on keystroke; review step missing
```

```text
WF6  Mobile screen - job: native-feeling, thumb-reachable
  Gates: gesture alternatives table; dynamic type max; interruption drills
  Tells you skipped it: platform mixing; targets under 44pt
```

```text
WF7  Token system - job: one source of truth, adopted
  Gates: zero raw hex (lint); pair table green both modes; pixel-identical diffs
  Tells you skipped it: value-named semantics; filter-invert dark mode
```

```text
WF8  Email - job: the fact lands in any client, images off
  Gates: big-four matrix; images-off meaning audit; authored plain text
  Tells you skipped it: remote-only CTA; 8px unsubscribe
```

```text
WF9  Redesign critique - job: rank by impact, fix with diffs
  Gates: fingerprint table; before/after per fix; what-works preserved
  Tells you skipped it: taste-ranked findings; no before-render
```

### 10.7 Cross-references

- Main skill and loop: [collestro-design.md](../../collestro-design/SKILL.md) - sections 0 through 14.
- Laws: [ux-laws.md](../laws/ux-laws.md), [gestalt.md](../laws/gestalt.md), [information-architecture.md](../laws/information-architecture.md), [accessibility.md](../laws/accessibility.md); encyclopedia parts 01-07 under [laws/](../laws/ux-laws-encyclopedia-part-01.md).
- References: [tokens.md](../references/tokens.md), [anti-default.md](../references/anti-default.md), [35-ui-ux-states-visual-guide.md](../references/35-ui-ux-states-visual-guide.md), state encyclopedia parts 01-07.
- Rules: [design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) - state coverage, WCAG catalog, motion, performance, governance.
- Templates: [screen-specification-library.md](../templates/screen-specification-library.md) - 78 screen baselines across 13 domains.
- Sibling workflow catalog: [design-intelligence-skills.md](design-intelligence-skills.md).
- FAQ: [design-faq.md](../faq/design-faq.md) - 100+ numbered answers.
- Sources: [component-library-repos.md](../sources/component-library-repos.md), [design-skill-repos.md](../sources/design-skill-repos.md), [motion-and-diagramming-repos.md](../sources/motion-and-diagramming-repos.md), [motion-icons-tooling-repos.md](../sources/motion-icons-tooling-repos.md).
- Adjacent skills: [collestro-secure](../../collestro-secure/SKILL.md), [collestro-web](../../collestro-web/SKILL.md), [collestro-build](../../collestro-build/SKILL.md), [collestro-review](../../collestro-review/SKILL.md).
### 10.8 Appendix: worked micro-examples

Four compressed runs of the loop, to calibrate what "done" looks like at small scale. Each is a real-shaped brief, the frame lines, the load-bearing decisions, and the gate results - not a full deliverable.

#### Example 1 - Landing page (workflow 1), a tide-chart tool

```text
BRIEF: "We built a tide-chart tool for kayak guides. Make a page that gets
        downloads. Two weeks."

FRAME   SUBJECT: tide charts and crossing plans for small-boat guides
        AUDIENCE: guides on phones, at the dock, salt on the screen
        JOB: download the app
        TONE: timetable-precise, salt-worn, signal-clear
        ARTIFACTS: printed tide tables, signal flags, harbor master's board

TOKENS  fog-white bg, ink blue-black, signal-red for warnings only (F6 avoided:
        the palette comes from sea-state tables, not from a mood board)
        near-square radii (printed-table world); serif display for place names
        Contrast: ink/fog 12.4:1, accent-ink pair 4.8:1 - recorded

LOGIC   viewport 1 at 375px: "Crossing plans that survive a tide table" +
        download CTA + one proof ("median error 4 min across 1,923 sailings")
        objections: battery offline -> offline section; trust -> data source
        section; effort -> "three taps to tomorrow's plan" shown live

CRITIQUE F2 gradient hero: replaced with fog-white + timetable grid texture 3%
        F9 "10,000+ downloads": replaced with the measured figure above
        swap test: features section rewritten from a live timetable render

GATES   fold marks pass both widths; one CTA label ("Get the app") x3;
        keyboard complete; dark mode both; Security Gate passed
        DELIVERED: single HTML, note names the timetable grid as the bold move
```

#### Example 2 - Dashboard (workflow 2), payments ops

```text
BRIEF: "On-call payments team wants a board. They currently watch 4 Grafana
        tabs and still miss incidents."

FRAME   QUESTION: "are payments settling right now?"
        AUDIENCE: responders (act now) + lead (explain later)
        ARTIFACT: airport departure board - rows, mono numerals, status first

TOKENS  dark ops default; surfaces by lightness steps; status tokens pair
        label + icon; tabular numerals everywhere
        Contrast: status-on-surface pairs computed both modes, 4.6:1 min

LOGIC   zones: anomaly lane (top-left) -> settlement trend -> drill panel
        every number paired: "+288 events vs last hour"; thresholds from
        p95 of good weeks, provenance printed in the footer
        states per panel: loading/stale/partial/offline/empty; URL carries
        range + filter + drill

CRITIQUE six KPI cards killed (F3); pie chart of payment methods killed
        (time series belongs on a line); "99.9% uptime" killed (F9)

GATES   planted anomaly found in 2.9s / 3.1s / 2.4s by three readers;
        screen reader reads incidents as a labeled list; refresh never
        moves focus; Security Gate passed
```

#### Example 3 - Email (workflow 8), order receipt

```text
BRIEF: "Receipts look like spam and support gets 'did my order go through'
        tickets. Fix the receipt."

FRAME   JOB: confirm order 4821 - fact, total, tracking link, in 5 seconds
        SKIM PATH: subject "Order 4821 confirmed - 43.20 EUR" +
        preheader "Ships Thursday from Rostock"

LOGIC   fact first in body text (survives images-off); details table with
        th/td; bulletproof CTA "Track order 4821"; authored plain-text twin

TOKENS  system stacks; 600px; one accent; dark-safe surfaces (not #000);
        inline styles - Gmail strips the style block, so nothing load-bearing
        lives there

CRITIQUE no remote-only meaning (logo is a text wordmark); no tracking
        pixel without disclosure; unsubscribe one click, legible

GATES   matrix: Gmail web/app dark, Apple Mail dark, Outlook desktop light -
        images on/off all pass; phishing-lookalike check clean;
        Security Gate passed
```

#### Example 4 - Token retrofit (workflow 7), a React app with scattered styles

```text
BRIEF: "Dark mode was promised for Q3. We have 214 unique hex values."

FRAME   AUDIT: 214 hexes -> clusters at 6 lightness stops + 4 brand hues;
        31 font sizes -> 5 steps; 9 radii -> 3; z-index: 47 values, 3 layers
        OWNER named; baseline renders of 6 screens captured first

TOKENS  primitives: the ramp; semantics: the 12 roles; hover derived via
        color-mix; dark ramp designed (bg darkest, surfaces lift)
        pair list computed in both modes - two dark pairs fail before
        migration even starts (ink-soft at 3.9:1) - fixed at definition

LOGIC   aliases to old names with removal dates; lint bans raw hex from
        day one; codemod per screen with visual diff review

GATES   grep survivors: 214 -> 61 -> 12 -> 3 (documented exceptions);
        migrated screens pixel-identical except 2 contrast fixes;
        CI pair job green both modes; Security Gate passed
```

### 10.9 Appendix: the gate library

The universal half of each gate, plus the per-target additions the workflows define. Use this appendix as the compact checklist when running any workflow; the workflow text explains the reasoning behind each item.

#### FRAME gate (universal)

- Subject in one sentence, in concrete nouns.
- Audience with device and context; the stress level stated.
- One job - one action - named.
- Three tone adjectives from the subject's world, none generic.
- Constraints: stack, deadline, WCAG 2.2 AA, data sensitivity.
- Three reference-world artifacts named and drawable.

| Target | Additional FRAME items |
|---|---|
| 1 Landing | the honest claim; top five objections |
| 2 Dashboard | the one question; metric classes; threshold provenance |
| 3 Commerce | category anxieties mapped to content |
| 4 Onboarding | the activation event, measurable; the 120s budget |
| 5 Fintech/health | consequence model; jurisdiction line |
| 6 Mobile | interruption contract; platform convention list |
| 7 Tokens | the audit counts; surface types; named owner |
| 8 Email | the one job; subject + preheader pair |
| 9 Redesign | claim/proof/action table; constraint line |

#### TOKENS gate (universal)

- Token block on `:root`: color roles, type steps, space scale, radii, elevation, motion, layers.
- Dark mode redefines every color token; `color-scheme` set.
- Contrast pairs computed and recorded: body >= 4.5:1, large text and boundaries >= 3:1, both modes.
- Reduced-motion and forced-colors blocks present.
- Accent marks action and meaning only.

| Target | Additional TOKENS items |
|---|---|
| 1 Landing | palette derived from subject materials, not mood boards |
| 2 Dashboard | status tokens carry label + icon; tabular numerals everywhere |
| 3 Commerce | sale color distinct from error color in grayscale |
| 4 Onboarding | sample-data tagging token; celebration is a state |
| 5 Fintech/health | masked-value treatment; three status levels with text |
| 6 Mobile | dynamic type roles; platform token mapping; increased contrast |
| 7 Tokens | primitives vs semantics split; aliases dated |
| 8 Email | fallback-safe values; inline computed; dark-safe surfaces |
| 9 Redesign | token delta list written before fixes |

#### LOGIC gate (universal)

- Structure map (sections, anatomy, or steps) written in one line each.
- All states enumerated: the nine, plus partial/stale/offline for data views.
- Shareable state in the URL where the user can return to a view.
- Back, refresh, and double-click behavior defined.

| Target | Additional LOGIC items |
|---|---|
| 1 Landing | fold marks at both widths; objection homes; one h1 |
| 2 Dashboard | every number paired with a comparison; panel state models |
| 3 Commerce | guest path; fees visible pre-payment; stock per variant |
| 4 Onboarding | skip-everything lands useful; resume state machine |
| 5 Fintech/health | validation ladder; review step; draft policy; privacy cues |
| 6 Mobile | gesture-alternative table; permission primers; back behavior |
| 7 Tokens | migration order; codemod plan; baseline acceptance bar |
| 8 Email | fact-first order; authored plain text; one-click unsubscribe |
| 9 Redesign | hierarchy squint; missing states located |

#### CRITIQUE gate (universal)

- Fingerprint scan: F1-F10 and section 9 items, matches recorded with locations.
- Swap test per section; failures reworked from the subject's world.
- Every claim checkable or cut.

| Target | Additional CRITIQUE items |
|---|---|
| 1 Landing | proof adjacent to claims; one accessory section cut |
| 2 Dashboard | chart honesty (axes, gaps, time zones); vanity rounding killed |
| 3 Commerce | dark-pattern pass: urgency, hidden fees, misdirection |
| 4 Onboarding | no gated value; no stacked tour; honest progress |
| 5 Fintech/health | no placeholder-as-label; no green-check spam; jargon defined |
| 6 Mobile | web-in-mobile scan; platform-mixing scan |
| 7 Tokens | no value-named semantics; no filter-invert dark mode |
| 8 Email | images-off meaning audit; subject/body agreement |
| 9 Redesign | findings ranked by impact, taste last |

#### CRAFT gate (universal)

- One signature move, drawn from the subject, nameable in a sentence.
- Restraint ratios roughly held; accent budget spent on action.
- One accessory removed.
- Rhythm varied at least once, on purpose.

| Target | Additional CRAFT items |
|---|---|
| 2 Dashboard | the board reads at six feet |
| 3 Commerce | the honesty line per product |
| 4 Onboarding | the first-result screen designed as the front door |
| 5 Fintech/health | consequence lines in plain language |
| 6 Mobile | haptic vocabulary has three documented meanings |
| 8 Email | one table-safe signature element that survives Outlook |

#### BUILD gate (universal)

- Semantic landmarks and heading order valid.
- Every interactive element's states wired, including focus-visible.
- 375px and 1440px (or the target's equivalents) with no horizontal scroll.
- Media space reserved (`width`/`height`, `aspect-ratio`); no CLS from load.
- At most two font files, `font-display: swap`; console clean.

| Target | Additional BUILD items |
|---|---|
| 2 Dashboard | updates in place; live region discipline; focus preserved |
| 3 Commerce | double-submit protection; idempotency key; sticky buy bar |
| 4 Onboarding | idempotent seeding; URL-carried steps |
| 5 Fintech/health | `aria-describedby` wiring; busy states; no sensitive storage |
| 6 Mobile | safe areas; dynamic type max; platform primitives |
| 7 Tokens | lint live before migration; CI contrast job green |
| 8 Email | inline-critical CSS; bulletproof CTA; tables with `role="presentation"` |
| 9 Redesign | before/after per fix; change log kept |

#### AUDIT gate (universal)

- Section 10 checklist of the main skill passed line by line.
- Keyboard walk complete; focus visible everywhere; nothing hover-only.
- Zoom 200% and 400% reflow without loss.
- Reduced-motion collapse verified; squint test passes.
- Render inspected at the target's widths; console read.

| Target | Additional AUDIT items |
|---|---|
| 1 Landing | cold-reader 10-second test |
| 2 Dashboard | planted-anomaly test x3 readers; grayscale status test |
| 3 Commerce | timed guest purchase on throttled network; failure tour |
| 4 Onboarding | abandonment-and-return at every step |
| 5 Fintech/health | screen reader pass over consequence lines; text-spacing test |
| 6 Mobile | one-handed reach; VoiceOver/TalkBack walk; interruption drills |
| 7 Tokens | survivor grep count; pixel-diff review in both modes |
| 8 Email | big-four render matrix; images off; plain-text match |
| 9 Redesign | what-works list preserved; fingerprint scan clean |

#### SECURE gate (universal)

- Security Gate in [collestro-secure](../../collestro-secure/SKILL.md) run; exceptions named in delivery.
- No secrets, tokens, or PII in URLs or logs; forms and embeds handled per gate.

| Target | Additional SECURE items |
|---|---|
| 3 Commerce | no card data in DOM/logs beyond provider fields; origin isolation |
| 4 Onboarding | no PII prefilled; synthetic sample data only |
| 5 Fintech/health | server-side validation as truth; CSRF; draft storage policy |
| 6 Mobile | screenshot masking on sensitive screens; biometric boundaries |
| 7 Tokens | CSP-compatible pre-paint theme script |
| 8 Email | phishing-lookalike check; tracking disclosed |
### 10.10 The preflight questionnaire

Answer these before running any workflow; each question names the step it feeds. Unanswerable questions become assumption lines, not blockers - the loop tolerates stated assumptions, not silent guesses.

**Subject and audience (feeds FRAME)**

1. What is the thing, in concrete nouns? (If this takes a paragraph, the product is not understood.)
2. Who uses it, on what device, in what context - and how stressed are they during the task?
3. What single action is this screen or flow for?
4. What three artifacts from the subject's world could the visual language borrow from?
5. What would a skeptic refuse to believe about the claims? (The proof list.)
6. What did the previous attempt get wrong, if one exists?

**Constraints and platform (feeds FRAME, BUILD)**

7. Stack and delivery: single HTML, framework, native, email?
8. A11y level - WCAG 2.2 AA unless stated otherwise; any legal floor above it?
9. Brand constants that are fixed, and what is open for derivation?
10. Deadline and the scope cut it implies - what will not ship in this pass?
11. Data sensitivity: what may never persist client-side or appear in URLs?
12. Browser, client, or OS floor - what must actually be supported (Q134's warning applies)?

**Data and content reality (feeds LOGIC)**

13. What real content exists - names, numbers, images - and what is still synthetic?
14. What are the awkward cases: empty, one item, 10,000 items, 38-character names, RTL?
15. What states can occur: the nine, plus partial/stale/offline for data views?
16. What does the backend actually return when it fails, in its own words?
17. Where does state need to live so a colleague can reproduce the view (Q57)?

**Success and measurement (feeds AUDIT, delivery)**

18. What is the one measurable behavior this work should change?
19. What is the planted-anomaly or timed-task equivalent of "it works" for this target?
20. Who reviews, against which gates, and by when?
21. What will be explicitly named as not verified in the delivery note?

**Security surface (feeds SECURE)**

22. What inputs reach a server, and who can inject what into them?
23. What external requests, fonts, scripts, or embeds will ship - pinned, SRI'd, disclosed?
24. What must never be logged, cached, or persisted?

Two minutes with this list prevents the most expensive failure mode in the workflows above: discovering at AUDIT that a FRAME assumption was load-bearing and wrong.

### 10.11 Two-minute triage

When the request arrives mid-conversation and there is no time for the full questionnaire, this routing table picks the workflow and the minimum viable frame:

```text
Says "page/site/marketing"      -> WF1.  Need: subject + one action + one proof.
Says "dashboard/admin/monitor"  -> WF2.  Need: the question + metric list + thresholds.
Says "buy/cart/checkout"        -> WF3.  Need: catalog shape + payment reality.
Says "new users/first-run"      -> WF4.  Need: the activation event, measurable.
Says "form/KYC/apply/health"    -> WF5.  Need: consequence model + error taxonomy.
Says "mobile/app screen"        -> WF6.  Need: platform floor + nav model.
Says "tokens/theme/dark"        -> WF7.  Need: code access + baseline renders.
Says "email/receipt/digest"     -> WF8.  Need: client matrix + ESP constraints.
Says "looks generic/redesign"   -> WF9.  Need: the page + purpose + subject nouns.
Says only "make it beautiful"   -> FAQ Q1, then re-route from the subject nouns.
```

Minimum viable frame, any target: subject in one sentence, one action, one platform, one deadline - written down, dated. Everything else becomes an assumption line in the delivery note. If even that cannot be written, one question to the requester is allowed by the loop - and "what is this for, in one sentence?" is that question.

# Critique Case Library

Part of `collestro-design`. Twelve annotated critique case studies of realistic, generic-looking interfaces - the kind a generator, a template, or an rushed team produces. Each case is written as a text specification of the screen (never an image), then critiqued: what works, the issues ranked by user impact, concrete fixes with code, quick wins under thirty minutes, the anti-default fingerprints it trips, and how to verify the fixes landed.

The cases are training material for the CRITIQUE step (step 4 of the execution loop in [collestro-design.md](../../collestro-design/SKILL.md)). The process lives in workflow 9 of [design-workflows.md](../workflows/design-workflows.md); the fingerprint catalog lives in [anti-default.md](../references/anti-default.md). This file supplies the worked examples between them. No case repeats another file's rules - each one exercises them on a concrete screen.

## Table of contents

- [1. How to use this library](#1-how-to-use-this-library)
- [2. Critique format and severity scale](#2-critique-format-and-severity-scale)
- [3. Case C-01 - SaaS landing page: purple gradient hero and emoji icons](#3-case-c-01---saas-landing-page-purple-gradient-hero-and-emoji-icons)
- [4. Case C-02 - Dashboard with fourteen KPI cards and no hierarchy](#4-case-c-02---dashboard-with-fourteen-kpi-cards-and-no-hierarchy)
- [5. Case C-03 - Checkout with eleven required fields](#5-case-c-03---checkout-with-eleven-required-fields)
- [6. Case C-04 - Settings page with tabs of doom](#6-case-c-04---settings-page-with-tabs-of-doom)
- [7. Case C-05 - Mobile onboarding with five forced slides](#7-case-c-05---mobile-onboarding-with-five-forced-slides)
- [8. Case C-06 - Admin table with no empty state](#8-case-c-06---admin-table-with-no-empty-state)
- [9. Case C-07 - Pricing page with four identical tiers](#9-case-c-07---pricing-page-with-four-identical-tiers)
- [10. Case C-08 - Auth screen with account-enumeration leak](#10-case-c-08---auth-screen-with-account-enumeration-leak)
- [11. Case C-09 - Marketing page that trips every fingerprint](#11-case-c-09---marketing-page-that-trips-every-fingerprint)
- [12. Case C-10 - Dark mode done as a color inversion](#12-case-c-10---dark-mode-done-as-a-color-inversion)
- [13. Case C-11 - Form with placeholder-only labels](#13-case-c-11---form-with-placeholder-only-labels)
- [14. Case C-12 - Premium hero with five competing elements](#14-case-c-12---premium-hero-with-five-competing-elements)
- [15. Cross-case index and reuse notes](#15-cross-case-index-and-reuse-notes)

## 1. How to use this library

Read the case that matches the surface you are critiquing before you write your own critique. Each case demonstrates the same seven-part rhythm so you can internalize it, not copy it:

1. **Spec read** - the screen described as a text specification, the way you would transcribe it from a screenshot or a build.
2. **What works** - the parts that survive review. Every critique starts here; a critique with no positives is a rant, and a rant gets ignored.
3. **Issues, ranked by user impact** - at least five, ordered by how much they cost the user, not by how easy they are to fix.
4. **Fixes** - concrete, with token names, markup, or CSS. "Improve contrast" is not a fix; a computed value is.
5. **Quick wins** - the subset of fixes doable in under thirty minutes each, for when the critique lands mid-sprint.
6. **Fingerprint flags** - which entries of section 9 of the main skill and which F-numbers of [anti-default.md](../references/anti-default.md) this screen trips, so the fixes also de-generic the result.
7. **Verification** - how to check the fixes actually landed, per the rule catalog's verification methods.

Order of operations when critiquing a real screen: run workflow 9's steps for the process, use the matching case here as a calibration example, and cite rule numbers from [design-rule-catalog.md](../rules/design-rule-catalog.md) and state numbers from the state encyclopedia ([ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) and onward) in your findings. A finding with a rule number attached survives the argument with the stakeholder who liked the old design.

These cases are deliberately generic in subject (an unnamed SaaS, an unnamed shop) because the corpus's other files already demonstrate subject-derived design. Here the lesson is diagnosis: recognizing the disease from the symptom list.

## 2. Critique format and severity scale

The output contract for a critique is section 11 of [collestro-design.md](../../collestro-design/SKILL.md): what works, top five issues ranked by user impact, concrete fixes with code or spec, quick wins under thirty minutes. The cases below add fingerprint flags and verification because a critique that does not de-generic the result is only half a critique.

Severity scale used throughout - rank by impact, name the severity, never rank by fix difficulty:

| Severity | Meaning | Typical cost |
|---|---|---|
| Blocker | Blocks the primary job, loses data, or excludes users | Task fails; user leaves |
| High | Adds real friction to the primary job every time | Slower, more errors, abandonment |
| Medium | Costs occasional users or secondary flows | Support tickets, distrust |
| Low | Polish debt; erodes trust in the team's care | Slow trust decay |

Ranking rule: a blocker that affects three users outranks a medium that affects everyone, because the three users are finished. But when unsure, count occurrences - a high-severity friction hit on every use of the primary path usually outranks a rare blocker.

Every issue statement has three parts: what the spec shows, why it hurts (with the law or rule name), and what to do instead. Issues without a fix are noise; fixes without a reason are taste arguments that lose meetings.

---

## 3. Case C-01 - SaaS landing page: purple gradient hero and emoji icons

### Spec read

A landing page for an unnamed B2B SaaS, 1440px wide. Structure top to bottom:

- Sticky nav: logo left; center links "Features, Pricing, About, Blog"; right a ghost "Log in" and a pill "Get Started Free" filled with the gradient.
- Hero: full-viewport section with `linear-gradient(135deg, #7C3AED, #2563EB)`; centered white H1 "Supercharge Your Workflow" at 64px; subhead "The all-in-one platform for modern teams" at 20px; two buttons: white "Start Free Trial" and translucent "Book a Demo". Below, a glassmorphism app-screenshot card with a heavy blur and a glow shadow.
- Logo strip: "Trusted by 10,000+ companies" over six grey logos.
- Features: heading "Everything you need"; a 3x2 grid of identical rounded cards (radius 16px, same soft shadow), each with an emoji in a tinted circle (rocket, lightning, lock, chart, gear, globe), a bold two-line title, and a two-line blurb.
- Testimonial band: three quotes with circular avatars and five gold stars each; names like "Sarah K., CEO".
- CTA band: full-width gradient slab "Ready to get started?" with one white button.
- Footer: five link columns, social icons, small print.

Body font is Inter throughout, weights 400 and 600 only. All section headings are centered, same size. Every section has identical vertical padding. Accent color #7C3AED appears behind white text in several places.

### What works

- Single h1, semantic section order, and a clear primary action ("Start Free Trial") that repeats at the decision points.
- The nav log-in / sign-up split follows convention, so no one has to think about it.
- The app screenshot in the hero shows the actual product, which is the strongest proof on the page.
- The footer is complete and organized by user vocabulary, not internal team names.

### Issues, ranked by user impact

1. **High - The hero promise is content-free.** "Supercharge Your Workflow" and "all-in-one platform for modern teams" could sell accounting software or a fitness app. A visitor cannot decide in five seconds whether this is for them, which is the hero's only job. This is fingerprint F10 (the confident empty promise) plus section 9 item 10.
2. **High - Contrast failures under white-on-gradient.** White (#fff) on #7C3AED is 4.0:1 - below 4.5:1 for body text; on #2563EB it is 4.9:1 but the translucent secondary button over the gradient midpoint dips lower. Fitts's Law gets the button in the right place; contrast law keeps some users from reading its label. Every gradient text combination must be computed, per R-DSN-09.
3. **High - Emoji as feature icons (F5, icon soup).** Emoji render differently per platform, carry tone that contradicts the B2B voice, and - for "Scalability" and "Integration" - have no honest visual referent. They also fail as recognition aids: six tinted circles of emoji are interchangeable noise, which Gestalt similarity turns into one undifferentiated block.
4. **High - Six identical feature cards hide the ranking.** Hick's Law: the grid asks the visitor to evaluate six equal options with no hierarchy. Real products have one differentiating feature; burying it in slot four of a grid throws away the page's strongest argument. F3 (identical card grid).
5. **Medium - Trust numbers are rounded placeholders (F9).** "10,000+ companies" and five-star avatar quotes are the least checkable form of proof. Specific, verifiable claims ("median setup time 40 minutes", a named customer with a number) outperform them.
6. **Medium - Uniform section rhythm reads as generated (section 9 item 9).** Every section centered, same heading size, same padding: the squint test shows six identical bands and no winner after the hero.
7. **Low - Gradient CTA slab before the footer** is the template-order tell (F8); it adds a seventh band that says nothing the sticky nav button does not.

### Fixes

**Fix 1 - Rewrite the hero from the product's world.** The promise states who it is for, what it does, and the concrete outcome; the subhead carries the mechanism, not adjectives:

```html
<section class="hero">
  <h1>Invoices that reconcile themselves</h1>
  <p>
    Imports bank feeds, matches payments to invoices, and flags the
    exceptions for review. Median setup: 40 minutes.
  </p>
  <a class="btn btn-primary" href="/signup">Start free trial</a>
  <a class="btn btn-secondary" href="/demo">Book a 20-minute demo</a>
</section>
```

**Fix 2 - Replace the gradient with a subject surface.** Hero background becomes the app's surface color at full opacity; the one accent is spent on the primary button. If a texture is wanted, borrow it from the subject (a ledger rule line, a chart grid) at 3-6% opacity:

```css
.hero {
  background: var(--surface);
  /* texture, not gradient: */
  background-image: repeating-linear-gradient(
    to bottom, var(--line) 0 1px, transparent 1px 48px);
  background-size: 100% 48px;
}
.btn-primary { background: var(--accent); color: var(--accent-ink); }
.btn-secondary {
  background: transparent; color: var(--ink);
  box-shadow: inset 0 0 0 1px var(--line); /* border, not translucency */
}
```

**Fix 3 - Demote the feature grid to a ranked layout.** The differentiating feature gets a full-width demonstration (the screenshot plus one real number); the other five become text rows with term and description, no icons:

```html
<section class="features">
  <div class="feature-lead"> <!-- full width: the demo -->
    <h2>Inbox zero for invoices</h2>
    <!-- real product screenshot with width/height set -->
  </div>
  <dl class="feature-rest">
    <div><dt>Bank feeds</dt><dd>12,400 banks; 4 refreshes a day.</dd></div>
    <div><dt>Matching rules</dt><dd>Plain-language rules with a dry-run preview.</dd></div>
    <!-- ... three more rows -->
  </dl>
</section>
```

**Fix 4 - Compute and fix every contrast pair.** Replace #7C3AED with a token whose white-text contrast passes, and set body text on surfaces, not on gradients:

```css
:root {
  --accent: #6d28d9;          /* white text: 6.3:1 */
  --accent-ink: #ffffff;
  --ink-on-surface: #1e1b4b;  /* 12.8:1 on white */
}
```

### Quick wins (under 30 minutes)

- Replace the H1 and subhead with the concrete promise; ship it before any visual change.
- Delete the emoji circles; the feature titles carry fine without them.
- Swap "10,000+ companies" for one specific, checkable number with context.
- Drop the CTA gradient band to a one-line, surface-colored strip with the existing button styles.
- Set `text-wrap: balance` on the H1 and give the hero section one padding value different from the rest.

### Fingerprint flags

- F2 (purple gradient hero), F3 (identical card grid), F5 (icon soup), F8 (testimonial band + CTA slab), F9 (rounded numbers), F10 (empty promises).
- Section 9 items 7 and 8 confirmed verbatim; items 5 and 9 partially (centered uniform sections).
- The grep pass hits `linear-gradient`, emoji glyphs, and a one-radius one-shadow card class.

### Verification after fixes

- Compute contrast for every text/background pair in the new palette; log the ratios next to R-DSN-09.
- Squint test: hero promise and primary button should now win; the feature list should read as one lead plus five quiet rows.
- The 60-second de-default pass from [anti-default.md](../references/anti-default.md): no `linear-gradient`, no emoji, no rounded stat blocks remain.
- Render at 375px and 1440px: hero text fits without horizontal scroll; the `dl` rows stack cleanly.
- Read the page aloud: no "supercharge", "seamless", "unlock", "elevate" remains.

---

## 4. Case C-02 - Dashboard with fourteen KPI cards and no hierarchy

### Spec read

An analytics dashboard for an unnamed logistics product, desktop 1440px. Structure:

- Top bar: product logo, global search, notification bell with badge, user avatar.
- Page title "Dashboard" and a date-range picker defaulting to "Last 30 days".
- KPI band: fourteen identical cards in a 7x2 grid. Each card: small caps label ("TOTAL SHIPMENTS", "ON-TIME RATE", "AVG COST PER KM", "ACTIVE VEHICLES", ...), a large number, a green or red percentage delta, and a tiny sparkline. All cards same size, same radius, same shadow.
- Below: two equal-width panels, "Shipments over time" (line chart) and "Top routes" (bar chart), each with a grey header strip.
- Footer strip: "Data refreshed 2 hours ago" in 11px grey text.
- All numbers use the body font, proportional figures. Deltas are colored green/red only. No filters other than the date range; no drill-downs; the search searches documentation, not data.

### What works

- Every KPI carries a comparison (the delta), which is more than most dashboards manage.
- The refresh timestamp exists, even if small - an honest staleness cue (STATE-31).
- The two charts are real charts with axes, not decorative blobs.

### Issues, ranked by user impact

1. **Blocker - "Is anything wrong?" is unanswerable in three seconds.** Fourteen equal cards mean the anomaly - "on-time rate fell 4 points" - has the same visual weight as "active vehicles 312". The dashboard's primary job (section 12, dashboard preset) is triage, and triage requires a ranking the layout does not provide. This is the Miller's Law cost of fourteen simultaneous items with no grouping.
2. **High - Deltas without context or thresholds.** "+2.1%" green tells the fleet manager nothing: is 2.1% within weekly noise? Against which baseline? Deltas need the comparison window, the target band, and direction semantics per metric (up is bad for "cost per km").
3. **High - No drill-down from any number.** Every card is a dead end; the actual question ("which routes drove the on-time drop?") requires leaving the dashboard. Goal-Gradient: the user can see the problem but cannot take the next step toward it.
4. **High - Proportional figures in a number wall.** Without `font-variant-numeric: tabular-nums`, the fourteen numbers jitter as data updates, and columns of them do not align for scanning. Cheap to fix, expensive to leave.
5. **Medium - Color-only delta meaning (R-DSN-10).** Green/red arrows carry the direction; a color-blind user or a grayscale print gets "+2.1%" with no direction cue on metrics where sign interpretation flips.
6. **Medium - Stale data looks fresh.** "Refreshed 2 hours ago" in 11px grey is easy to read as "now". A 2-hour-old anomaly alert is how dashboards lose trust permanently (STATE-31).
7. **Low - Two equal chart panels** continue the no-hierarchy pattern into the secondary band.

### Fixes

**Fix 1 - Rank the KPIs into tiers.** Three attention tiers: two anomaly cards get a full-width "needs attention" band with the delta, the threshold breach, and a drill link; four primary KPIs get a 4-column row; the remaining eight collapse into a compact table where each row is one metric with value, delta, and sparkline:

```html
<section class="attention" role="region" aria-label="Needs attention">
  <article class="alert-card">
    <h2>On-time rate fell below target</h2>
    <p><strong>91.2%</strong> vs target <strong>95%</strong>
       (last 7 days vs prior 7 days: <span aria-label="down 2.4 points">-2.4 pts</span>)</p>
    <a href="/reports/on-time?group=route">Inspect by route</a>
  </article>
</section>
```

```css
.kpi-table td:nth-child(2) { font-variant-numeric: tabular-nums; text-align: right; }
```

**Fix 2 - Give every delta a defined comparison and direction.** Each metric declares its baseline and its "good direction" in config, and the delta renders as text plus arrow, never color alone:

```js
const METRICS = {
  onTimeRate: { baseline: "prev_7d", goodDirection: "up", target: 95 },
  costPerKm:  { baseline: "prev_30d", goodDirection: "down", target: 1.42 },
};
// render: "-2.4 pts vs prior 7 days" + triangle glyph, direction-aware
```

**Fix 3 - Make every number a doorway.** Each KPI and chart element links to the filtered view that explains it; the URL carries the filter state:

```html
<a class="kpi" href="/shipments?status=late&window=7d&group=route">
  <span class="kpi-label">Late shipments</span>
  <span class="kpi-value">148</span>
  <span class="kpi-delta" data-direction="up">+31%</span>
</a>
```

**Fix 4 - Move staleness up to where the numbers live.** The header band shows the data window and a manual refresh with a live status:

```html
<p class="data-window">
  Showing <strong>Nov 1 - Nov 30</strong> - data as of <time>14:05</time>
  <button type="button" aria-live="polite">Refresh</button>
</p>
```

### Quick wins (under 30 minutes)

- Add `font-variant-numeric: tabular-nums` to the KPI band and charts.
- Add triangle glyphs (ASCII-safe text, not color) to every delta.
- Promote the refresh timestamp to the header at step-0 size with a visible relative label.
- Collapse the second KPI row into a two-column compact list; keep the first four cards.
- Give the "Shipments over time" chart a wider column than "Top routes" (asymmetry signals hierarchy).

### Fingerprint flags

- Section 9 item 6 (hero = big number + small label) applies to all fourteen cards simultaneously - the dashboard equivalent of the fingerprint.
- F3's uniform-card logic transplanted into a dashboard; one radius, one shadow, no tiers.
- The uniform 7x2 grid is the generator's favorite data shape; verify against workflow 2's "anomaly first" exit criteria.

### Verification after fixes

- Three-second test: show the dashboard to someone for three seconds and ask "is anything wrong?" - the alert band must be their answer.
- Keyboard: every KPI and drill link reachable in DOM order; focus visible on the alert region.
- Grayscale print check: delta direction still readable without color.
- URL round-trip: copy a drill-down link into a new tab; the filtered view reproduces.
- Contrast check on the new alert band; tabular figures confirmed in the compact table.

---

## 5. Case C-03 - Checkout with eleven required fields

### Spec read

A checkout page for an unnamed specialty-goods shop, desktop-first with a mobile fallback. One long form, top to bottom:

- Header: shop logo, a "Secure Checkout" padlock badge, no cart access.
- "Contact": email (required), phone (required, validated as exactly 10 digits).
- "Shipping address": first name, last name, address line 1, address line 2 (required), city, state (dropdown of 50 states), ZIP (required), country (dropdown, 195 entries, no default).
- "Delivery": three radio options with no prices shown until a "Calculate" link is clicked.
- "Payment": card number, expiry (MM/YY as two separate selects), CVC; the form rejects card numbers with spaces or dashes.
- Order summary: collapsed by default on mobile; on desktop a right rail that scrolls out of view.
- Submit: black button "PLACE ORDER" with no disabled state and no inline validation until submit; errors then appear as a red banner at the top listing "11 errors found".
- No guest checkout: account creation is a required checkbox above the submit button. All fields are marked required with red asterisks. Placeholders double as the only field hints ("Enter your full address").

### What works

- Single-page checkout (no forced stepper) is the right shape for this order size.
- The secure-checkout badge at the top is a trust cue in a reasonable place.
- The country dropdown at least exists - some templates forget it - and the form preserves nothing on failure is not a spec claim, so we flag it below rather than assume.

### Issues, ranked by user impact

1. **Blocker - Required account creation at the end of the flow.** Forcing registration after the user has decided to buy is the single highest-abandonment pattern in e-commerce. Baymard's long-running studies put forced-account checkout among the top abandonment causes; section 12's e-commerce preset says guest checkout explicitly. The checkbox converts "buy" into "join", and the user's momentum dies on the password field.
2. **Blocker - Errors only at submit, all at once, at the top.** Eleven red messages in a banner far from their fields force an 11-field scavenger hunt. Validation belongs on blur, then on change after first error, adjacent to each field (entry point section 5). Users who fix ten errors and miss one submit again and get the same wall.
3. **High - Eleven required fields with junk requirements.** Address line 2 required (most homes have none), phone required for shipping, state and country asked even though the ZIP plus country determines both. Every junk-required field costs real conversions; Redundant Entry (WCAG 3.3.7) is violated outright.
4. **High - Card number rejects spaces.** People transcribe card numbers in groups of four because that is what is printed on the card. Rejecting `4242 4242 4242 4242` is Postel's Law violated at the worst moment: be liberal in what you accept, normalize in code. Expiry as two selects doubles the interaction cost and breaks autofill.
5. **High - Shipping prices hidden behind "Calculate".** The delivery radios show names, not prices, until an extra click. The total the user is deciding on is incomplete; uncertainty at the price step is exactly what checkout exists to remove.
6. **Medium - Order summary out of view.** On desktop the summary rail scrolls away; on mobile it is collapsed. The user cannot check what they are paying for while entering payment - the trust cue is at the bottom of the page and the doubt is at the top.
7. **Medium - Placeholder-only hints** (see Case C-11 for the full pattern): hints vanish on focus, fail contrast, and are read by some screen readers as values.
8. **Low - "PLACE ORDER" all-caps button** with no pending state invites double-submit; the form has no protection against a second click during payment.

### Fixes

**Fix 1 - Guest checkout by default, account offer after purchase.** Remove the checkbox; move account creation into the confirmation page with one click to set a password against the order just placed:

```html
<!-- checkout: no account step -->
<button type="submit" class="btn-primary">Place order - $128.40</button>

<!-- confirmation page -->
<section aria-label="Save your details">
  <h2>Save this order to your account</h2>
  <p>Track the delivery and reorder in one click.</p>
  <button type="button">Set a password</button>
  <button type="button" class="btn-ghost">No thanks</button>
</section>
```

**Fix 2 - Cut the field list from eleven to six.** Email (order updates), name, address line 1 (optional line 2 collapsed behind "Add apartment/suite"), city, ZIP, card. Derive state and country from ZIP with a confirm line; drop required phone to optional with a stated reason if it is genuinely needed for delivery:

```html
<label for="zip">ZIP code</label>
<input id="zip" name="zip" inputmode="numeric" autocomplete="postal-code"
       required aria-describedby="zip-derived">
<p id="zip-derived" class="hint">Delivering to Portland, OR 97209 -
   <button type="button" class="linklike">Not right?</button></p>
```

**Fix 3 - Inline validation with the right triggers and messages.** Validate on blur; after the first error, validate that field on change; place the message adjacent and link it with `aria-describedby`; preserve everything on failure:

```js
field.addEventListener("blur", () => validate(field));
field.addEventListener("input", () => { if (field.dataset.touched) validate(field); });

function validate(field) {
  const problem = rules[field.name](field.value);   // returns message or ""
  field.setAttribute("aria-invalid", problem ? "true" : "false");
  msg(field).textContent = problem;                  // adjacent <p>, linked above
}
```

Error copy says what happened and how to fix it: "Card number looks short - cards have 15 or 16 digits" beats "Invalid input".

**Fix 4 - Normalize input instead of rejecting it.** Accept spaces and dashes in the card field, strip them in code, and keep one expiry input with autofill:

```html
<input id="cc" name="cc" inputmode="numeric" autocomplete="cc-number"
       placeholder="4242 4242 4242 4242" aria-describedby="cc-format">
<input id="exp" name="exp" autocomplete="cc-exp" placeholder="MM/YY"
       inputmode="numeric">
```

```js
const digits = cc.value.replace(/[\s-]/g, "");
if (!/^\d{15,16}$/.test(digits)) { /* one specific message */ }
```

**Fix 5 - Show the full price everywhere, always.** Delivery radios carry their price; the summary is sticky on desktop and open by default on mobile; the submit button repeats the total:

```html
<fieldset>
  <legend>Delivery to 97209</legend>
  <label><input type="radio" name="ship" value="standard" checked>
    Standard (Thu Nov 14) - <strong>$4.90</strong></label>
  <label><input type="radio" name="ship" value="express">
    Express (Tue Nov 12) - <strong>$12.50</strong></label>
</fieldset>
```

### Quick wins (under 30 minutes)

- Make address line 2, phone, and the account checkbox optional or gone - three deletions, one commit.
- Accept spaces in the card number (one regex strip).
- Put prices on the delivery radios and the total on the submit button.
- Change the error banner to a count plus links that move focus to each failing field (`href="#field-id"`), while inline messages are added.
- Keep the order summary open on mobile.

### Fingerprint flags

- Not a generator fingerprint case - the tells here are template-commerce tells: required-everything, error-wall-at-submit, calculate-link shipping. The anti-default value is that fixing them requires subject logic (what this shop actually needs to know), not styling.
- R-DSN rules exercised: guest checkout and minimal fields (e-commerce preset), inline validation, redudant-entry removal. State coverage: STATE-09 validation, STATE-03 saving (double submit), STATE-14 unsaved changes on back navigation.

### Verification after fixes

- Complete a purchase by keyboard only, with autofill, in under two minutes; count the fields touched (target: six).
- Force each error path (short card number, bad ZIP) and confirm the message is adjacent, specific, and preserves input.
- Double-click the submit button during a throttled request; only one order may be created (STATE-03).
- Screen reader pass: every field has a label; errors announced via the linked descriptions; the summary is reachable before payment.
- Measure the flow: fields shown, fields required, and abandonment at the payment step before and after.

---

## 6. Case C-04 - Settings page with tabs of doom

### Spec read

A settings area for an unnamed team collaboration product, desktop. Left sidebar with the product's main nav; content area is a settings module with eleven top-level tabs:

"General, Profile, Notifications, Privacy, Security, Billing, Integrations, Teams, Appearance, Advanced, Labs".

Each tab is a full page reload. Contents:

- General: timezone dropdown (180 entries, unsorted), language dropdown (40 entries), date format radios, "Week starts on" radios.
- Profile: name, title, avatar upload, bio textarea.
- Notifications: a 4x9 grid of checkboxes (channels x events) with no grouping, all checked by default.
- Privacy and Security: mixed - visibility radios, two-factor setup link, "Active sessions" table, password change form - split arbitrarily across the two tabs.
- Billing: plan info, invoices table, payment method, all in one column.
- Integrations: 24 cards in a grid, each with a Connect button; connected ones show a Disconnect button and an API key in a disabled input.
- Teams: a list of teams you belong to; membership management lives in a modal reachable only from a different product section.
- Appearance: theme picker (light/dark/system), accent color swatches, font size slider.
- Advanced: raw JSON export, webhook URL field, "Danger zone" with Delete account.
- Labs: three toggles for unreleased features.
- No search, no save indicator: every tab saves silently on change except Profile and Advanced, which have explicit Save buttons that users must discover.

### What works

- A settings area with this much surface is a real product need; the volume is not the crime, the organization is.
- Billing and Security content exists and is complete.
- The danger zone is at least labeled.

### Issues, ranked by user impact

1. **High - Eleven tabs violate every grouping instinct.** The tabs cut across user tasks: "Notifications" splits one mental model (what pings me) across channels x events with no hierarchy; "Privacy" and "Security" split one concern (who sees my stuff, how I stay safe) into two arbitrary tabs; "Teams" duplicates navigation that lives elsewhere. Hick's Law at the tab bar and Choice Overload inside the notification grid.
2. **High - Inconsistent save model.** Some tabs save silently on change, some require an unannounced Save click. Users toggle a setting, navigate away, and silently lose it - or toggle, navigate away, and silently commit it, with no way to know which. The interface's most basic contract (does my change stick?) is random per tab. STATE-14 (unsaved changes) is unhandled.
3. **High - Danger zone buried in "Advanced".** Delete account - irreversible, consequential - shares a tab with JSON export and webhooks, behind a label that means nothing to a non-engineer. Consequential actions need explicit confirmation and an honest location (section 5; STATE-17).
4. **Medium - Unsorted 180-entry timezone dropdown.** No grouping by region or offset, no default derived from the browser or geolocation. Every user who cares about timestamps pays a scroll tax; the system already knows the answer.
5. **Medium - The 4x9 notification checkbox wall.** Thirty-six identical checkboxes, all on by default, is both a Miller's Law wall and a dark pattern in intent: the default maximizes notification spam. Defaults should start from "essential events only" (email for billing and security; nothing else).
6. **Medium - API keys displayed in disabled inputs.** A disabled input is still readable and copyable but looks broken; keys shown by default need reveal-on-demand, not permanent display.
7. **Low - "Labs" and "Advanced" as top-level tabs** spend two of eleven navigation slots on surfaces most users touch never.

### Fixes

**Fix 1 - Regroup from user tasks, not system modules.** Four groups cover the surface: Account (profile, appearance, language, timezone), Notifications (grouped by importance with a simple/advanced switch), Security and privacy (merged), Billing and plan. Integrations and Teams belong in the product's main nav - they are things you do, not settings. Advanced and Labs collapse into an "Advanced" disclosure inside Account:

```text
Settings
  Account          profile, appearance, language, timezone, advanced disclosure
  Notifications    grouped: Security and billing / Mentions / Everything else
  Security and privacy   password, 2FA, sessions, visibility, data export
  Billing and plan plan, payment method, invoices
```

**Fix 2 - One save model for the whole area.** Every group saves on change with visible confirmation, or every group uses explicit save - pick one. The inline-save pattern with a quiet status line covers 90% of settings:

```html
<div class="setting">
  <label for="tz">Timezone</label>
  <select id="tz" name="tz"> <!-- grouped by offset --> </select>
  <p class="save-status" role="status" aria-live="polite">Saved</p>
</div>
```

Where a change is consequential (email, password), keep explicit save with a dirty-state indicator and block navigation while dirty:

```js
let dirty = false;
form.addEventListener("input", () => { dirty = true; showDirty(); });
window.addEventListener("beforeunload", (e) => { if (dirty) e.preventDefault(); });
```

**Fix 3 - Move the danger zone to Security, with honest confirmation.** Delete account gets its own card, typed confirmation of the account name, and a statement of what is lost:

```html
<section class="danger" aria-labelledby="dz-h">
  <h2 id="dz-h">Delete account</h2>
  <p>This removes all 14 workspaces and cannot be undone.</p>
  <button type="button" class="btn-danger">Delete account...</button>
</section>
<!-- dialog: type "mira-okonkwo" to confirm; Esc cancels; focus returns -->
```

**Fix 4 - Sensible defaults for the notification grid.** Replace 36 checkboxes with three grouped rows plus an "advanced" disclosure for per-event control; default to security and billing on, everything else off:

```html
<fieldset>
  <legend>Email me about</legend>
  <label><input type="checkbox" checked> Security and billing (always on for account notices)</label>
  <label><input type="checkbox"> Direct mentions and replies</label>
  <label><input type="checkbox"> Everything else (daily digest)</label>
</fieldset>
```

### Quick wins (under 30 minutes)

- Derive the timezone default from `Intl.DateTimeFormat().resolvedOptions().timeZone` and group the dropdown by UTC offset.
- Add the saved-status line to every silently-saving tab and a dirty indicator to the Save-button tabs.
- Rename "Advanced" to "Developer settings" and "Labs" to "Early access"; move both under Account.
- Replace API key disabled inputs with masked values plus a reveal button and a copy button.
- Turn off all non-security notification defaults.

### Fingerprint flags

- The eleven-tab split is template IA: system modules became navigation. Workflow 5's IA step and [information-architecture.md](../laws/information-architecture.md) (organization schemes, labeling) are the tools; the fingerprint here is structural - a generator organizes by what the backend has, a team organizes by what the user is doing.
- No visual fingerprints; this case proves the corpus's point that "looks generic" is often "is organized generically".

### Verification after fixes

- Card-sort check: five users asked to place "change my email", "stop the pings", "cancel my plan" against the new four groups; 80% agreement is the bar.
- Save-model audit: every setting has exactly one save behavior, and every tab shows its status line.
- Delete-account path: typed confirmation, focus trap, Esc cancels, focus returns, no data deleted on cancel.
- Notification defaults: a fresh account receives zero emails except security and billing.
- Tab order through all four groups; the dirty-form block works on back navigation.

---

## 7. Case C-05 - Mobile onboarding with five forced slides

### Spec read

A mobile app (iOS and Android) for an unnamed habit-tracking product. First launch after install:

- Slide 1: full-screen illustration, headline "Welcome to Habitly", subtext "Build better habits every day", a "Next" button and a "Skip" link in the top-right corner.
- Slide 2: illustration, "Track anything", subtext about flexible tracking, dots indicator, Next.
- Slide 3: illustration, "See your progress", subtext about charts, Next.
- Slide 4: illustration, "Stay motivated", subtext about streaks, Next.
- Slide 5: illustration, "Get started", "Create account" and "Log in" buttons; no way back is obvious.
- After slide 5: a 6-field signup form (email, password, confirm password, first name, last name, birth year), then three permission primers fired back-to-back (notifications, health data, location), then the empty home screen.
- All five slides use the same layout, the same primary button, swipe-only navigation with a tiny dots indicator. Illustrations are generic flat-art people doing yoga.

### What works

- Skippable (the Skip link exists), which is more than many onboarding flows offer.
- The dots indicator is at least visible, if small.
- Permission primers precede system dialogs, which is the correct pattern (STATE-37) even though the count is wrong.

### Issues, ranked by user impact

1. **High - Five slides of marketing before any value.** The user installed the app to track a habit; the first habit they track is slides one through five. Serial Position and the goal-gradient effect both say motivation is highest at the start - spending it on unskippable-in-practice marketing (Skip is there, but the pattern trains tapping Next) wastes the app's most motivated minute. Section 12's SaaS onboarding preset: first value in under two minutes.
2. **High - The signup form contradicts the slides.** Six fields, including confirm-password (password managers fill one field; a confirm field defeats autofill and violates the accessible-authentication spirit of WCAG 3.3.8) and birth year for a habit tracker. The slides promised effortlessness; the form delivers paperwork.
3. **High - Three permission prompts back-to-back.** Notifications, health, and location fired in sequence trains the user to tap "Don't allow" three times in ten seconds, and the answers are permanent on iOS. Each primer needs its own moment, tied to the feature that needs it (notifications asked after the first habit is created).
4. **Medium - Swipe-only navigation with a small target.** The dots are decorative; there is no visible back control, and swiping back on the last slide is undiscoverable. Gesture-only navigation violates the mobile rule that every gesture has a visible alternative (entry point section 11, mobile).
5. **Medium - Five identical layouts** are the visual fingerprint of generated onboarding: same illustration slot, same headline, same button. Nothing in the sequence shows the actual product.
6. **Low - Generic flat-art illustrations** could belong to any app in any category; they spend emotional energy without identity (F6's cousin - the stock-feeling mint applied to illustration).

### Fixes

**Fix 1 - Collapse slides to zero; make the first screen the product.** The first screen after launch is "create your first habit" with one text field and three starter suggestions; account creation defers until the first save (section 12: defer account setup):

```text
Screen 1 (immediately after install):
  H1: What habit do you want to build?
  [ text field: "Read 20 minutes" ]
  Starter ideas: [Drink water] [Stretch] [No phone before bed]
  Primary: Start tracking   -> saves locally, lands in the tracker

Screen 2 (after first habit saved):
  "Save your progress" -> email + password (or Apple/Google), 2 fields, skip allowed
```

**Fix 2 - One permission primer per feature moment.** Move the notification primer to after the first streak day; drop the location primer unless a feature needs it; keep health data only if the habit type needs it:

```text
Day 0, after first habit saved:   no prompts
Day 1, after first check-in:      primer -> notifications ("We ping you once, at 8am, only for habits due")
Feature use (health habit type):  primer -> health data
```

**Fix 3 - Fix the signup form to work with password managers.** One password field with show/hide, no confirm field, correct `textContentType` (iOS) and `autocomplete` (web), paste allowed:

```html
<label for="pw">Password</label>
<input id="pw" type="password" autocomplete="new-password"
       aria-describedby="pw-rule">
<p id="pw-rule">At least 12 characters. Longer is stronger.</p>
<button type="button" aria-pressed="false">Show password</button>
```

**Fix 4 - If slides must exist (legal, explainer), give them real content and exits.** Cap at one slide, show the real UI in it, provide visible back and skip as equal-weight buttons:

```html
<nav class="onboarding-nav">
  <button type="button">Back</button>
  <span class="step" aria-label="Step 1 of 1">1 / 1</span>
  <button type="button" class="btn-ghost">Skip</button>
</nav>
```

### Quick wins (under 30 minutes)

- Delete slides 2 through 4 (they restate the product's feature list; the product shows it better).
- Add a visible Back button to slides 1-5.
- Replace the confirm-password field with a show/hide toggle.
- Cut birth year unless there is a stated compliance reason; if kept, make it optional with the reason stated.
- Move the notification primer to the first check-in moment.

### Fingerprint flags

- The five-slide loop with identical layout is the generated-onboarding fingerprint (F3's uniform card logic applied to time); the generic illustration set is F6's stock-feel.
- Section 9 item 3's "dense uniform rhythm" applies in time rather than space.
- The fix demonstrates the corpus's deeper claim: anti-default work is often deletion.

### Verification after fixes

- Time-to-first-value: install to first tracked habit under 60 seconds on a mid-tier phone.
- Permission audit: no more than one system prompt per session; every prompt preceded by its primer; "Don't allow" leaves the app functional.
- Password manager test: 1Password/Bitwarden/iCloud Keychain fill the signup form in one tap with no manual correction.
- Swipe and tap paths both complete onboarding; VoiceOver and TalkBack read every slide's full content in order.
- Crash/abandon analytics on the signup step before and after the field cut.

---

## 8. Case C-06 - Admin table with no empty state

### Spec read

An admin console for an unnamed order-management tool, desktop 1280px minimum. Main data view:

- Toolbar: title "Orders", a filter row with six dropdowns (status, warehouse, date range, customer type, carrier, flag), a search input, and a "New order" button.
- Table: 14 columns (order ID, date, customer, email, items, total, currency, payment status, fulfillment status, carrier, tracking, warehouse, tags, actions). Row height 32px, 11px font. Actions column: four icon buttons (view, edit, duplicate, delete) with no labels.
- Data loaded in one request: 5,000 rows rendered as DOM nodes, no pagination or virtualization. Sorting is client-side on one column at a time; filters reset sort silently.
- Empty behavior: when filters match nothing, the table body renders zero rows - the header row and nothing else. No message, no count, no clear-filters action. The same happens for a brand-new workspace with zero orders.
- Errors: if the fetch fails, the table body stays empty too - indistinguishable from "no results".
- Selection: checkboxes per row; bulk actions bar appears when one or more rows are selected, floating with no count, with "Delete" enabled always.

### What works

- A dense operational table is the right pattern for this job (section 4: dense operational data).
- Bulk selection exists, which support teams genuinely need.
- Row-level actions are present; the problem is their labeling, not their existence.

### Issues, ranked by user impact

1. **Blocker - The blank table lies.** Zero rows under a header means, depending on the moment: no results for the filters, an empty workspace, a failed request, or a permission problem. Four meanings, one rendering (STATE-01, STATE-08, STATE-05, STATE-06 collapsed into nothing). An admin who cannot tell "my filter is wrong" from "the warehouse sync broke" stops trusting the tool for triage.
2. **High - 5,000 DOM rows with no virtualization or pagination.** First render takes seconds on mid-tier hardware; scrolling janks; a sort re-renders everything. Doherty Threshold (400ms for system response) is blown on every interaction; the fix is architectural, not cosmetic.
3. **High - Four unlabeled icon buttons per row.** View, edit, duplicate, delete as bare 16px glyphs: Fitts's Law on the size, recognition on the meaning, and delete - destructive - carries no more weight than view. One misclick destroys an order with no undo.
4. **High - Delete in the bulk bar with no confirmation and no undo.** Enabled always, even with zero rows selected context (the bar does not show a count). Destructive batch operations need a count, a confirmation, and an undo window (entry point section 5: prefer undo over modal confirmation for destructive actions; STATE-28).
5. **High - Filters reset sort silently.** The user sorts by total, tweaks a filter, and the sort is gone. State that matters lives in the URL; silent resets are how admins learn to fear their own toolbar.
6. **Medium - Six filter dropdowns stacked before any data.** The toolbar is a second screen of Hick's Law choices; most sessions touch one or two filters. Progressive disclosure: keep status and search primary, collapse the rest.
7. **Medium - 14 columns at 32px row height** with 11px type fails contrast in practice (11px grey-on-white rarely passes 4.5:1) and hides the two columns admins actually scan: customer and total.

### Fixes

**Fix 1 - Give every flavor of empty its own honest state.** Four states, four renderings, each with the next action (STATE-01, STATE-05, STATE-08):

```html
<!-- no results -->
<div class="empty">
  <h2>No orders match these filters</h2>
  <p>0 of 5,214 orders match: status = Shipped, warehouse = Berlin.</p>
  <button type="button">Clear filters</button>
</div>

<!-- empty workspace -->
<div class="empty">
  <h2>No orders yet</h2>
  <p>Orders appear here when the storefront connects or you import them.</p>
  <button type="button">Connect storefront</button>
  <button type="button" class="btn-ghost">Import CSV</button>
</div>

<!-- error -->
<div class="empty" role="alert">
  <h2>Could not load orders</h2>
  <p>The server did not respond (504). Your filters are saved.</p>
  <button type="button">Retry</button>
</div>
```

**Fix 2 - Virtualize or paginate, and keep 5,000 out of the DOM.** Either a virtualized list (render the visible ~30 rows) or server-side pagination at 100 rows with a real count:

```js
const CHUNK = 100;
let page = 0;
async function loadPage(p) {
  const res = await fetch(`/api/orders?offset=${p * CHUNK}&limit=${CHUNK}` +
    `&${params.toString()}`);
  if (!res.ok) return showError(res.status);        // distinct state
  const { rows, total } = await res.json();
  render(rows); updateCount(total, p * CHUNK, CHUNK);
}
```

**Fix 3 - Row actions: labeled menu with destructive separation.** One visible "more" button per row opening a menu with text labels; Delete styled as danger, disabled while loading, placed last with a divider:

```html
<button class="row-menu" aria-haspopup="menu" aria-label="Actions for order 10482"
        aria-expanded="false"></button>
<!-- menu items: View details / Edit order / Duplicate / --- / Delete -->
```

**Fix 4 - Bulk delete with count, confirmation, and undo.** The bar shows the selection count; delete confirms with the count; the operation moves to an undo toast for ten seconds:

```html
<div class="bulk" role="status">
  <span id="bulk-count">3 orders selected</span>
  <button type="button">Assign carrier</button>
  <button type="button" class="btn-danger">Delete 3 orders...</button>
</div>
<div class="toast" role="status" aria-live="polite">
  3 orders deleted. <button type="button">Undo</button>
</div>
```

**Fix 5 - Persist view state in the URL.** Sort, filters, and page all serialize; a share link reproduces the view:

```js
const params = new URLSearchParams(location.search);
// ?status=shipped&sort=-total&page=2
sortState.onChange = () => params.set("sort", key + (dir === "desc" ? "-" : ""));
history.replaceState(null, "", `?${params}`);
```

### Quick wins (under 30 minutes)

- Ship the three empty-state renderings - they are static markup and one conditional each.
- Add `aria-label` to the four row-action buttons today, menu tomorrow.
- Disable bulk Delete until a count is shown, and put the count in.
- Raise table font to 13px and row height to 40px; check the contrast of every table color pair.
- Persist sort and page in the URL.

### Fingerprint flags

- The blank-body table is the generated UI tell for data surfaces: templates demo with data, ship without state design. The state encyclopedia's STATE-01/05/08 entries exist precisely for this.
- The unlabeled icon row is F5 (icon soup) applied to density: icons without referents where text was one attribute away.

### Verification after fixes

- Force each of the four zero-row causes (filters, new workspace, network cut, permission removal) and confirm four distinct renderings with working next actions.
- Load with 5,000 rows: first paint under one second on a mid-tier laptop; scroll at 60fps; sort does not re-request all rows.
- Keyboard: row menu opens with Enter, arrows navigate, Esc closes and focus returns; Delete requires the confirmation.
- Undo: delete three rows, Undo within the window restores all three; after expiry, restore is still possible from an admin log.
- URL round-trip: a filtered, sorted, paginated view shares and reproduces exactly.

---

## 9. Case C-07 - Pricing page with four identical tiers

### Spec read

A pricing page for an unnamed analytics SaaS. Structure:

- Header: "Pricing" with subtext "Simple, transparent pricing that grows with you".
- Four plan cards in a row: Free, Starter, Pro, Enterprise. Each card: plan name, price ($0, $29, $79, "Custom"), a feature list of 12-16 identical-looking checkmark bullets, and one button ("Get started", "Get started", "Get started", "Contact sales"). No card is visually recommended; all four have the same radius, shadow, and background.
- The feature lists overlap heavily: Free lists "Up to 1 project", Starter "Up to 5 projects", Pro "Up to 20 projects", Enterprise "Unlimited"; each card also repeats "Unlimited viewers", "Email support" or "Priority support" or "Dedicated support", "API access" appearing on Pro and Enterprise only.
- Below the cards: a 40-row feature-comparison table collapsed behind an accordion labeled "Compare features", rendered as plain text rows with check/cross glyphs and no group headings.
- FAQ: six questions, four of which restate the feature list.
- Annual/monthly toggle exists at the top; switching it re-renders prices with no indication of what changed, and the toggle's state is lost on navigation to any other page.
- Currency is USD only; there is no tax/VAT note anywhere.

### What works

- A monthly/annual toggle exists and the annual discount is real.
- The comparison table exists, even if buried - most pages skip it entirely.
- "Custom" for Enterprise with a contact route is honest at that tier.

### Issues, ranked by user impact

1. **High - Four identical cards refuse to make a recommendation.** The page's entire job is helping a visitor choose; four equal cards with twelve checkmarks each push the decision back to the visitor. Von Restorff: one card should differ because one plan is the right answer for most buyers. Section 9 item 8's uniform grid logic, applied to the money page.
2. **High - Feature lists that compare by re-listing.** Twelve bullets per card, 80% identical across cards, forces manual diffing - the visitor holds two lists in working memory and looks for the two differences. Miller's Law pays for this immediately. The limit lines ("Up to 1 project") are the actual differentiators and are buried as bullet three of twelve.
3. **High - The buried comparison table has no grouping.** Forty flat rows of check/cross is unreadable in any medium; grouped sections (Usage, Collaboration, Security, Support) are what make a long table scannable. The accordion also hides it from in-page find (browser Ctrl+F does not reach collapsed content reliably).
4. **Medium - The toggle state is lost on navigation.** A visitor toggles to annual, opens the FAQ, comes back, and sees monthly prices with no memory of the choice. Shareable, sticky UI state belongs in the URL (entry point section 5).
5. **Medium - No tax, currency, or regional honesty.** A European buyer discovers VAT at checkout; the page said $29. Pricing pages that understate the total pay for it in refunds and distrust (conflict C-08: goal-gradient vs honesty).
6. **Medium - Four "Get started" buttons** give no guidance about which door to walk through; the button copy is identical where the decision differs.
7. **Low - The FAQ re-lists features** as questions; half of it is the comparison table restated in prose.

### Fixes

**Fix 1 - Recommend one plan, visibly.** Pro gets the "Most teams" treatment: a marked card with a reason, not just a glow - state who it is for and why it is the default:

```html
<article class="plan plan-recommended" aria-labelledby="pro-h">
  <header>
    <h2 id="pro-h">Pro</h2>
    <p class="plan-role">For teams of 2-20 running real projects</p>
    <p class="plan-price"><span data-monthly>$79</span><span data-annual>$63</span>/mo</p>
  </header>
  <button type="button" class="btn-primary">Start 14-day trial</button>
</article>
```

**Fix 2 - Make the cards diffable: limits first, three bullets, one table.** Each card shows its three real differences (projects, retention, support) and points to the table for the rest:

```html
<ul class="plan-diffs">
  <li><strong>20</strong> projects</li>
  <li><strong>24-month</strong> data retention</li>
  <li><strong>Priority</strong> support, 4-hour target</li>
</ul>
<a href="#compare">Full comparison</a>
```

**Fix 3 - Rebuild the table grouped, with a sticky header and honest cells.** Group rows by concern; use values, not bare checks, wherever a number exists:

```html
<table>
  <caption>Compare plans</caption>
  <thead><tr><th scope="col">Feature</th><th scope="col">Free</th>
    <th scope="col">Starter</th><th scope="col">Pro</th><th scope="col">Enterprise</th></tr></thead>
  <tbody>
    <tr><th colspan="5" scope="colgroup">Usage</th></tr>
    <tr><th scope="row">Projects</th><td>1</td><td>5</td><td>20</td><td>Unlimited</td></tr>
    <tr><th scope="row">Data retention</th><td>7 days</td><td>3 months</td><td>24 months</td><td>Custom</td></tr>
    <!-- groups: Usage / Collaboration / Security / Support -->
  </tbody>
</table>
```

**Fix 4 - Persist the billing period and show the honest total.** Annual state lives in the URL; prices carry the billed total and the tax note:

```js
// /pricing?period=annual
const period = new URLSearchParams(location.search).get("period") ?? "monthly";
```

```html
<p class="plan-price">$63/mo - billed $756 yearly + applicable tax</p>
```

**Fix 5 - Differentiate the buttons.** "Start free" (Free), "Start 14-day trial" (Pro), "Talk to sales" (Enterprise) - each button says what happens next (entry point section 8: buttons say exactly what happens).

### Quick wins (under 30 minutes)

- Mark Pro as recommended with a visible reason line; keep styling changes inside the token system.
- Move the three limit bullets to the top of each card list.
- Keep the billing period in the URL and restore it on load.
- Add the tax line under every price.
- Rename the three paid-tier buttons distinctly.

### Fingerprint flags

- Section 9 item 8 (identical card grid) on the pricing page, where its cost is highest.
- F9 (rounded numbers) applies to "grows with you" copy with no number anywhere; the limits are the numbers - surface them.
- The buried table is the generated pattern of "have the artifact, hide the artifact".

### Verification after fixes

- Five-second test: show the page to someone matching the Pro profile; they should name the recommended plan and its monthly price without scrolling.
- Diff test: a visitor comparing Starter and Pro finds the differences in under ten seconds without opening the table.
- Toggle and navigate away and back; annual persists; the URL is shareable.
- Table audit: grouped rows, sticky header, no bare checkmark where a value exists; keyboard and screen reader traversal of the table is coherent (caption, colgroup, scope).
- Checkout math: the advertised total including tax note matches the first checkout screen for three test regions.

---

## 10. Case C-08 - Auth screen with account-enumeration leak

### Spec read

A sign-in/sign-up pair for an unnamed productivity tool. Sign-in page:

- Email field, password field with no show/hide, "Forgot password?" link, "Log in" button.
- Error handling: wrong email shows "No account found with this email"; right email with wrong password shows "Incorrect password. 3 attempts remaining."
- Sign-up page: email, password, confirm password, "Create account" button. If the email already exists: "This email is already registered. Log in instead?"
- Password rules displayed only after a failed submit: "Password must be 8+ characters" - but uppercase, digit, and symbol rules are enforced silently, revealed one per submit ("Password must contain a number").
- Rate limiting: after the 3rd failed attempt the account is locked for 15 minutes with the message "Account locked due to too many attempts. Try again in 15 minutes."
- "Forgot password" flow: entering any email always shows "If that email exists, we've sent a link" - except this tool also shows "Sent! Check your inbox (remember to check spam)" only for existing accounts, and shows nothing for unknown ones after a 2-second pause.
- No password manager support issues were tested; the page uses a custom autocomplete="off" on both fields.
- Focus: after a failed submit, focus is not moved to the first error.

### What works

- The forgot-password surface attempts the standard neutral message, showing the team knows the pattern.
- Account lockout exists, so brute force is at least considered.
- Separate sign-in and sign-up pages follow convention (Jakob's Law).

### Issues, ranked by user impact

1. **Blocker - Enumeration across three surfaces.** Sign-in ("No account found"), sign-up ("already registered"), and forgot-password (timing + spam hint) each answer "does this email have an account?" Attackers harvest credentials with this; so do competitors and stalkers. The entry point's auth preset states the rule: rate-limit messaging that does not leak whether an account exists. Every surface must speak uniformly.
2. **High - Lockout messaging doubles as an attack oracle.** "Incorrect password. 3 attempts remaining" confirms the password is the only wrong thing (account exists, password guessable in N more tries), and the lockout timer tells the attacker exactly when to resume. Lockouts should be silent-ish and unconditional: same generic failure text, cooldowns that do not announce their expiry.
3. **High - Silent password rules, revealed one per submit.** The user learns the rules by failing repeatedly - a guessing game where the server knows the answer. State the rule inline as the user types (or on first focus), and let a password manager generate a compliant value. WCAG 3.3.8 also requires allowing paste - this form's `autocomplete="off"` fights managers outright.
4. **High - No focus management on errors.** After submit fails, focus stays on the button; a screen reader user hears nothing about what to fix. The error summary must receive focus and each message must link to its field (STATE-09).
5. **Medium - Confirm-password field** defeats password-manager autofill and adds a sync failure mode; a show/hide toggle plus the manager's review screen is the modern pattern.
6. **Medium - Lockout punishes the victim of typos and of attackers alike.** 15-minute hard lock from 3 failures lets an attacker lock any known email at will (denial of service on a colleague's account). Progressive delays or CAPTCHA-style friction on repeated failures beat hard locks.
7. **Low - "remember to check spam"** trains delivery-uncertainty; if mail is reliable enough to mention spam, fix deliverability instead.

### Fixes

**Fix 1 - One uniform failure message everywhere.** Sign-in, sign-up, and reset all speak identically, regardless of account existence:

```text
Sign-in failure (any cause):  "That email and password combination doesn't match our records."
Sign-up, existing email:      send a "you already have an account" LINK by email instead of
                              stating it on the page, or show the neutral message above.
Reset request, any email:     always show "If an account exists for that email, a reset link
                              is on its way." - with identical timing (constant-time response).
```

```js
// constant-time: respond identically whether or not the account exists
async function requestReset(email) {
  const account = await db.findAccount(email);
  if (account) await mailer.sendResetLink(account);
  return { status: 200, body: { message: RESET_NEUTRAL } };
}
```

**Fix 2 - Replace attempts-remaining with progressive friction.** No count, no timer announcement; add delay or extra verification after repeated failures:

```js
// delay grows with consecutive failures per IP+email pair; no user-facing countdown
const delayMs = Math.min(base * 2 ** failures, cap);
await sleep(delayMs);
return respond(UNIFIED_FAILURE);
```

**Fix 3 - Password rules up front, manager-friendly.** One field, show/hide, the rule visible from the start, paste allowed, autocomplete correct:

```html
<label for="pw">Password</label>
<input id="pw" type="password" autocomplete="new-password"
       minlength="12" aria-describedby="pw-rule" spellcheck="false">
<p id="pw-rule">At least 12 characters. Spaces and symbols are fine.</p>
<button type="button" aria-pressed="false" aria-controls="pw">Show</button>
```

**Fix 4 - Focus and announce errors correctly.** On failed submit, move focus to the error summary; each summary item is a link to its field:

```html
<div class="error-summary" role="alert" tabindex="-1">
  <p>Fix 1 problem to continue:</p>
  <a href="#email">Email is missing an @ - example: you@company.com</a>
</div>
```

```js
if (errors.length) summary.focus();   // after render
```

### Quick wins (under 30 minutes)

- Replace the two distinct sign-in failure messages with the unified one (string change + branch deletion).
- Remove `autocomplete="off"`; set `autocomplete="username"` and `current-password`.
- Make reset responses uniform and remove the spam hint.
- Add the error-summary focus block.
- Delete the confirm-password field; add the show/hide toggle.

### Fingerprint flags

- Not a visual-fingerprint case: this is the security-craft layer. The tells are behavioral (distinct failure messages, timing deltas, countdown disclosures) and they are exactly what the Security Gate in `collestro-secure` probes before handover.
- Ties to conflict C-03 (Fitts vs security warnings): the secure path must not be the annoying path; uniform messages and manager-friendly fields are both.

### Verification after fixes

- Enumeration test: for five known and five unknown emails, compare sign-in, sign-up, and reset responses - no distinguishable text, status, or timing (measure response deltas; flag anything over ~50ms).
- Lockout audit: no user-facing attempt counts or cooldown timers; the delay curve documented internally.
- Password manager: Bitwarden and iCloud Keychain generate, fill, and update on both pages in one interaction; paste works.
- Screen reader pass: submit with two errors - summary receives focus, items are links, each field is announced with its message.
- Rate-limit load test confirms the delay applies per pair, not globally, and legit users behind shared IPs are not locked out.

---

## 11. Case C-09 - Marketing page that trips every fingerprint

### Spec read

A full marketing site for an unnamed developer-tool startup, five pages deep. This case transcribes the home page, which is the corpus's worst-case scenario - it trips all ten fingerprints at once. It is included because real audits do encounter pages like this, and because seeing all ten tells on one screen makes them easier to recognize individually.

- Fonts: Inter for everything, weights 400/600/700. Headline tracking set wide (-2% is used nowhere; instead ALL-CAPS micro-labels with +8% tracking sit above every section heading).
- Palette: near-black background `#0A0A0B`; single acid-green accent `#B6FF3B` used for text links, buttons, borders, icons, badges, and chart fills simultaneously.
- Hero: eyebrow "BUILD - SHIP - ITERATE" in tracked caps; H1 "Ship faster than ever"; a purple-to-blue gradient button; below, a glassmorphism panel with a fake terminal and a glowing border.
- Structure, top to bottom: hero, logo strip, "FEATURES" section with a 3x2 identical card grid (icon-in-circle, bold title, two-line blurb, each card identical), a stats band ("10,000+ developers", "99.9% uptime", "3x faster"), a testimonial strip (three quotes, avatars, five stars), a "HOW IT WORKS" section with three numbered steps (numbers 1, 2, 3 as pure decoration over content that is not sequential), integrations section (24 identical logo tiles), pricing teaser (three identical cards), a final gradient CTA band ("Ready to supercharge your workflow?"), footer.
- Every section: centered heading, same size, same padding, `fade-slide-up` on scroll with `animation-delay: calc(var(--i) * 100ms)` per child.
- Meta strings use middots: "FAST - SECURE - OPEN SOURCE".
- Copy: "Built for teams who move fast", "Everything you need to ship", "Say goodbye to complexity", "Unlock your team's potential", "Seamless integrations".
- Images: none - all icon glyphs and gradient washes. The product screenshot is a glass card containing lorem-style fake terminal output.
- Dark mode: none - the whole site is the dark mode.
- Numbers in the stats band animate count-up on scroll; the terminal text loops with a blinking cursor forever.

### What works

- Semantic landmarks exist (header, nav, main, footer) and headings are in order.
- The page loads fast by accident: no images, one font family.
- The terminal hero shows product behavior rather than a stock photo - the intent (show the tool) is right even though the execution is glass-and-glow.

### Issues, ranked by user impact

1. **High - The copy is F10 end to end.** "Built for teams who", "Say goodbye to", "Unlock", "Seamless" - not one sentence states what the product does, for whom, at what cost. A visitor cannot answer "what is this?" after reading the whole page. This is the highest-impact issue on the page and it is a writing fix, not a design fix.
2. **High - One acid accent on near-black for everything fails contrast and meaning (section 9 item 2; R-DSN-10).** `#B6FF3B` on `#0A0A0B` is roughly 13:1 for text - loud but legal - yet the same green carries links, buttons, borders, and decoration, so nothing distinguishes action from ornament. Von Restorff inverts: when everything shouts, the accent marks nothing. Body text in soft grey on near-black also fails: `#9CA3AF` on `#0A0A0B` is about 7:1 (passes), but the eyebrow labels at 11px tracked caps in `#6B7280` land near 3:1 - under the 4.5:1 floor.
3. **High - Decorative motion on every section (F7; R-DSN-35, R-DSN-36).** The staggered fade-slide-up on all content means the page is never still while scrolling, the count-up stats delay real information by animation, and the looping terminal violates the five-second pause rule (WCAG 2.2.2). Under `prefers-reduced-motion` the collapse block leaves the count-up numbers at zero unless JS also honors the media query - a common real-world bug this case should be checked for.
4. **High - The 3x2 feature grid says nothing diffable (F3).** Six identical cards with icon-title-blurb are the least informative arrangement of six facts; the product's actual differentiator is invisible among them.
5. **Medium - Template chrome everywhere (F4).** Tracked-caps eyebrows on every heading, middots in meta, decorative step numbers on non-sequential content. Each costs comprehension a little; together they announce "template" to every experienced visitor.
6. **Medium - Rounded stats (F9).** "10,000+", "99.9%", "3x" - no unit context, no comparison, no date. A specific claim with a measurement date outperforms all three.
7. **Low - Gradient CTA band (F8) and glass panel** are the two most dated tells on the page; they cost credibility with exactly the developer audience the copy claims to serve.

### Fixes

**Fix 1 - Rewrite every headline as a claim with a noun in it.** The page needs four sentences total: what it does, for whom, proof, price of entry:

```text
H1:      Deploy preview environments for every pull request
Subhead: Trimmed builds in 40 seconds, preview URLs on every push,
         tear-down when the branch merges. Free for open source.
```

Every section heading states its subject: "Builds", "Previews", "Rollbacks", "Pricing". Delete every eyebrow that does not carry information the heading lacks; keep at most one tracked-caps element on the page (F4's fix).

**Fix 2 - One accent with a job; a real dark palette.** Reshape the palette as tokens: surfaces step up from the background, the accent is spent only on primary actions and true status, links get their own color distinct from the accent:

```css
:root {
  color-scheme: dark;
  --bg: #0f1115;        /* not pure black */
  --surface: #171a21;   /* step, not inversion */
  --surface-2: #20242e;
  --ink: #e8ebf0; --ink-soft: #9aa3b2;   /* 7.6:1 on --bg */
  --line: #2a3040;
  --accent: #4ea1ff;    /* action only */
  --accent-ink: #06121f;
  --link: #7db8ff;      /* links distinct from accent */
  --ok: #3ecf8e; --warn: #e8b45a; --danger: #ff6b6b;
}
```

**Fix 3 - Spend the motion budget once.** Delete per-section reveals and the stat count-ups; keep one orchestrated hero entrance and micro feedback; the terminal prints once, then stops:

```js
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduced) {
  // one entrance: hero only, 400ms total, transform/opacity
}
// terminal: print lines once with a polite live region; no loop, no cursor blink
```

```css
/* count-up replaced by: the number, immediately, with its unit and date */
.stat dd { font-variant-numeric: tabular-nums; }
```

**Fix 4 - Replace the feature grid with one demo plus ranked rows.** The full-width demo is the terminal done honestly (real command, real output); the other five capabilities become a definition list:

```html
<section aria-labelledby="features-h">
  <h2 id="features-h">What it does</h2>
  <div class="demo" role="figure" aria-label="Deploy command and output">
    <!-- real command, real 12-line output, monospace, selectable text -->
  </div>
  <dl>
    <div><dt>Rollbacks</dt><dd>One click to the previous build; 30-day history.</dd></div>
    <!-- four more rows -->
  </dl>
</section>
```

**Fix 5 - Stats become checkable claims.** One line, specific numbers, dated:

```html
<p class="proof">Median build 41 s, p95 96 s - measured on the public build queue,
  October 2025. <a href="/method">How we measure</a>.</p>
```

### Quick wins (under 30 minutes)

- Replace the H1, subhead, and all six fingerprint phrases with subject claims (Fix 1's strings).
- Delete all eyebrows except one; remove middots from meta strings.
- Stop the terminal loop and the count-ups; print once, show final numbers.
- Swap the acid green for the token palette in Fix 2; make links use `--link`.
- Remove the glass border and the gradient button; one primary button, token-styled.

### Fingerprint flags

All ten, by number: 1 (near-black + single acid accent), 2 and 7 share the purple-blue gradient button and glass panel (F2), 3 is partially present via the numbered steps, 4 (SaaS-card kit) and F3 (identical grid), 5 (F4 template chrome: eyebrows, middots, "WORD - fragment"), 6 (F9 rounded stats), 8 (F3 grid + F8 testimonial and CTA band), 9 (every section centered, same rhythm), 10 (F10 stock copy). F1 (Inter sandwich) and F5 (icon soup) complete the set. The 60-second de-default pass in [anti-default.md](../references/anti-default.md) was written for pages like this.

### Verification after fixes

- Grep the rebuilt markup: no `linear-gradient`, no `calc(var(--i)`, no tracked-caps eyebrows beyond one, no middots, no fingerprint phrases.
- Contrast log: every text/background pair computed; the 11px class no longer exists.
- Motion audit: total animation count on the home page is one entrance plus interactive feedback; reduced-motion emulation shows the full page instantly with all information present (R-DSN-38 parity).
- Five-second test: a stranger can state what the product does, for whom, and the entry price.
- The stats line's measurement method link resolves to a real method page; the numbers are reproducible.

---

## 12. Case C-10 - Dark mode done as a color inversion

### Spec read

A project-management web app that shipped "dark mode" by inverting its light theme at runtime with a CSS filter and a few swapped variables. What the spec shows:

- Implementation: `filter: invert(1) hue-rotate(180deg)` on `html`, plus a manual re-inversion list for images and videos (class `.no-invert`).
- Resulting palette: background `#000` pure black; surfaces pure white inverted to `#000` with images flipped back to their light-theme appearance inside dark chrome; brand blue `#2563EB` inverted to a orange-ish `#EB9C14` that is now used for links, primary buttons, and badges; the danger red inverts to a cyan that no longer reads as danger; success green inverts to magenta.
- Shadows: light-theme white shadows (`rgba(255,255,255,.2)`) inverted into dark smudges; some cards show both a dark shadow and a light shadow.
- Charts: chart backgrounds re-inverted (correct colors) sitting on inverted chrome; axis text in the charts is light-theme grey `#6B7280` on the re-inverted white - correct inside charts, wrong everywhere else.
- Native controls: date pickers, scrollbars, and context menus render light (no `color-scheme` set), so every dropdown is a white flash.
- Toggle: a moon/sun icon button with no state text; the choice persists via `localStorage` even for users whose OS says otherwise; no `prefers-color-scheme` default at all.
- Charts, code blocks, and the logo are inside `.no-invert`, so they keep light backgrounds inside dark cards - six visual zones of mismatch per screen.

### What works

- Shipping dark mode at all acknowledges the preference exists.
- The toggle persists, so at least the choice is remembered.
- Re-inverting media shows the team noticed the filter's collateral damage, even if the fix list is incomplete.

### Issues, ranked by user impact

1. **Blocker - Semantic colors inverted into nonsense (R-DSN-11).** Danger red became cyan; success became magenta; links and badges share an orange that belongs to nothing. Status semantics are the app's working language - a user glancing at "cyan = danger" learns the wrong language or stops trusting the display. Color-carrying meaning must be redesigned per theme, not filtered.
2. **High - Pure black background with inverted-white text.** `#000` with `#fff` text maximizes halation for astigmatic and low-vision readers and produces vibrating edges on OLED. The surface-ramp pattern (bg, surface, surface-2 at distinct lightness steps, desaturated ink) exists precisely because the readable dark theme is never an inversion.
3. **High - Native controls render light (no `color-scheme`).** Every date picker, scrollbar, autofill dropdown, and `<select>` popup is a white flash inside a dark app - the single most reported dark-mode complaint, and a one-line token fix.
4. **High - The three-zone problem: charts, code, media re-inverted inside inverted chrome.** The result is light panels floating in dark cards with mismatched radii, shadows, and text colors - six mismatch zones per screen. Charts and code need dark-specific palettes (series colors re-picked for dark surfaces), not exemptions.
5. **Medium - Shadows inverted into smudges.** Light-theme `rgba(255,255,255,.2)` shadows become grey veils; elevation logic collapses. Elevation in dark themes is re-expressed (surface steps plus subtle top-edge highlights), not filtered.
6. **Medium - The toggle ignores the OS and never auto-switches.** `localStorage` only, no `prefers-color-scheme` default, no system option. Users whose OS is dark see a blinding light app on first load; the moon/sun icon has no text, so screen readers announce an unlabeled button.
7. **Low - Brand color drift.** The inverted brand blue reads as amber - the brand's logo (un-inverted, blue) and its buttons (inverted, amber) now disagree on what the brand color is.

### Fixes

**Fix 1 - Delete the filter; build a real dark ramp.** The inversion filter is removed entirely; dark mode becomes a second set of color tokens derived by the ramp rules - desaturate, step the surfaces, keep semantics:

```css
:root {
  color-scheme: light dark;
  --bg: #f6f7f9; --surface: #ffffff; --surface-2: #eef0f3;
  --ink: #1a1d23; --ink-soft: #5c6470; --line: #d5d9e0;
  --accent: #2050e0; --danger: #b3261e; --ok: #1b6e3d; --warn: #8a5a00;
}
@media (prefers-color-scheme: dark) {
  :root {
    color-scheme: dark;
    --bg: #101318; --surface: #181c23; --surface-2: #212731;
    --ink: #e6e9ee; --ink-soft: #9aa3b0; --line: #2e3540;
    --accent: #6ea8ff; --danger: #e4695f; --ok: #5cb87f; --warn: #d9a441;
  }
}
```

Rules applied: every color token redefined (R-DSN-14); body text 4.5:1 and boundaries 3:1 computed per theme; status colors keep their hue family (danger stays red-family) while adjusting lightness for dark surfaces; the accent stays in the brand's hue, lightened, not rotated.

**Fix 2 - Give charts, code, and media their own dark palettes.** No exemptions; each sub-surface gets theme-aware tokens:

```css
.chart { background: var(--surface); }
.chart .axis { stroke: var(--line); }
.chart .series-1 { color: var(--accent); }
/* series colors chosen per theme: light uses saturated steps,
   dark uses lighter steps with distinct lightness, checked for 3:1
   against --surface, and distinguishable in grayscale */
pre, code { background: var(--surface-2); color: var(--ink); }
```

**Fix 3 - Fix the toggle: three states, OS default, labeled.**

```html
<button type="button" aria-label="Theme: system. Activate to change">
  Theme: system
</button>
```

```js
const stored = memoryStore.get("theme");   // in-artifact: no localStorage
const theme = stored ?? "system";
function apply(t) {
  document.documentElement.dataset.theme = t;   // "light" | "dark" | "system"
}
matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", () => { if (theme === "system") apply("system"); });
```

(If the artifact runs where storage is disallowed, the preference lives in memory for the session; the corpus's artifact rule prohibits `localStorage` in Claude artifacts.)

**Fix 4 - Re-express elevation for dark.** Surface steps replace white shadows; a subtle top edge marks raised elements:

```css
:root { --elev-1: 0 0 0 1px var(--line);
        --elev-2: 0 0 0 1px var(--line), 0 1px 0 0 var(--line);
        --elev-3: 0 0 0 1px var(--line), 0 8px 24px rgb(0 0 0 / .35); }
@media (prefers-color-scheme: dark) {
  :root { --elev-2: 0 0 0 1px var(--line);
          --elev-3: 0 0 0 1px var(--line), 0 8px 24px rgb(0 0 0 / .6); }
}
```

### Quick wins (under 30 minutes)

- Add `color-scheme: light dark` and the meta equivalent; native controls stop flashing white immediately.
- Re-map the four semantic colors (danger, ok, warn, links) to their correct hue families under the filter as a stopgap, with the full ramp scheduled.
- Give the theme button an `aria-label` with the current state.
- Default to `prefers-color-scheme` when no stored preference exists.
- Remove white shadows in dark via the elevation tokens above.

### Fingerprint flags

- Section 9 item 2's cousin: the inverted near-black theme is what generators produce when asked for "dark mode" without a subject. R-DSN-11 is the rule this case violates in full.
- The moon/sun icon-only toggle with no state is F5's smallest instance: an icon where a label was free.

### Verification after fixes

- Contrast matrix: every token pair computed in both themes; log attached to the audit.
- Semantic check: screenshot both themes at the five status-bearing screens; danger/ok/warn/link identities survive in grayscale.
- Native-control sweep: open every date picker, select, scrollbar, and context menu in both themes - zero white flashes.
- Surface-ramp check: bg, surface, surface-2 distinguishable by step, not by shadow; halation spot-check on a text-heavy screen.
- Toggle behavior matrix: OS dark first visit (dark), stored light with OS dark (light), stored system with OS switching live (follows), fresh profile (system).

---

## 13. Case C-11 - Form with placeholder-only labels

### Spec read

An "Invite your team" modal in an unnamed collaboration product, desktop and mobile. Six fields, all styled the same way:

- Each field shows only grey placeholder text inside the input: "name@company.com", "Full name", "Role (optional)", "Personal note", "Team", "Send a copy to yourself".
- No `<label>` elements exist in the markup; the placeholders are the labels.
- Two fields have helper text visible only as a tooltip icon with a hover popup ("Personal note supports emojis").
- The Role field uses a placeholder "Role (optional)" as the only indicator that it is optional; all other fields are required, but nothing marks them required either - the form simply fails silently on empty submit and shakes the modal.
- The Team field is a free-text input that silently creates a new team if the text does not match an existing one; a typo like "Enginnering" creates a duplicate team with no warning.
- Placeholder styling: `#B0B7C3` on `#FFFFFF` - roughly 1.9:1 contrast.
- On focus, the placeholder disappears; the user who paused mid-typing returns to six empty boxes and must remember which was which.
- Error handling: after submit, failed required fields get a red border; the message "Please fill in all required fields" appears once at the bottom of the modal.
- Autofill: the email field autofills, then the filled value renders in the same grey as the placeholder was, because the app styles `input` (not just `::placeholder`) with the light grey - users routinely report "it looks empty but sent anyway".
- The "Send a copy to yourself" field is actually a checkbox rendered as a text input by mistake, so it accepts typed text and ignores it.
- Mobile: iOS zooms the whole modal on focus because the inputs are 14px.

### What works

- Six fields for an invite is a reasonable count; the flow's intent is small and completable.
- There is a marked-optional field ("Role"), so the team thought about requiredness - the execution just never landed it in markup.
- Tooltip helper hints exist, meaning someone wanted to answer questions before they were asked.

### Issues, ranked by user impact

1. **Blocker - Labels exist only as placeholders (R-DSN rule; entry point section 5).** Placeholder-as-label fails three audiences at once: screen readers may read the placeholder as a value or skip it; users who start typing lose the label; users reviewing a completed form (the autofill case above) see grey mush that reads as empty. The visible, persistent label is the cheapest accessibility fix in all of interface design and its absence is the highest-cost.
2. **Blocker - The grey-on-filled-value bug turns correct data into invisible data.** Styling the input itself at 1.9:1 means filled values look like empty placeholders. Users hit send, believe nothing happened, and re-send - duplicate invites; or they abort, believing the form is broken. A form that displays its own data at 1.9:1 contrast is failing at its one job: showing what was entered.
3. **High - The optional/required distinction is invisible.** "Role (optional)" is the only hint; five unmarked fields are implicitly required, and empty-submit fails with one distant message and no per-field targets. WCAG 3.3.2 (labels or instructions) and 3.3.1 (error identification) both fail here.
4. **High - The typo-swallows-a-team behavior.** Free-text "Team" that silently creates "Enginnering" as a new team produces data damage that outlives the session: duplicates in every downstream list, a settings cleanup task, permissions assigned to the wrong group. The field should autocomplete against existing teams and require explicit confirmation before creating one.
5. **High - The broken checkbox.** "Send a copy to yourself" accepting text and ignoring it is a functional defect born of markup copy-paste - and it demonstrates why placeholder-styled forms and semantic controls drift apart: nothing in the styling layer can catch a control that lies about its type.
6. **Medium - Tooltip-only helper text.** Hover-only disclosure fails touch (no hover), keyboard (not focusable in this implementation), and screen readers (no association). WCAG 1.4.13 requires hover content to be dismissible, hoverable, and persistent - a tooltip that vanishes on pointer-out fails all three in practice.
7. **Medium - iOS zoom on 14px inputs.** Focus triggers a zoom jump because inputs are under 16px; the modal's layout shifts under the user's finger mid-entry.
8. **Low - The shake animation on failed submit** is decoration where the user needed location: which field, what rule.

### Why this pattern keeps happening

Placeholder-only labels happen because a mockup looks cleaner without labels and nobody diffs the mockup against the accessibility contract. The design pressure is real (six labels above six inputs doubles the modal's visual weight), which is why the fix is not "add labels and look worse" but "restructure so labels are free": floating labels that start in the placeholder position and persist above the filled input, or a two-column grid where label and input sit on one row for short fields. The rule to hold: the label is persistent, programmatically associated, and visible without interaction.

### Fixes

**Fix 1 - Real labels, associated, persistent, always.**

```html
<div class="field">
  <label for="invite-email">Work email</label>
  <input id="invite-email" name="email" type="email" required
         autocomplete="email" inputmode="email"
         aria-describedby="email-hint">
  <p id="email-hint" class="hint">One invite per address; you can edit roles later.</p>
</div>
```

```css
.field label { display: block; font-size: var(--step--1); color: var(--ink-soft); }
/* placeholders are examples, never labels: lower contrast floor applies,
   but still legible (>= 3:1) and never used to convey requiredness */
.field input::placeholder { color: var(--ink-soft); opacity: .8; }
.field input { color: var(--ink); font-size: 1rem; }  /* 16px: no iOS zoom */
```

**Fix 2 - Requiredness stated once, at the top; optionality per field.** A single line above the first field replaces per-field asterisk noise, and optional fields say so in their label:

```html
<p class="form-note">All fields are required unless marked optional.</p>
<!-- Role field -->
<label for="invite-role">Role <span class="opt">(optional)</span></label>
```

**Fix 3 - Per-field validation with adjacent, specific messages.** Validate on blur, then on change after first error; each message states the fix:

```js
const rules = {
  email: v => v.includes("@") ? "" : "Add the @ - like name@company.com",
  name:  v => v.trim() ? "" : "Enter the person's name so the invite says who they are",
};
```

```html
<p class="field-error" id="email-error" hidden>
  Add the @ - like name@company.com
</p>
```

The shake is deleted; focus moves to the first failing field.

**Fix 4 - Team field autocompletes; creation is explicit.**

```html
<label for="invite-team">Team</label>
<input id="invite-team" name="team" role="combobox"
       aria-expanded="false" aria-controls="team-list"
       aria-autocomplete="list" autocomplete="off">
<ul id="team-list" role="listbox" hidden>
  <li role="option" aria-selected="false">Engineering (24 members)</li>
  <li role="option" aria-selected="false">Support (9 members)</li>
</ul>
```

```js
// no exact match -> do NOT create silently
if (!exactMatch && value) {
  showConfirm(`Create a new team called "${value}"?`,
              "Existing teams are listed above; pick one to avoid duplicates.");
}
```

**Fix 5 - The checkbox becomes a checkbox.**

```html
<label class="check">
  <input type="checkbox" name="copy-self">
  <span>Send me a copy of this invite</span>
</label>
```

**Fix 6 - Helper text joins the label, not a tooltip.** The "supports emojis" note becomes visible hint text or `title`-free inline copy; if a tooltip must exist, it is keyboard-focusable, dismissible with Esc, and stays while hovered (WCAG 1.4.13).

### Quick wins (under 30 minutes)

- Add six `<label for>` elements and the one-line requiredness note.
- Fix the input color bug: style `::placeholder`, not `input`; raise input font to 16px.
- Replace the fake checkbox with a real one.
- Move focus to the first error on submit; delete the shake.
- Mark Role as optional in the label; leave the placeholder for the example only.

### Fingerprint flags

- Placeholder-as-label is a generator signature because generators optimize mockup cleanliness; R-DSN rules on forms and the entry point section 5 both name it as a violation.
- The tooltip icon row is F5's micro form: an icon affordance where a sentence was cheaper.
- No palette fingerprints here - this case shows the corpus's other axis: generic implementation, not generic styling.

### Verification after fixes

- Screen reader pass (two engines): every field announces label, requiredness, hint, and error in order; the combobox announces the list and its selection.
- Autofill test: fill all fields with a password manager and confirm values render at full ink contrast; nothing reads as empty.
- Focus test: tab through the modal - placeholder persistence irrelevant, labels always visible; 16px inputs do not trigger iOS zoom.
- Team flow: select existing team via keyboard; type a near-miss and confirm the create dialog appears with the exact string echoed; cancel leaves no team created.
- Error path: submit empty - focus lands on the first invalid field; each message is specific; corrected fields re-validate on change.
- Contrast log: labels, values, hints, and errors all computed and recorded.

---

## 14. Case C-12 - Premium hero with five competing elements

### Spec read

A hero section for an unnamed luxury-goods brand's flagship product page, desktop 1440px. Everything below is visible in the first viewport simultaneously:

1. An announcement bar at the top: "FREE SHIPPING THIS WEEKEND ONLY" scrolling horizontally in a marquee loop, amber background.
2. The site header: nav with ten links, a search icon, a wishlist heart with badge count, a cart icon with badge, and a "Book an appointment" pill button.
3. A full-bleed autoplay background video (12 seconds, muted, looping) behind the entire hero, with product and model in slow motion.
4. The headline, set in the brand serif over the video: "Timeless Craft, Reimagined" - then a rotating headline carousel that cycles three taglines every 3 seconds with a fade.
5. A primary CTA "Add to Bag" and a secondary "Explore the Collection", plus a third text link "Watch the film".
6. A countdown timer chip ("Offer ends in 04:12:33") ticking live next to the CTA.
7. A trust-badge row under the CTA: eight monochrome logos and seals (payment, warranty, "featured in" press logos) at 28px each.
8. A floating chat bubble in the bottom-right corner with a pulsing red notification dot.
9. A cookie-consent banner covering the bottom third of the viewport on first visit, with two dense paragraphs of legal text and three buttons.
10. Product price and "In stock" status - the two facts a shopper most needs - rendered below the fold entirely.

The video, marquee, rotating taglines, countdown, and chat pulse all move at once. The headline is white on the video with no scrim; when the video shows the bright segment, contrast drops below 2:1. The cookie banner takes focus on load. All five moving elements have independent animation timelines.

### What works

- The brand's serif headline and the video's art direction are genuinely premium; the materials are right.
- "Watch the film" respects that some visitors want the full video experience as a choice.
- The appointment booking in the header matches luxury retail's service model.

### Issues, ranked by user impact

1. **Blocker - The price is below the fold while five decorations compete for the first viewport.** A product page hero's job (section 12: e-commerce preset) is product, price, and primary action visible together. The user must scroll past ten competing elements to learn the price. Every element above is a claim on attention; the one fact that closes sales is absent from the view it should anchor.
2. **Blocker - Five simultaneous animations (R-DSN-35, R-DSN-36).** Marquee, looping video, rotating taglines, live countdown, pulsing chat dot: attention is spent in five directions at once, so it lands nowhere. Selective attention research says users screen out competing motion - which means the marquee's shipping message, the page's one time-sensitive claim, is exactly what gets filtered.
3. **High - White headline on video without a scrim fails contrast in the bright segment.** Text over moving media needs a guaranteed floor: a scrim or a solid panel, because the background's luminance is not under the designer's control frame by frame.
4. **High - The rotating tagline carousel destroys reading.** Three taglines at 3 seconds means most visitors never finish reading one; the carousel also swaps the h1's text content, which screen reader users experience as unannounced content replacement.
5. **High - The cookie banner grabs focus and covers a third of the view.** Focus hijack on load disorients keyboard users; the banner over the CTA delays the primary action. Consent patterns need one line and two buttons, placed to avoid covering the primary action.
6. **Medium - The countdown chip contradicts the marquee and cheapens the brand.** Luxury retail sells scarcity through craft and service, not ticking timers; a weekend shipping promo rendered as an e-commerce urgency widget conflicts with the appointment-booking, "timeless" positioning (conflict C-24: urgency patterns vs trust).
7. **Medium - The eight-logo trust row at 28px** is unreadable and uncountable - it reads as texture, not proof. One named guarantee ("Lifetime servicing included") outperforms eight seals.
8. **Medium - The chat pulse** is a third urgency signal; notification dots on a proactive chat bubble train dismissal of the notification system that matters elsewhere.

### Fixes

**Fix 1 - Restore the hero's contract: product, price, one action.** The video becomes a static poster frame (autoplay removed); taglines collapse to one; the price and stock join the CTA:

```html
<section class="hero">
  <img class="hero-poster" src="flagship-still.jpg" width="1600" height="900"
       alt="The Meridian watch on slate, natural light" fetchpriority="high">
  <div class="hero-panel">
    <p class="eyebrow">Meridian collection</p>
    <h1>The Meridian 39</h1>
    <p class="price" aria-label="Price 2,450 euros">$2,450 - <span class="stock">In stock</span></p>
    <button type="button" class="btn-primary">Add to Bag</button>
    <a class="film-link" href="/film">Watch the film (2 min)</a>
  </div>
</section>
```

The eyebrow carries information (collection name) - that is what earns a tracked-caps element its single slot (F4's rule).

**Fix 2 - Guarantee text-over-media contrast with a scrim.** If media stays in the hero at all:

```css
.hero { position: relative; }
.hero::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(to top, rgb(12 14 16 / .72), rgb(12 14 16 / .1) 55%);
}
.hero-panel { position: relative; z-index: 1; }  /* text above scrim */
```

**Fix 3 - Move urgency to its one honest home.** The shipping deadline becomes static text with a date, near the CTA where the decision happens - no marquee, no countdown:

```html
<p class="ship-note">Order by Sunday Nov 10 for free delivery before Friday.</p>
```

**Fix 4 - The cookie banner: one line, two buttons, no focus steal.** Focus stays on the page; the banner is a footer-anchored strip announced politely:

```html
<div class="consent" role="region" aria-label="Cookie consent">
  <p>We use cookies for cart and analytics. <a href="/privacy">Details</a></p>
  <button type="button">Accept</button>
  <button type="button">Essential only</button>
</div>
```

**Fix 5 - Trust becomes one sentence.** The eight seals compress into one guarantee line in the panel; the press logos move to a quiet press section below the fold where they can be legible:

```html
<p class="guarantee">Serviced for life at any Meridian atelier.</p>
```

**Fix 6 - The chat bubble loses the pulse and gains a label.** It renders as a quiet "Chat with a client advisor" pill; no simulated urgency.

### Quick wins (under 30 minutes)

- Pause the video autoplay; ship the poster frame (an `img` with `fetchpriority="high"`).
- Kill the marquee; static ship-by line with the date.
- Stop the tagline rotation; pick the strongest tagline.
- Add the scrim and re-check the headline contrast in the brightest video segment.
- Move price and stock into the hero panel.
- Remove the chat pulse; label the bubble.

### Fingerprint flags

- Not a generator template case - this is the "premium" brief misread as accumulation. The corpus's answer is section 14: one signature move (the poster frame with the serif headline and the price) and everything else quiet.
- The marquee, countdown, and pulse are urgency-pattern tells (F10's behavioral cousin); the eight-logo row is F9's trust-inflation form.
- The rotating h1 is also an SEO and accessibility defect: one h1 whose text changes is one h1 that says nothing stable.

### Verification after fixes

- First-viewport inventory: product name, price, stock, and Add to Bag all present without scroll; nothing else moves.
- Motion audit: zero autoplaying elements; the only animation is the 120-220ms feedback layer (hover, press).
- Contrast: headline over the brightest poster segment computes >= 4.5:1 with the scrim.
- Cookie banner: never receives focus on load; Accept and Essential-only both work; the choice persists per policy without re-prompting on every visit.
- Screen reader: h1 stable; price announced with the label; the consent region announced politely, not assertively.
- Conversion instrumentation: hero add-to-bag rate and scroll-to-price rate measured for two weeks against the old hero.

---

## 15. Cross-case index and reuse notes

### Case-to-surface map

| Case | Surface | Top blocker | First fix to ship |
|---|---|---|---|
| C-01 | SaaS landing | Content-free hero promise | Rewrite H1 and subhead as claims |
| C-02 | Dashboard | Anomalies not answerable in 3s | Alert band above the KPI grid |
| C-03 | Checkout | Forced account at purchase | Guest checkout, account offer after |
| C-04 | Settings | Eleven arbitrary tabs, mixed save model | Four task-based groups, one save model |
| C-05 | Mobile onboarding | Marketing slides before value | First screen is the product |
| C-06 | Admin table | Blank body means four things | Distinct empty/error/no-results states |
| C-07 | Pricing | No recommendation among equals | Mark and justify one plan |
| C-08 | Auth | Enumeration on three surfaces | One uniform failure message |
| C-09 | Full marketing site | Copy says nothing | Claims with nouns, delete fingerprints |
| C-10 | Dark mode | Inverted semantics | Real surface ramp, delete the filter |
| C-11 | Form | Placeholder-only labels + grey values | Real labels, fix input color |
| C-12 | Product hero | Price below fold, five animations | Poster frame, price in panel, one motion |

### Fingerprint coverage

Each F-number of [anti-default.md](../references/anti-default.md) appears in at least one case, so the library can serve as recognition training:

- F1 (font sandwich): C-01, C-09. F2 (gradient hero): C-01, C-09. F3 (identical cards): C-01, C-02, C-05, C-07, C-09. F4 (eyebrow chrome): C-09, C-12. F5 (icon soup): C-01, C-06, C-10, C-11. F6 (stock mint/imagery): C-01, C-05. F7 (decorative motion): C-09, C-12. F8 (testimonial band): C-01, C-09. F9 (rounded numbers): C-01, C-02, C-07, C-09, C-12. F10 (empty promises): C-01, C-09.
- Section 9 items not covered by an F-number: item 3 (broadsheet) is deliberately absent from these cases - pair this library with a real audit to practice it.

### Threads that recur across cases

1. **The blank state is the most common lie in data UI.** C-02 (fresh numbers), C-06 (blank table), and the empty-workspace variants inside C-03 and C-04 all punish the same moment: first use. The state encyclopedia's STATE-01/05/08 exist because of this thread.
2. **Hierarchy debt is the default failure of "professional" surfaces.** Fourteen equal KPIs, four equal plans, six equal cards, five equal slides: whenever a surface refuses to rank, users pay with working memory. The fix is always the same move: name the one thing that matters, demote the rest.
3. **State that matters lives in the URL.** C-06 (filters, sort, page) and C-07 (billing period) both lose user decisions on navigation; both fixes are one serializer away.
4. **Every destructive action needs count, confirm, and undo.** C-06's bulk delete and C-04's account deletion are the same pattern at different stakes.
5. **Uniform failure messages are both a security fix and a UX fix.** C-08's enumeration work and C-03's error wall converge on the same principle: the system's response must be consistent enough to be trustworthy.
6. **Motion budgets are violated by accumulation, not by one bad animation.** C-09 and C-12 each have five; the fix is always subtraction to one orchestrated moment.
7. **The primary job belongs in the first viewport.** C-02 (is anything wrong), C-12 (price), C-01 (the promise): every blocker case starts with a hero or header band that spent its space on something else.

### Adapting a case to a nearby surface

- C-03's field-cuts generalize to any intake form: cut to what the decision needs, derive the rest, validate adjacent. C-11 supplies the label and validation mechanics.
- C-06's four-state emptiness generalizes to search results (STATE-08), list pages, and report viewers; the wording changes, the four causes (no data, no match, error, no permission) do not.
- C-07's recommendation logic generalizes to any choice screen: plan pickers, template galleries, import dialogs. Mark one, justify it in one line, diff the rest.
- C-10's ramp method applies to any theming work, including high-contrast and forced-colors variants; the token discipline is identical.
- C-12's attention budget generalizes to every hero: one claim, one proof, one action, and motion only as feedback.

### What this library deliberately does not cover

- Subject-derived visual direction (the six token worlds in [tokens.md](../references/tokens.md) own that).
- The critique process itself (workflow 9 of [design-workflows.md](../workflows/design-workflows.md) owns the steps; the FAQ's index by problem owns symptom lookup).
- Security beyond the auth surface: enumeration is the only security case here because it is the one where UX and security are the same work; the rest belongs to the Security Gate (`collestro-secure`).
- Native iOS and Android platform conventions: C-05 touches them; [design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) carries the platform notes.

### Using the library in review practice

- Before critiquing a real screen, read the closest case and predict its top blocker; then check the real screen. Calibration beats checklist-recitation.
- When a stakeholder disputes a finding, cite the case number as precedent: "this is C-03's forced-account pattern; the fix shipped there was guest checkout". Precedents keep arguments short.
- When a case's fix conflicts with a product constraint (a legal requirement for the birth-year field, an enterprise mandate for the account wall), record the constraint in the critique and design the best version of the constraint - the library teaches diagnosis, not obedience.
- New cases join this file, never a second file; each follows the seven-part rhythm and names its fingerprints, so the coverage table above stays true.

### Severity calibration drills

Severity drift is the most common failure of working critiques: everything becomes "high" and the list stops steering. The drills below calibrate against the twelve cases; run one when a critique's severity column feels wrong.

**Drill 1 - The counterfactual test.** For each finding, ask: if we shipped the release with this issue unfixed, what measurably happens? A blocker has a concrete counterfactual (orders not placed, data corrupted, users excluded). A high has a repeatable cost (extra clicks on the primary path, an error state hit weekly). A medium has an occasional cost. A low is trust erosion only. C-03's forced account passes the counterfactual as a blocker because the measurable event is cart abandonment; C-01's rounded stat fails it as a blocker and lands as medium - both conclusions are forced by the test, not by taste.

**Drill 2 - The frequency-times-severity trade.** When two findings tie on counterfactual strength, multiply by frequency on the primary path. C-02's proportional figures (every dashboard use) outrank C-02's search-only-queries-docs (occasional) even though both are "high" candidates. The drill prevents the classic error of promoting a rare-but-dramatic issue above a boring everyday tax.

**Drill 3 - The exclusion check.** Any issue that excludes a class of users (no keyboard path, contrast failure, motion sickness trigger, enumeration leak) floors at high, because the affected users are finished, not slowed. C-08 and C-11 both contain issues that pass this check; notice their "blocker" ratings all come from it.

**Drill 4 - The five-minute fix flip.** If a finding's fix takes under thirty minutes, it does not get promoted for ease - but it must appear in the quick-wins list, separate from the ranking. Mixing the two lists is how critiques get judged by effort instead of impact and slowly become task lists for whoever is available.

### Finding wording patterns

A finding survives the meeting when it is specific, evidenced, and tied to a rule. The patterns below are extracted from the cases; each is one sentence shape plus one example from the corpus.

- **The measured violation:** state the metric, the floor, and the gap. "White on #7C3AED is 4.0:1; body text needs 4.5:1 (R-DSN-09)." Numbers do not argue.
- **The named user cost:** state who pays and what they lose. "A screen reader user hears no error because focus stays on the submit button (C-08, fix 4)."
- **The fingerprint citation:** state the generated-UI pattern and its tell in code. "All fourteen cards share one radius and one shadow - section 9 item 6's dashboard form."
- **The rule anchor:** attach the rule number so the debate is about the rule, not taste. "R-DSN-35 requires motion to answer an action; the marquee answers nothing (C-12)."
- **The precedent:** point at the case that already solved it. "This is C-06's blank-table pattern; the fix is four distinct empties."
- **The scoped concession:** name what the current design gets right, so the critique reads as calibration rather than rejection. Every case in this file opens with it.

Anti-patterns in finding wording: "make it pop", "the UX feels off", "users won't like this", and any sentence whose subject is the reviewer's preference instead of the user's cost. If a finding cannot name who pays, it is an opinion and belongs in the craft notes, not the ranked list.

### Common pushback and the prepared response

Real critiques end in a conversation. The responses below are drawn from the cases and pre-loaded with their evidence.

**"The brand wants the gradient/grand/urgency."** Brand is a constraint, not an exemption from contrast and motion rules (R-DSN-09, R-DSN-35). C-12 shows urgency moved to one honest line; C-01 shows the palette kept while the gradient's job (energy) is done by typography and proof instead. Ask what job the element does, then propose the version that does the same job legally.

**"We'll fix accessibility later."** C-11's grey-value bug demonstrates why "later" costs more: the defect produced duplicate invites, a support queue, and distrust before anyone filed an accessibility ticket. The fix took one CSS line. Accessibility floors are also legal floors; WCAG 2.2 AA is in the frame constraints by default.

**"It matches the template / the generator's output."** That is the finding, not the defense. C-09 exists to show the full set of tells on one page; the 60-second de-default pass is the response.

**"The data will fill in later; the empty states are premature."** C-06 is the counterexample: the blank table shipped and every cause of emptiness became indistinguishable. Empty states are specifications of the data contract, not polish.

**"We measured engagement up after the redesign."** Engagement metrics rise with manufactured urgency and manipulation (C-12's countdown); pair the metric with its cost - returns, unsubscribes, support volume, and trust surveys - before claiming victory. The Peak-End rule argues for ending flows well, not for ending them loudly.

**"That's a developer problem, not design."** The 5,000-row DOM table (C-06), the double-submit (C-03), and the enumeration timing (C-08) are all design decisions with implementation consequences. The corpus's position is that the critique names the user-visible symptom, the fix names the layer - and both belong in the same finding.

### The 30-minute rapid critique script

For a screen with no prior audit, the script below produces a defensible first-pass critique in thirty minutes. It is the compressed version of workflow 9, using the cases as reference tables.

```
Minutes 0-5   Frame: what is the screen's one job? Write it down.
              Check the first viewport: is the job's primary action present?
              (C-02, C-12 for the failure modes)

Minutes 5-10  States: find loading, empty, error, no-results.
              Force each one if a render tool exists.
              (C-06 for the blank-table lie; state encyclopedia for the list)

Minutes 10-15 The primary path by keyboard only: complete it, count
              focus losses, note every dead end. (C-03, C-11)

Minutes 15-20 Measure: contrast of every text/background pair in the
              first viewport and on errors; target sizes; input font size.
              (C-01, C-10, C-11)

Minutes 20-25 Motion and data: count simultaneous animations; check the
              reduced-motion path; check numbers for tabular figures and
              comparisons. (C-02, C-09, C-12)

Minutes 25-30 Rank: apply the counterfactual test; write top five findings
              in the section 2 format; pull quick wins out; name fingerprints.
```

The script's output is deliberately short: top five, quick wins, fingerprints, verification plan. A critique longer than that is a redesign proposal wearing a critique's clothes; park the rest as backlog with case references.

### Case-to-rule map

The rule catalog's sixty rules surface unevenly in real screens; this map shows which cases exercise which parts, so a reviewer can jump from a rule to a worked example.

- R-DSN-01..06 (framing): exercised indirectly by every case's "what works" section; C-09 shows the cost of skipping framing entirely.
- R-DSN-07..14 (tokens): C-01 (raw gradient hex), C-09 (one accent, no ramp), C-10 (the full token redefinition), C-11 (placeholder vs input styling).
- R-DSN-15..20 (typography): C-01 and C-09 (the Inter sandwich; tracked-caps eyebrows), C-02 (tabular figures), C-06 (11px table type).
- Layout and responsive rules: C-12 (first-viewport contract), C-04 (density and grouping), C-03 (mobile summary behavior).
- Interaction and state rules: C-03 (validation, double submit), C-06 (four empties, bulk confirm, undo), C-11 (labels, errors, focus), C-02 (staleness, drill-downs).
- Motion rules R-DSN-35..38: C-09 and C-12 (budget and looping), C-05 (identical slide choreography), C-10 (reduced-motion parity bug in the count-up).
- Accessibility rules: C-08 (focus management, accessible authentication), C-11 (labels, 1.4.13 tooltips, target sizes), C-10 (contrast, color-scheme).
- Copy rules: C-01, C-07, C-09 (claims, button naming, error copy), C-03 (error specificity).
- Anti-default rules: C-09 (all ten fingerprints), C-01, C-07, C-12 (the highest-cost subsets).

### State coverage map

The state encyclopedia's STATE-01..45 are exercised across the cases; this map supports audits that start from a missing state.

- STATE-01/08 (empty, no results): C-06 owns both; C-04 and C-03 carry onboarding-empties.
- STATE-02/04 (loading, progress): C-06's fetch; C-03's payment pending; the motion reference carries the latency ladder for both.
- STATE-03 (saving, double submit): C-03 and C-06 both gate it.
- STATE-05/06 (error, permission): C-06 distinguishes them where C-02 collapses them - read together they are the calibration pair.
- STATE-09 (validation): C-11 and C-03 in depth.
- STATE-14 (unsaved changes): C-04's save-model fix.
- STATE-17 (confirmation): C-04's typed deletion; C-06's bulk delete.
- STATE-25 (completion): C-05's deferral of celebration; the honest version is one static confirmation, not confetti.
- STATE-28 (undo): C-06's bulk restore.
- STATE-31 (stale data): C-02's promoted timestamp.
- STATE-37 (permission primers): C-05's one-moment-per-primer rule.
- The auth-adjacent states (session expired, re-auth): outside this library's scope by design; the Security Gate owns them.

### Maintenance protocol for this file

- One case per recurring surface family, not per incident; when a new audit finds a pattern that maps to an existing case, extend that case's verification section with the new evidence instead of adding a case.
- Cases follow the seven-part rhythm exactly; a case that cannot fill a part honestly (for example, nothing works) gets one line explaining why, not an invented positive.
- Code snippets stay minimal and token-based; they illustrate the decision, they are not drop-in production code - the corpus's build skill owns integration.
- Fingerprint coverage claims in section 15 are re-checked whenever [anti-default.md](../references/anti-default.md) grows; a new F-number needs a case or an explicit note here within one cycle.
- Severity language stays in the four levels of section 2; a fifth level means the scale broke and needs a repair, not a new word.

### Vocabulary used across cases

- **Attention budget:** the finite perceptual spend of a viewport; simultaneous animations, badges, and promotions all draw on it (C-09, C-12).
- **Blank-body lie:** a data region that renders nothing for all causes of emptiness (C-06).
- **Counterfactual:** the measurable event that would follow from shipping a defect unfixed; the basis of severity (section 2).
- **De-default pass:** the 60-second removal routine from [anti-default.md](../references/anti-default.md) applied during CRITIQUE.
- **Diffable choice:** a comparison surface where the differences are visible without holding two lists in memory (C-07).
- **Fingerprint:** one of the ten generated-UI clusters in section 9 of [collestro-design.md](../../collestro-design/SKILL.md), or one of the F-numbers in [anti-default.md](../references/anti-default.md).
- **Honest empty:** an emptiness rendering that names its cause and offers the next action (C-06).
- **One honest home:** the single location where an urgency or trust claim may live (C-12).
- **Quick win:** a fix under thirty minutes, listed separately from the ranked issues.
- **Surface ramp:** the lightness-stepped surface system that replaces inversion in dark themes (C-10).
- **Uniform failure message:** the single response string that closes an enumeration leak (C-08).

### Closing note

Twelve cases cannot cover every screen; they cover the failure families that recur, in the surfaces where they cost the most. When a real critique matches none of them, run workflow 9 from the top and let the process find what the cases cannot. When it matches several at once - and real screens often do - fix in the order of user impact, ship the quick wins the same day, and leave the fingerprint ledger cleaner than the audit found it. The standard this library serves is the one set at the top of [collestro-design.md](../../collestro-design/SKILL.md): a stranger opening the result should believe a senior team with a real brief made it.

### One-page checklists distilled from the cases

Each checklist is the case compressed to its highest-leverage checks, for use when there is no time to re-read the full case. A check that fails sends you back to the case for the fix.

**C-01 landing page checklist.**

```
[ ] Hero states who it is for, what it does, and one checkable number
[ ] No gradient behind body text; every text/background pair computed
[ ] Feature surface is one lead demo plus ranked rows, not equal cards
[ ] No emoji as icons; icons only where recognition aids
[ ] Proof sits next to its claim; numbers specific and dated
[ ] One primary CTA repeated at decision points, named by its outcome
```

**C-02 dashboard checklist.**

```
[ ] Three-second test passes: anomaly visible before KPIs
[ ] Every delta names baseline, direction, and target band
[ ] Every number links to the view that explains it
[ ] Tabular figures on all numeric columns
[ ] Staleness shown near the numbers, with refresh
[ ] Direction semantics per metric (up is not always good)
```

**C-03 checkout checklist.**

```
[ ] Guest checkout; account offered after purchase
[ ] Field count minimal; state/country derived where possible
[ ] Inline validation on blur, adjacent messages, input preserved
[ ] Card input accepts spaces; expiry autofills
[ ] Delivery prices on the radios; total on the submit button
[ ] Summary visible during payment; double-submit blocked
```

**C-04 settings checklist.**

```
[ ] Groups follow user tasks (account, notifications, security, billing)
[ ] One save model everywhere; status visible; dirty state guarded
[ ] Danger zone in security, typed confirmation, focus managed
[ ] Timezone/language defaults derived; lists grouped
[ ] Notification defaults minimal; advanced controls behind disclosure
[ ] API keys masked with reveal, not permanently displayed
```

**C-05 onboarding checklist.**

```
[ ] First screen enables the core job (create, not read)
[ ] Account creation deferred until value is delivered
[ ] One password field, show/hide, manager-friendly
[ ] At most one permission prompt per session, each with its primer
[ ] Visible back and skip on every slide that exists
[ ] Time-to-first-value under 60 seconds on a mid-tier device
```

**C-06 admin table checklist.**

```
[ ] Empty, no-results, error, and no-permission render differently
[ ] Every empty names its cause and offers the next action
[ ] Virtualization or pagination; first paint under one second
[ ] Row actions labeled; delete separated and confirmed
[ ] Bulk bar shows count; bulk delete confirms and is undoable
[ ] Sort, filter, and page live in the URL
```

**C-07 pricing checklist.**

```
[ ] One plan visibly recommended with a reason
[ ] The three real differentiators lead each card
[ ] Comparison table grouped, sticky header, values over checkmarks
[ ] Billing period persists in the URL
[ ] Tax note under every price
[ ] Button copy differs per tier and says what happens
```

**C-08 auth checklist.**

```
[ ] One uniform failure message on sign-in, sign-up, and reset
[ ] No attempt counts, timers, or timing deltas that leak existence
[ ] Password rules visible before submit; paste and managers work
[ ] autocomplete tokens correct; no autocomplete="off"
[ ] Error summary takes focus; messages link to fields
[ ] Friction escalates per pair, never per victim
```

**C-09 marketing page checklist.**

```
[ ] Every headline is a claim with a noun and a number where possible
[ ] Grep clean: gradients, eyebrows, middots, loops, count-ups gone
[ ] One accent with one job; links visually distinct
[ ] Motion budget spent once; reduced-motion shows full content
[ ] Stats specific, dated, with method link
[ ] Squint test: one winner per viewport
```

**C-10 dark mode checklist.**

```
[ ] No inversion filter; a real surface ramp exists
[ ] Every color token redefined per theme; semantics keep hue families
[ ] color-scheme set; native controls match both themes
[ ] Charts, code, and media have theme-aware palettes
[ ] Toggle has three states, OS default, and a text label
[ ] Elevation re-expressed for dark (steps and edges, not white shadows)
```

**C-11 form checklist.**

```
[ ] Every field has a persistent, associated, visible label
[ ] Placeholders are examples only; input values at full contrast
[ ] Requiredness stated once; optionality per field
[ ] Errors adjacent, specific, focus moves to the first
[ ] Inputs 16px or larger; iOS zoom verified off
[ ] Creation-valued fields autocomplete and confirm before creating
```

**C-12 hero checklist.**

```
[ ] Product, price, stock, and primary action in the first viewport
[ ] Zero autoplaying elements; motion is feedback only
[ ] Text over media sits on a scrim; contrast computed in the bright frame
[ ] One urgency claim maximum, static, dated
[ ] Trust is one sentence, not a logo wall
[ ] h1 stable; no rotating headlines
```

### Evidence capture during an audit

A critique's authority comes from the evidence attached to each finding. Capture the following while auditing; the findings then write themselves.

| Evidence | How to capture | Feeds |
|---|---|---|
| Contrast ratios | Compute every pair in the first viewport and on errors; log ratios | C-01, C-10, C-11 findings |
| Focus path | Keyboard-only completion of the primary flow; note every focus loss | C-03, C-08, C-11 |
| State matrix | Trigger loading, empty, error, no-results, offline; screenshot each | C-06 |
| Motion census | List every animation with trigger, duration, and looping | C-09, C-12 |
| Timing measures | Time first paint, primary action response, and any count-up delay | C-02, C-06, C-09 |
| Field census | Count fields, required fields, and autofill success on forms | C-03, C-05, C-11 |
| Failure-message diff | Compare response text and timing across equivalent failure paths | C-08 |
| Viewport inventory | List what is visible at 375px and 1440px before any scroll | C-01, C-12 |
| Reduced-motion pass | Emulate the preference; check for frozen-meaning animations | C-09, C-10 |
| URL state test | Navigate away and back; share the URL; compare view state | C-06, C-07 |

Rules for evidence: capture it before forming the finding (verification before opinion, per the rule catalog's method); store screenshots and numbers with the finding, not in chat scrollback; and prefer one measured number over three adjectives.

### Workshop format: a ninety-minute critique session

For teams adopting the corpus, the cases work as calibration material in a structured session.

- **Minutes 0-10, calibration.** Everyone reads C-09 individually and writes their top five issues independently, ranked. Compare lists: the spread shows calibration drift and the pushback section usually explains it.
- **Minutes 10-30, evidence round.** Apply the 30-minute script's evidence capture to the real screen under review, in pairs. No findings yet - evidence only, using the capture table above.
- **Minutes 30-60, findings round.** Pairs convert evidence into findings using the wording patterns, then merge into one ranked list via the counterfactual test. Disputes are resolved by citing rule numbers and case precedents, not seniority.
- **Minutes 60-75, fix planning.** Mark each finding: quick win this week, sprint item, or backlog with case reference. Anything without an owner leaves the list.
- **Minutes 75-90, fingerprint sweep.** Run the de-default pass on the screen together; name the one signature move the redesign will keep or create. Record it - the next session audits against it.

Facilitation notes: the session produces a ranked list and a plan, not a redesign; the redesign belongs to the workflows. Keep the cases open in tabs as reference, not as reading material mid-discussion.

### Template for new cases

When a new surface family earns a case, it joins this file in the rhythm below. Keep the section numbers contiguous; update the TOC and the cross-case map in the same change.

```
## N. Case C-XX - <surface>: <one-line distinguishing defect>

### Spec read
<text specification, 12-20 lines, concrete nouns, real numbers>

### What works
<3-6 bullets; find them honestly>

### Issues, ranked by user impact
<5+ numbered issues; each: what shows, who pays, rule or law cited>

### Fixes
<3-5 fixes with code or spec snippets; token-based, minimal>

### Quick wins (under 30 minutes)
<4-6 bullets, each shippable alone>

### Fingerprint flags
<F-numbers and section 9 items; note when the tell is structural, not visual>

### Verification after fixes
<5+ checks, each runnable>
```

Length guidance: 150-170 lines per case. If a case runs shorter, deepen the fixes rather than padding the spec; if longer, split the surface or move a sub-pattern to its own case.

### Known limits of the library

- The cases assume a web-renderable surface; native platform specifics (HIG patterns, system haptics, store review flows) appear only through C-05's touchpoints.
- Email surfaces are absent; the email workflow in [design-workflows.md](../workflows/design-workflows.md) owns that domain, and its failure families (client quirks, dark-mode meta, remote content) differ enough to deserve their own case set eventually.
- Accessibility findings here stop at the AA floor and the entry point's section 7; a dedicated accessibility-audit case set would extend the library without changing its rhythm.
- Localization and RTL are noted where a case touches them but are not yet a case of their own; the expansion rules of section 8 in the entry point apply to any fix that ships here.
- No case yet covers collaborative or real-time surfaces (presence, live cursors, conflict states) - the highest-priority gap for a future C-13, since their failure families (conflict, ghost edits, stale presence) are distinct from everything above.

### The critique report skeleton

The deliverable for a critique follows section 11 of [collestro-design.md](../../collestro-design/SKILL.md). Fill this outline directly; it forces the seven-part rhythm into the shape stakeholders read.

```
# Critique: <screen name> (<case precedents: C-02, C-06>)

## What works
1. <one line each; at least three; cite the case that taught the check>

## Top issues, ranked by user impact
1. [Blocker|High|Medium] <title>
   Shows: <what the screen does>
   Costs: <who pays, what they lose, how often>
   Rule: <R-DSN-xx / WCAG x.x.x / entry point section n>
   Precedent: C-xx fix n
   Fix: <one sentence; details in the appendix>

## Quick wins (this week)
- <each under 30 minutes, each shippable alone>

## Fingerprint flags
- F-numbers and section 9 items tripped, with the code tell for each

## Verification plan
- <the checks that confirm the fixes; who runs them, when>

## Constraints recorded
- <any product, legal, or platform constraint that shaped a fix>
```

Three rules for the report: no finding without its rule or precedent line; no fix without a verification check; the constraint section is mandatory - a critique that silently overrides a constraint gets overridden back, and the argument repeats forever.

### Reading order before your first critique

For a reviewer new to the corpus, this order gets to a defensible critique fastest:

1. Section 2 of this file (format and severity) - ten minutes.
2. The case matching your surface, full read - twenty minutes.
3. Workflow 9 of [design-workflows.md](../workflows/design-workflows.md) (the process) - skim the steps, run them live.
4. [anti-default.md](../references/anti-default.md) in full - fifteen minutes; it is short and it is the lens for the fingerprint pass.
5. The rule catalog's severity legend and the parts matching your surface - on demand while writing findings.

Skip the encyclopedias on a first pass; they are reference depth for disputes, not prerequisite reading. The law files get consulted when a finding needs its mechanism explained, which happens once per critique on average.

### Difficulty tiers for onboarding reviewers

The twelve cases are not equally hard to diagnose; sequence practice deliberately.

- **Tier 1 - Visual tells, easy to spot:** C-01, C-09. Any reviewer who has seen three landing pages finds these; use them to calibrate severity, not diagnosis.
- **Tier 2 - Structural tells, easy to miss:** C-04, C-07, C-12. The defects are organization and attention budget; reviewers who stopped at styling will miss them.
- **Tier 3 - Behavioral tells, need interaction:** C-02, C-03, C-05, C-06, C-11. These require completing flows, forcing states, and timing responses; a screenshot review cannot find them.
- **Tier 4 - Adversarial tells, need method:** C-08, C-10. Enumeration testing and theme auditing need deliberate procedures and cross-team coordination; run them with the Security Gate.

A reviewer is ready for solo audits when Tier 3 findings reproduce consistently without the case open.

### How the cases pair with the FAQ index

The FAQ's index by problem ([design-faq.md](../faq/design-faq.md), section 11) answers "how do I fix this specific symptom"; the cases answer "which symptoms does this screen have". The pairing protocol:

- During the audit, when a symptom appears, look it up in the FAQ index for the smallest correct implementation.
- During the report, cite the case for the pattern and the FAQ answer for the fix mechanics.
- When a FAQ answer and a case fix disagree on details, the case wins for the surface-specific decision and the FAQ wins for the general mechanics - and the disagreement is itself a finding to record in the maintenance notes.

This division keeps the cases readable (they do not restate FAQ mechanics) and the FAQ stable (it does not accumulate per-surface exceptions).

### Source and date discipline for case claims

Where a case cites a measured figure - contrast ratios, timing thresholds, abandonment patterns - the figure must be either (a) computed directly on the spec given (contrast, target sizes), (b) a stated principle of the corpus (durations, feedback bands), or (c) explicitly attributed as directional context rather than a fresh measurement. Cases must not invent citations to studies; where a claim depends on external research, the case says "the long-running industry studies" rather than naming a number it cannot stand behind. This rule exists because a critique library is used in arguments, and one fabricated citation discovered there discredits the honest ninety-five.

### When a case and a product disagree

Product constraints legitimately beat case fixes: an enterprise contract may mandate the account wall (C-03), a regulator may require the birth year (C-05), a platform may force the cookie banner (C-12). The protocol when that happens:

1. Record the constraint in the report's constraint section, with its source (contract clause, regulation, platform policy).
2. Design the best version of the constraint - the account wall that does not ambush (offer it before the cart), the required field that explains itself, the banner that does not steal focus.
3. Note the residual cost in the finding, so the backlog knows what the constraint is still charging.
4. Revisit when the constraint expires - constraints have lifetimes, and critiques that outlive them are how the backlog self-cleans.

A constraint is a redesign input, not a critique veto; the corpus's job is to make the constrained version as good as the constrained version can be.

### Case-to-law map

The law files give each finding its mechanism. This map names the primary law exercised by each case's top blocker, so a reviewer can pull the one reference that explains why the defect costs what it costs.

| Case | Primary law | What the law predicts here |
|---|---|---|
| C-01 | Aesthetic-Usability (and its limits) | polish reads as quality until content is checked; empty promises fail the check |
| C-02 | Selective Attention + Miller | fourteen equal items mean nothing is pre-attentively salient |
| C-03 | Goal-Gradient + Postel | momentum near the goal is most fragile; strict input format breaks it |
| C-04 | Hick + Choice Overload | eleven tabs and thirty-six checkboxes both exceed workable set size |
| C-05 | Serial Position + Zeigarnik | the strongest motivation sits first; unfinished setup nags |
| C-06 | Doherty Threshold + mental model | response past 400ms breaks flow; four meanings for one rendering breaks the model |
| C-07 | Von Restorff + Hick | the odd-one-out is the recommendation; equality forces re-computation |
| C-08 | (not a law) Mental model + trust | uniform responses keep the user's model of the system honest and safe |
| C-09 | Aesthetic-Usability inverted | generated polish without content reads as low-effort to the trained eye |
| C-10 | Mental model (semantic stability) | status colors are vocabulary; inversion teaches a false language |
| C-11 | Jakob + WCAG 3.3.2 | forms work like every other form, or they fail; labels are the contract |
| C-12 | Fitts + Selective Attention | the near, large, single target wins; five animations mean no winner |

Secondary laws worth citing when defending each fix are listed inside the cases where they apply; this table is the entry point, not the full set.

### Measurement annex: how the numbers in the cases were chosen

The cases quote concrete figures so the fixes are checkable. Their provenance, so nobody over-trusts them:

- **Contrast ratios** (C-01, C-09, C-10, C-11) are computed from the hex pairs shown using the WCAG relative-luminance formula; recompute rather than trust, and treat any ratio quoted from memory as a hypothesis.
- **Timing bands** (100ms instant, 1s progress, 10s background; the 400ms Doherty line) are the corpus's standing bands from entry point section 5 and the conflict manual's C-11; they are conventions with research behind them, not fresh measurements.
- **Field-count and abandonment claims** (C-03, C-05) are directional industry patterns cited as context; the audit's own analytics replace them as soon as the product has data.
- **Sixty seconds, three seconds, under two minutes** (C-02, C-05) are working targets set by the domain presets in section 12; a team may set different targets and must then write them down.
- **The 30-minute quick-win ceiling** is a convention of this corpus, chosen so quick wins stay plannable inside a sprint; it is a scoping rule, not a claim about human attention.

The discipline generalizes: every number in a critique is either computed now, a stated corpus convention, or labeled directional. Anything else is decoration and gets cut.

### Adopting the library: a four-week rollout

For a team starting from zero critique practice:

- **Week 1 - Calibrate.** Everyone reads section 2, C-01, and C-09. Run one workshop session (the ninety-minute format) on any internal screen, using the script. Output: one ranked list, owned items.
- **Week 2 - Instrument.** Adopt the evidence-capture table as the standard audit kit; add the contrast computation and the keyboard path to the definition of done for any UI change. Output: two audits with evidence attached.
- **Week 3 - Integrate.** Wire the report skeleton into the review process (PR template, design review doc, or both); make the quick-wins list a standing lane. Output: quick wins shipping the same week they are found.
- **Week 4 - Extend.** Audit the team's own screens against the twelve checklists; log which checks fail most often; that histogram is the team's real training plan for week 5.

The rollout's success metric is not critiques written; it is quick wins shipped and blocker counts trending down on the surfaces the team owns.

### Frequently misread points

Recurring misunderstandings from real uses of this library, each with the correction:

- **"The case says never use gradients."** No - unmotivated gradients. If the subject's world supplies one (a spectrum chart, a heat scale), a gradient is data, not decoration. The fingerprint is the gradient used as a generic tech signal (C-01's fix, F2's fix).
- **"Quick wins first, always."** Quick wins are parallel work, not a strategy. The ranked list is the strategy; a team that ships only quick wins is polishing the blockers away at hobby speed (see the rollout, week 3).
- **"Every screen needs a signature move."** The entry point's craft layer says one move per surface, chosen deliberately. A dense admin table may correctly have none; restraint is a valid signature (C-06 is the example).
- **"Fingerprint flags mean the screen is AI-generated."** They mean it is indistinguishable from generated output, whatever produced it. Hand-made template work trips the same flags; the remedy is the same either way.
- **"Severity is negotiable per stakeholder."** Severity is fixed by the counterfactual test; negotiation changes the fix schedule, not the ranking. The pushback section exists because scheduling is where the real conversation happens.
- **"The verification section is for QA."** It is for whoever ships the fix - engineer, designer, or both - and it is written at critique time, when the failure mode is still fresh. A fix without its verification check does not leave the review.

### Provenance note

The twelve cases are composites: each describes a screen assembled from recurring real-world patterns, with the identifiers, copy, and numbers fictional but the defect mechanisms drawn from the corpus's audit experience. They are written as text specifications on purpose - critiques must be reproducible from a description, and a library that needed the original screenshots would age with them. When extending a case with a live audit's findings, describe what was present in the same spec style; the file's utility depends on staying renderable from text alone.

### Index by primary action type

When auditing by what the screen must enable, start from the case whose primary action matches; the failure families cluster by action, not by industry.

- **Decide (choose a plan, a tier, a candidate):** C-07 carries the pattern; C-01 supplies the promise that precedes the decision.
- **Transact (buy, book, submit a consequential form):** C-03 owns the path; C-12 owns the first viewport that leads into it; C-11 owns the field mechanics.
- **Monitor (dashboard, status, queue):** C-02 owns the triage question; C-06 owns the data surface underneath it.
- **Configure (settings, preferences, integrations):** C-04 owns the organization; C-11 owns any embedded form.
- **Activate (first run, first value):** C-05 owns the sequence; C-06's empty-workspace state is where C-05 lands if activation is skipped.
- **Authenticate (sign in, sign up, recover):** C-08 owns the surface and its security coupling.
- **Persuade (marketing, landing, campaign):** C-01 and C-09 own the surface; C-12 shows what the brief "premium" does to it when unchecked.
- **Theming and system work:** C-10 owns the dark-mode conversion; [tokens.md](../references/tokens.md) owns the worlds that replace defaults.

### Reading times

For planning reviews and workshops: the full file reads in roughly seventy minutes; a single case in eight to ten; section 2 plus one case in fifteen; the one-page checklists in three. The 30-minute script assumes the checklist for the matching surface is already familiar. Depth is layered on purpose - a reviewer who has only fifteen minutes still leaves with the format and one worked example.

### Sign-off convention for critiques that use this library

A critique report built on the cases closes with four lines, matching the delivery format of [collestro-design.md](../../collestro-design/SKILL.md):

```
Precedents applied: C-02 fix 1, C-06 fix 1, C-11 fix 3
Quick wins shipped now: 3 of 5
Constraints recorded: 1 (enterprise contract - account wall stays)
Unverified: screen reader pass on C-11 mechanics; slow-network state
```

The unverified line is not optional. Naming what the critique did not check (screen readers, slow networks, real devices, server-side behavior) keeps the report honest and gives the next reviewer a starting list rather than a false sense of completeness.

### Quick-start: the ten checks that catch most defects

When there is time for nothing else, these ten checks - one per line, drawn from the cases - catch the large majority of the defects this library documents. They are ordered by cost of the defects they find, not by ease.

```
 1. First viewport: is the screen's one job and its primary action present,
    with the fact the decision depends on (price, status, next step)? (C-12, C-01)
 2. Zero rows: does "nothing here" say which of the four causes applies,
    and offer the next action? (C-06)
 3. Every field: persistent label, stated requiredness, adjacent errors
    that say how to fix, input preserved on failure? (C-11, C-03)
 4. Auth surfaces: one uniform failure message, no counts or timing tells,
    password managers unhindered? (C-08)
 5. Motion census: zero loops without pause, zero autoplay with sound,
    one orchestrated entrance maximum, reduced-motion keeps the meaning? (C-09, C-12)
 6. Numbers: tabular figures, a named comparison, direction semantics,
    and a doorway to the view that explains them? (C-02)
 7. Contrast: computed, not eyeballed, for every pair in the first
    viewport and on errors; no meaning carried by color alone? (C-01, C-10)
 8. Keyboard: the primary path completes with visible focus, errors
    announced, focus returned after dialogs? (C-03, C-08, C-11)
 9. State survival: filters, sort, page, and billing period live in the
    URL and survive navigation and sharing? (C-06, C-07)
10. Destructive actions: count shown, confirmation specific, undo window
    real, double-submit impossible? (C-06, C-03)
```

A screen that passes all ten is not finished - but it is beyond most of what this library audits. The remaining work is the craft layer, and the craft layer has its own section (14 of [collestro-design.md](../../collestro-design/SKILL.md)).

### The seven-part rhythm at a glance

For quick reference when writing a new case or reading an old one:

| Part | One-line job | Common failure |
|---|---|---|
| Spec read | Reproduce the screen in concrete text | Vague adjectives instead of nouns and numbers |
| What works | Establish calibration, not flattery | Invented positives to soften the report |
| Issues ranked | Order by user cost, cite the rule | Ordered by fix ease or by visual loudness |
| Fixes | Concrete, token-based, minimal | "Improve X" with no artifact attached |
| Quick wins | Shippable alone, under 30 minutes | Mixed into the ranked list |
| Fingerprint flags | Name the generated-UI tells | Skipped when the defect is structural |
| Verification | Runnable checks, written at critique time | "Test it" with no method or owner |

A case that fails a part is not published here; a critique that skips a part is returned by review. The rhythm is the library's contract with its readers: every case rewards a full read, and every part earns its place in the report.

### End of library

The cases above are the corpus's worked examples for its most requested task - telling a team what is wrong with their interface, in an order that matters, with fixes that land. Keep them near the workflows, cite them in review, and extend them when a new failure family earns its case.

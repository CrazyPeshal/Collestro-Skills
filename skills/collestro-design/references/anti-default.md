# Anti-default deep cuts — fingerprints of generated UI and their fixes

`collestro-design` §9 lists the ten cluster patterns. This file is the field guide: each fingerprint with its code-level tell, why generators produce it, and the fix. Read this during CRITIQUE (step 4 of the execution loop) when the plan still feels generic, and before delivering any landing page or marketing surface.

## How to use

For each fingerprint below: if your markup contains the tell and the brief did not ask for it, apply the fix from the subject's world and note in the delivery line what you replaced. The test that matters: could this section be swapped into another site with zero edits? If yes, it is still a default.

## F1. The Inter sandwich

**Tell:** `font-family: Inter, sans-serif` (or Roboto/Arial) for everything; font weights 600 and 400 only; sizes from a uniform scale.
**Why:** it is the lowest-risk prior in every generator's training data.
**Fix:** pick the family from the subject — a ledger tool earns a tabular, slightly condensed numeric face; a ferry app can borrow timetable grotesks; a legal tool a text serif for clauses. If one system font must serve, use the platform stack (`system-ui`) and earn character through `font-feature-settings`, tight display tracking, and tabular figures instead of the family name. Two weights become three only when a real hierarchy needs them.

## F2. The purple gradient hero

**Tell:** `linear-gradient(135deg, #7C3AED, #2563EB)` behind a centered headline with a glass card and a glowing button.
**Why:** SaaS-default hero; gradient = "tech" prior.
**Fix:** the hero's job is one sentence + one action. Background from the subject's surface color at full opacity; if the subject has a texture (paper grain, chart grid, water), that texture at 3-6% opacity replaces the gradient. Glow becomes a 1px border in `--line` and a press state.

## F3. The identical card grid

**Tell:** three equal cards, same radius (`--radius: 12px` everywhere), same shadow, icon-in-circle, bold title, two-line blurb — repeated per feature.
**Why:** features without a hierarchy get rendered as a uniform list because uniform is safe.
**Fix:** rank the features. One gets a full-width demonstration (a real screenshot, a live chart, a data table); the rest get text rows. If three items are genuinely equal peers, a definition-list style layout (`dl`) or a comparison table beats three cards because it carries denser content.

## F4. Eyebrow everything

**Tell:** `FEATURED · INTEGRATIONS · 2024` ALL-CAPS micro-labels with tracking above every heading; middots between meta items; `"WORD — fragment"` section labels.
**Why:** borrowed from award-site trend pages; signals "designed" without saying anything.
**Fix:** an eyebrow earns its place only when it carries information the heading does not (a true category, a step number, a status). Otherwise delete. Meta separators: use spacing and `color: var(--ink-soft)`, not middots. Keep at most one tracked-caps element per page.

## F5. Icon soup

**Tell:** emoji or a rounded icon set at 24px inside a tinted circle, one per card, including for concepts that have no visual referent ("Scalability" gets a rocket).
**Why:** icon-for-everything is a template reflex.
**Fix:** icons only where they aid recognition (status, navigation, actions). Abstract concepts get real content instead: a number, a comparison, a mini-chart, a code sample. If an icon is needed, match its stroke weight to the text weight and its color to `--ink`, not to `--accent`.

## F6. The stock-photo mint

**Tell:** soft pastel background (`#F5F1EA`-family), terracotta/sage accent, "warm editorial" voice with a big serif quote — regardless of subject.
**Why:** the anti-corporate default is itself a cluster now.
**Fix:** colors from the subject's materials: tide tables get sea-state blues and signal flags; a lab tool gets spectrometer hues; a ledger gets ink and ledger-paper. This does not forbid warm palettes — it forbids **unmotivated** warm palettes.

## F7. Decorative motion

**Tell:** `fade-slide-up` with stagger on every section, `animation-delay: calc(var(--i) * 100ms)`; scroll-triggered reveals on content that was already visible.
**Why:** "alive" reads as "animated" by default.
**Fix:** one orchestrated entrance (the hero, on load, 400ms total, `ease-out`), then motion only as feedback (hover/press/state changes at 120-220ms). Respect `prefers-reduced-motion`. If removing an animation would not be noticed, remove it.

## F8. The testimonial band + CTA slab

**Tell:** three quotes with avatars and stars, then a full-width gradient "Ready to get started?" band.
**Why:** landing-page template order.
**Fix:** proof belongs next to the claim it supports (the pricing section shows the numbers; the integration section shows the logos; one strong customer quote replaces three generic ones). The closing band: one line, one button, surface color — the gradient band is the tell of a template.

## F9. Numbers that are rounded

**Tell:** "10,000+ users", "99.9% uptime", "3x faster" as the only concrete data on the page.
**Why:** placeholders feel like marketing; generators reach for them.
**Fix:** specific, checkable, non-round numbers with context ("median response 340 ms; p95 1.2 s, measured on staging, 2026-11"), or remove the number. A chart with real data beats four stat blocks.

## F10. The confident empty promise

**Tell:** "Say goodbye to…", "Built for teams who…", "Everything you need to…", "Unlock/Elevate/Seamless".
**Why:** filler survives because it is never fact-checked.
**Fix:** replace each with the concrete claim it was avoiding: who it is for, what it does, what it costs. If you cannot make the claim specific, the section has no content — cut it.

## The 60-second de-default pass

1. `grep` the markup: `linear-gradient|rgba(124|eyebrow|·|font-weight: *600` — each hit is a suspect.
2. Delete every element you cannot tie to a subject-world artifact (the ledger, the timetable, the lab label).
3. Squint at the rendered page: if all sections have the same rhythm (padding, heading size, card grid), vary one dense/airy pair.
4. Name the one signature move left (the unusual chart, the unexpected layout axis, the tactile texture). If you cannot name it, add one from the subject and remove two accessories.

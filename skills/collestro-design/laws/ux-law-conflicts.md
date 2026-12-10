# UX Law Conflicts - The Resolution Manual

Part of `collestro-design`. A single law gives you a slogan; two laws pulling against each other give you a decision. This file is the working manual for those decisions: twenty recurring conflicts between named laws, each with the tension stated plainly, the context that decides which side wins, resolution patterns with sketches, a verification method, and an escalation point.

It complements, and never replaces, the rest of the corpus:

- [ux-laws.md](ux-laws.md) - one page per law, including its short conflicts table (section 26). That table is the index; this file is the deep version of six of its rows plus fourteen more.
- [ux-laws-encyclopedia-part-01.md](ux-laws-encyclopedia-part-01.md) through [ux-laws-encyclopedia-part-07.md](ux-laws-encyclopedia-part-07.md) - LAW-01..LAW-40 with mechanisms, evidence tiers, and validation methods. Consult the entry when a conflict below needs the underlying evidence status.
- [gestalt.md](gestalt.md) - grouping principles and cue-strength ranking; conflicts C-12 and C-13 build on its numbers.
- [accessibility.md](accessibility.md) - the non-negotiable floor. No conflict in this manual is ever resolved by removing an accessibility obligation; see section 2.
- [../rules/design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) - system-level governance rules.
- [../references/ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) - state coverage. Several conflicts below resolve at the state level, not the layout level.
- [../templates/screen-specification-library.md](../templates/screen-specification-library.md) - domain baselines that pre-decide some of these conflicts.

## Table of contents

1. [How to use a conflict](#1-how-to-use-a-conflict)
2. [Rules no conflict overrides](#2-rules-no-conflict-overrides)
3. [Conflict map](#conflict-map)
4. [C-01. Jakob vs Von Restorff](#c-01-jakob-vs-von-restorff)
5. [C-02. Hick vs Choice Overload relief](#c-02-hick-vs-choice-overload-relief)
6. [C-03. Fitts vs security warnings](#c-03-fitts-vs-security-warnings)
7. [C-04. Miller vs progressive disclosure](#c-04-miller-vs-progressive-disclosure)
8. [C-05. Postel's Law vs strict validation](#c-05-postels-law-vs-strict-validation)
9. [C-06. Peak-End vs data density](#c-06-peak-end-vs-data-density)
10. [C-07. Aesthetic-Usability vs clarity-first](#c-07-aesthetic-usability-vs-clarity-first)
11. [C-08. Goal-Gradient vs honesty](#c-08-goal-gradient-vs-honesty)
12. [C-09. Zeigarnik vs calm UI](#c-09-zeigarnik-vs-calm-ui)
13. [C-10. Cognitive Load vs completeness](#c-10-cognitive-load-vs-completeness)
14. [C-11. Doherty Threshold vs honest progress](#c-11-doherty-threshold-vs-honest-progress)
15. [C-12. Proximity vs alignment](#c-12-proximity-vs-alignment)
16. [C-13. Common Region vs whitespace economy](#c-13-common-region-vs-whitespace-economy)
17. [C-14. Serial Position vs chronological truth](#c-14-serial-position-vs-chronological-truth)
18. [C-15. Tesler's Law vs hidden complexity](#c-15-teslers-law-vs-hidden-complexity)
19. [C-16. Pareto vs coverage](#c-16-pareto-vs-coverage)
20. [C-17. Parkinson's Law vs deadlines](#c-17-parkinsons-law-vs-deadlines)
21. [C-18. Mental Model vs system truth](#c-18-mental-model-vs-system-truth)
22. [C-19. Jakob consistency vs context-specific innovation](#c-19-jakob-consistency-vs-context-specific-innovation)
23. [C-20. Forced learning vs convention](#c-20-forced-learning-vs-convention)
24. [C-21. Social proof cues vs honesty](#c-21-social-proof-cues-vs-honesty)
25. [C-22. Personalization vs privacy](#c-22-personalization-vs-privacy)
26. [C-23. Automation convenience vs skill retention](#c-23-automation-convenience-vs-skill-retention)
27. [C-24. Urgency patterns vs trust](#c-24-urgency-patterns-vs-trust)
28. [C-25. Density for experts vs simplicity for novices](#c-25-density-for-experts-vs-simplicity-for-novices)
29. [C-26. Progressive disclosure vs transparency](#c-26-progressive-disclosure-vs-transparency)
30. [C-27. Stickiness mechanics vs user autonomy](#c-27-stickiness-mechanics-vs-user-autonomy)
31. [C-28. Error prevention vs speed](#c-28-error-prevention-vs-speed)
32. [C-29. Consistency across platforms vs platform conventions](#c-29-consistency-across-platforms-vs-platform-conventions)
33. [C-30. Accessibility requirements vs brand expression](#c-30-accessibility-requirements-vs-brand-expression)
34. [Closing decision table](#closing-decision-table)

## 1. How to use a conflict

Laws conflict because each is a compression of a real finding under narrower conditions than your product. Hick's Law was measured on choice reaction time; your settings page is not a lab paradigm. When two laws point in opposite directions on the same decision, the disagreement is data: it means the decision is context-sensitive, and your job is to find the variable that flips the winner. The protocol:

1. **Name the collision.** State both sides as predictions, not slogans. "Hick: cutting the filter list from 14 to 5 reduces selection time" - not " Hick says less is more."
2. **Stake each side.** What does each law protect, and what breaks if it loses? Write both costs down. A conflict whose losing cost is unstated gets resolved by whichever side argues last.
3. **Find the flip variable.** Read the two "when each wins" tables. Usually one variable decides: user expertise, stakes, frequency, reversibility, or time pressure. If you cannot name the flip variable for your case, you do not yet understand the conflict.
4. **Resolve with a pattern.** Prefer a pattern that pays both debts (partially satisfies the losing side) over a pattern that silences it. Three generic moves recur: **scope the exception** (one place, labeled), **sequence the laws** (side A first, then side B), and **split the audience** (novice/expert or task A/task B).
5. **Verify.** Each conflict lists how to tell the resolution worked. If you cannot verify, you have not resolved - you have just picked a side.
6. **Escalate.** Each conflict lists the question that belongs to the brief's owner, not the designer. Product ethics, brand risk, and revenue-versus-trust tradeoffs are not design decisions.

**Resolution vocabulary.** The patterns below use these six named moves:

| Move | Meaning | Example |
|---|---|---|
| Scope the exception | Grant the losing side one narrow, labeled instance | One accent color in an otherwise conventional interface |
| Sequence | Both sides win in temporal order | Onboard with guidance, then remove it permanently |
| Split the audience | Different defaults per user state | Expert table view, novice guided view |
| Pay the debt | Give the losing side its benefit another way | Hide fields but keep a "show all fields" escape |
| Bound the principle | Apply the law within a stated limit, outside which it stops | Progress cues only for goals the user set |
| Let the data decide | Choose by measurement with a pre-registered metric | A/B the checkout order, decide on completion rate |

**Two failure modes to avoid.** First, the **tie-breaker reflex**: when torn, doing half of each side usually produces a compromise worse than either. If both debts cannot be paid, pick the side whose loss is recoverable. Second, the **law-stacking reflex**: three laws bearing on one decision usually means the decision is under-specified (see [ux-laws.md](ux-laws.md) "How to use a law", step 2). Drop the weakest stake and re-read the collision.

## 2. Rules no conflict overrides

These four obligations sit above every conflict in this file. A "resolution" that violates one of them is not a resolution.

1. **The accessibility floor.** WCAG 2.2 AA obligations ([accessibility.md](accessibility.md)) are never traded away to satisfy a law. "Von Restorff wins" cannot mean low-contrast emphasis; "Miller wins" cannot mean keyboard-only content behind hover; "Doherty wins" cannot mean dropping `aria-live` status announcements to save milliseconds.
2. **Honesty.** No pattern may manufacture belief the system knows to be false: fake progress, fake scarcity, fake activity, fake " AI". Goal-gradient cues describe the user's real state or they are removed.
3. **The security gate.** Conflicts involving trust (C-03, C-05, C-08) resolve toward the side that preserves the security contract in `collestro-secure`. Speed never buys silent data loss, and leniency never buys a bypass.
4. **Stated stakes survive handoff.** Whatever the resolution, record it in one line in the spec or PR: "C-11 resolved by skeleton-with-real-count; revisit if p95 exceeds 2s." Unrecorded resolutions get re-litigated and silently reversed.

## Conflict map

| ID | Collision | Flip variables | Default winner | First pattern to try |
|---|---|---|---|---|
| C-01 | Jakob vs Von Restorff | frequency of use, novelty budget | Jakob | Scope the exception (one island) |
| C-02 | Hick vs Choice Overload relief | user expertise, decision stakes | Hick | Sequence (limit, then filter) |
| C-03 | Fitts vs security warnings | action reversibility, user stress | Security | Distance, not friction |
| C-04 | Miller vs progressive disclosure | task phase, user expertise | Progressive disclosure | Pay the debt (escape hatch) |
| C-05 | Postel vs strict validation | field risk, correctability | Strict meaning, lenient format | Scope the exception (format vs meaning) |
| C-06 | Peak-End vs data density | screen role, user mode (scan vs work) | Depends on mode | Sequence (summary, then detail) |
| C-07 | Aesthetic-Usability vs clarity-first | stakes, error cost | Clarity-first | Pay the debt (polish inside clarity) |
| C-08 | Goal-Gradient vs honesty | whose goal, data truth | Honesty | Bound the principle |
| C-09 | Zeigarnik vs calm UI | interruption cost, resumption support | Calm UI | Scope the exception (one resumption point) |
| C-10 | Cognitive Load vs completeness | user expertise, task phase | Cognitive Load | Split the audience |
| C-11 | Doherty vs honest progress | actual latency, guessability | Honest progress | Skeleton with real data shape |
| C-12 | Proximity vs alignment | grouping truth, grid coherence | Proximity | Grid with sub-grouping |
| C-13 | Common Region vs whitespace economy | nesting depth, region count | Whitespace economy | Scope the exception (one border tier) |
| C-14 | Serial Position vs chronological truth | user goal (decide vs audit) | Chronological truth | Split the audience (summary + log) |
| C-15 | Tesler vs hidden complexity | failure blast radius, expert ratio | Tesler with an expert door | Pay the debt (advanced mode) |
| C-16 | Pareto vs coverage | cost of the ignored 20% | Pareto | Sequence (core, then long tail) |
| C-17 | Parkinson vs deadlines | deadline honesty, user cost | Honest deadlines | Bound the principle |
| C-18 | Mental Model vs system truth | error cost, model reachability | System truth, model-shaped | Pay the debt (explain the difference) |
| C-19 | Jakob consistency vs innovation | product role, habituation depth | Consistency | Scope the exception (signature move) |
| C-20 | Forced learning vs convention | learning payoff size, session budget | Convention | Sequence (guided first run, then silent) |

---

## C-01. Jakob vs Von Restorff

**The tension stated.** Jakob's Law says users expect your product to work like the products they already know; Von Restorff says the item that differs is the one that is remembered and found. Applied naively together, they produce either a forgettable clone (all convention, no island) or a costume-party interface (islands everywhere, no trust). The conflict is not convention versus decoration: it is where a single deliberate exception earns its keep, and who pays for it.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Jakob (convention) | zero-cost orientation, trust, fast first use | re-learning cost, first-click errors, support load |
| Von Restorff (distinctiveness) | memorability and findability of the one thing that matters | if everything pops, nothing pops; novelty fatigue |

**When Jakob wins.**

| Context | Reason |
|---|---|
| High-frequency, task-focused flows (daily ops tools, checkout) | every surprise taxes a repeated path |
| Stressed or novice users completing consequential tasks | novelty reads as risk, not delight |
| The element is navigational or structural (menus, forms, tables) | structure is where convention pays most |
| Your brand cannot afford a learning story (no onboarding surface) | an unexplained island is a defect, not a feature |
| The design is already accused of being generic for *content* reasons | visual novelty will not fix sameness of substance |

**When Von Restorff wins.**

| Context | Reason |
|---|---|
| Exactly one element must be found fast on a repeating path | the island becomes the landmark users navigate by |
| Browsing or discovery surfaces (landing, gallery, shelf) | exploration tolerates and rewards distinctiveness |
| The differing element carries real meaning (danger, live, incomplete) | distinctiveness is the message, not a costume |
| Users are expert and habituated; the new signal cuts through | experts skim; only difference is perceived |
| The exception is a token (`--accent`, `--danger`) with one defined use | documented exceptions stay exceptions |

**Resolution patterns.**

### Pattern 1: One island, labeled, everything else conventional

Give the page exactly one distinct element, draw it from the subject's world, and make every surrounding element maximally conventional. The island works because its surroundings do not compete.

```text
Landing hero, maritime timetable product:

+----------------------------------------------+
|  (conventional nav: logo, links, CTA)        |
|                                              |
|  DEPARTURES 05:40 -> 22:15      <-- island:  |
|  [ live tide strip: a single row of          |
|    tabular figures + a signal-red flag       |
|    when the tide turns within the hour ]     |
|                                              |
|  (conventional hero sentence + one CTA)      |
+----------------------------------------------+
```

The island borrows its form from the subject (a tide strip), not from generic "make it stand out" moves (a purple gradient). One island per screen; a second island halves the first one's value.

### Pattern 2: Distinctiveness through meaning, not styling

When several items compete for attention, do not restyle the important one into a costume; demote the unimportant ones. A single style change on a quiet field beats three effects on the loud one.

```css
/* Good: the live row is distinct because its rivals are quiet */
.row { color: var(--ink-soft); }
.row[data-live="true"] { color: var(--ink); font-weight: 600; }
.row[data-live="true"]::after { content: "LIVE"; font-size: .75rem; }

/* Bad: loudness via effects stack - glow, scale, and color at once */
.row[data-live="true"] {
  color: var(--accent); transform: scale(1.06);
  filter: drop-shadow(0 0 8px var(--accent));
}
```

Grayscale test ([gestalt.md](gestalt.md), Similarity): the important item must still win with color removed. If it only wins through hue, the distinctiveness is fragile and may fail for color-blind users.

### Pattern 3: Convention for the frame, signature for the content

Keep the product frame (nav, forms, controls) at 100% convention and spend the entire novelty budget inside content presentation: a distinctive data visualization, an unusual layout axis, a tactile texture. Users orient on the frame and remember the content.

**Verification.**

- First-click test: users find the island's referent (the live item, the primary CTA) on the first click without being told.
- Five-second test: users can name the one thing that stands out - and it is the thing you intended, not a decorative accident.
- Consistency audit: the island maps to exactly one token or one documented pattern; grep the codebase for ad-hoc duplicates.
- Recall check a day later: users remember the island and can say what it means. A remembered-but-meaningless island failed.

**Escalation.** Ask the owner when the island would carry commercial weight ("our differentiator must be visible in 3 seconds") but the most distinctive element competes with a conversion-critical conventional element (checkout button). That ranking is a business call, not a design call.

**Cross-references.** [ux-laws.md](ux-laws.md) Jakob's Law and Von Restorff Effect; LAW-01 and LAW-08 in [ux-laws-encyclopedia-part-01.md](ux-laws-encyclopedia-part-01.md) and [ux-laws-encyclopedia-part-02.md](ux-laws-encyclopedia-part-02.md); the signature-move rule in the craft layer of `collestro-design.md` section 14; [../references/anti-default.md](../references/anti-default.md) F3 and F4 (the counter-case: distinctiveness as default fingerprint).

---

## C-02. Hick vs Choice Overload relief

**The tension stated.** Hick's Law says decision time grows with the number and entropy of options, so cut choices. Choice Overload research says that beyond a point people do not just slow down - they disengage, defer, or walk away, so cut choices differently. The two agree that fewer options help, and conflict on *how*: Hick favors structural reduction (fewer items on screen, progressive narrowing), while Choice Overload relief favors curation, defaults, and a smaller "consideration set" with everything else reachable. Teams that only hear "reduce" build menus that hide the one thing an expert needed, or build giant lists that "reduce" by scrolling instead of deciding.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Hick (structural reduction) | raw decision speed, attention economy | hidden capability; experts ping-pong through drawers |
| Choice Overload relief (curation) | engagement, commitment, regret prevention | perceived paternalism; "where is the rest of the list?" |

**When Hick wins.**

| Context | Reason |
|---|---|
| Time-pressured operational screens (dispatch, check-in, POS) | decision latency compounds across the shift |
| Options are homogeneous and comparable | reducing count is pure win; curation adds no information |
| The user is mid-task and the choice is instrumental | any deliberation is a tax on the primary job |
| Touch input, one-handed | deep navigation costs more than wide lists on mobile |

**When Choice Overload relief wins.**

| Context | Reason |
|---|---|
| High-stakes, infrequent decisions (plans, insurance, hiring tools) | regret and deferral dominate speed |
| Users cannot pre-apply criteria they do not yet know | curation teaches the criteria space |
| Abandonment is measurable and observed | disengagement, not latency, is the failure mode |
| Options differ in quality or trust, not just attributes | a default and a "recommended" flag carry real information |

**Resolution patterns.**

### Pattern 1: Sequence - limit, then filter, then expose

Show a curated consideration set (3-6 options, one flagged default). Offer filters that reconstruct the full set for users with criteria. The full catalog is one action away, not hidden.

```text
Pricing page:

  Recommended for teams of 12   <- one flag, one reason
  [ Team plan - $29/user ]  [ Start free trial ]

  "Not sure? Compare all 4 plans ->"   <- the escape hatch
                                     (same page, table view)
```

The default is a real recommendation with a reason ("for teams of 12"), not the first card re-styled. The escape hatch is a peer-level link, never a hidden "advanced" tab.

### Pattern 2: Progressive attribute narrowing (Hick inside the catalog)

For genuinely large catalogs (hundreds of items), do not curate a fake "top picks" list. Cut decision entropy structurally: facet filters that remove whole attribute ranges, sort presets that answer "cheapest with 4+ stars", and result counts that show the narrowing worked.

```jsx
// Good: narrowing is visible and reversible
<FacetGroup label="Battery life" options={[["2+ days",420],["1 day",180]]} />
<p aria-live="polite">128 of 942 drills match - showing the 12 highest rated</p>

// Bad: a "curated" list that is secretly everything, shuffled
<h2>Our picks for you</h2>  // 942 items, sort order undisclosed
```

### Pattern 3: Decide-by-default with a diff

When one option is genuinely right for most users, select it and show what choosing otherwise would change. This pays Choice Overload's debt (a real default) while keeping Hick honest (one visible decision, not fourteen).

**Verification.**

- Latency: median time-to-commit drops, and time-on-page before scroll-past drops.
- Deferral: "remind me later" and abandonment at the decision point drop; if they rise after a curation change, the curated set misfit the audience.
- Escape-hatch usage: 10-30% of users opening the full list is healthy; near-zero means the curated set is too narrow, near-total means it is wrong.
- Regret proxy: post-choice "change plan" / return rate does not increase.

**Escalation.** Ask the owner when curation implies editorial claims ("recommended", "best for you") that the business must stand behind, or when the curated set embeds revenue-ranked ordering that conflicts with user interest. That is a policy decision.

**Cross-references.** [ux-laws.md](ux-laws.md) Hick's Law and Choice Overload; LAW-03 in [ux-laws-encyclopedia-part-01.md](ux-laws-encyclopedia-part-01.md); the "facets" and navigation tables in [information-architecture.md](information-architecture.md); pricing and e-commerce presets in `collestro-design.md` section 12.

---

## C-03. Fitts vs security warnings

**The tension stated.** Fitts's Law pushes frequent targets to be big, near, and fast to hit. Security warnings - the confirm step before an irreversible or sensitive action - exist to slow the user down, add distance, and force a deliberate aim. Optimize purely for Fitts and the destructive action sits one accidental tap from the everyday one; optimize purely for caution and every flow acquires a toll booth users learn to machine-gun through. The conflict is real and daily: where does "fast" end and "deliberate" begin?

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Fitts (speed, proximity) | throughput, flow, motor comfort | fat-finger destruction; implied-adjacency errors |
| Security warnings (friction) | intent confirmation, blast-radius control | warning fatigue; habituation makes the wall invisible |

**When Fitts wins.**

| Context | Reason |
|---|---|
| The action is reversible (undo exists, state is versioned) | speed is safe; friction buys nothing |
| The action is frequent and mundane (send message, save draft) | per-action confirmation tax is unbearable |
| The environment is high-throughput by design (ops consoles) | users are trained; guard the rare and severe instead |
| The warning would fire dozens of times a session | habituation has already defeated it |

**When security friction wins.**

| Context | Reason |
|---|---|
| The action is irreversible or externally visible (delete tenant, publish, wire transfer) | no undo exists downstream |
| The action affects others (share, revoke access, change permissions) | the blast radius exceeds the actor |
| The trigger is adjacent to a frequent action (Delete near Save) | adjacency errors are the known failure mode |
| The user is under stress, rushed, or mid-flow elsewhere | deliberate aim is exactly what is missing |

**Resolution patterns.**

### Pattern 1: Distance, not dialogs

Satisfy both laws by separating destructive from frequent controls with *distance and visual cost*, keeping the confirmation click itself big and easy (Fitts inside the guard). Friction at the placement layer, not the interaction layer.

```jsx
// Good: far placement + typed intent; the confirm button itself is large
<footer className="settings-footer">
  <Button variant="secondary">Save changes</Button>
  <Button variant="ghost" style={{ marginLeft: "auto" }}>Delete account</Button>
  {/* renders a screen-level confirm: input "DELETE", primary button 48px */}
</footer>

// Bad: adjacency + tiny guard link that interrupts nothing
<div>
  <button>Save changes</button>
  <a href="/delete-account" style={{ fontSize: 10 }}>delete</a>
</div>
```

### Pattern 2: Undo beats confirmation

For actions that are *probably* safe to reverse, spend engineering on undo instead of UX on warnings. Toast-with-undo keeps Fitts fully intact and removes the warning entirely - the strongest resolution because it dissolves the conflict rather than splitting it. Use typed intent (Pattern 1) only when undo is genuinely impossible.

```jsx
// Good: optimistic removal with a real undo window
const [undo, setUndo] = useState(null);
function removeItem(id) {
  const snapshot = items.find(i => i.id === id);
  setItems(items.filter(i => i.id !== id));
  setUndo({ snapshot, until: Date.now() + 8000 }); // 8s window, then hard delete
}
```

### Pattern 3: Escalating friction by blast radius

Define three tiers and price them deliberately: Tier 0 reversible - zero friction, undo available; Tier 1 consequential but recoverable - one confirm dialog with specific consequences named; Tier 2 irreversible/external - typed or re-authenticated intent, plus the actual names affected ("This deletes the project 'Atlas' and its 214 uploads"). Publish the tier list in the design system so friction is a decision, not a habit.

**Verification.**

- Incident audit: zero "wrong object destroyed" tickets traceable to adjacency; if one appears, move the destructive control that session.
- Habituation check: median time spent on the confirm dialog should not decay below ~1.5s for Tier 2; machine-gun confirmations mean the tier is mispriced.
- Fitts check: the confirm's primary button meets target-size rules (44px) and is reachable within the flow; friction must not mean a tiny x.
- Undo usage: measure how often undo rescues an action; a near-zero rescue rate means the undo window is invisible, not unneeded.

**Escalation.** Ask the owner when friction has contractual or regulatory standing (finance, health, enterprise SLAs) that forbids undo-based resolutions, or when the business wants destructive actions to be *hard* on purpose (churn defense). Anti-churn friction is a business decision wearing a security costume.

**Cross-references.** [ux-laws.md](ux-laws.md) Fitts's Law; STATE-10 Warning, STATE-17 Confirmation, STATE-28 Undo in [../references/ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) and part 3; optimistic UI rules in `collestro-design.md` section 5; PR-022 Idempotency in [../templates/screen-specification-library.md](../templates/screen-specification-library.md).

---

## C-04. Miller vs progressive disclosure

**The tension stated.** Miller's Law caps what working memory can juggle (about four chunks for true processing, seven plus-or-minus for recall), pushing you to hide everything that is not immediately needed. Progressive disclosure endorses hiding - but for a different reason and with a different edge: the hidden layer must be *discoverable and predictable*, and complexity must grow in step with demonstrated need. The conflict appears when "hide it" (Miller) and "but it must be findable when needed" (progressive disclosure) disagree about *where the boundary sits*. Hide too little and the form is a wall; hide too much and the user discovers, one failure at a time, that the setting they needed was behind a triangle.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Miller (minimal chunking) | low immediate load, fast first pass | missing capability; users cannot form the full map |
| Progressive disclosure (gated depth) | complexity matched to need, teachable path | discovery cost; features become secrets |

**When Miller wins (hide aggressively).**

| Context | Reason |
|---|---|
| First-run and casual sessions | the novice map should have 4 landmarks, not 40 |
| The hidden item is genuinely rare (advanced connection strings) | showing it taxes 99% of sessions |
| The form or view is one step in a longer flow | each step owns a small memory budget |
| Content is reference material read once | chunk for scanning, not for mastery |

**When progressive disclosure wins (show the map, gate the depth).**

| Context | Reason |
|---|---|
| The user is expert and the "advanced" tier is their daily tier | hiding expert tools from experts is a daily insult |
| Hidden options change the meaning of visible ones (schema-affecting) | users must know the shape exists before they commit |
| Errors in the hidden layer are expensive (billing, permissions) | surprise equals cost |
| The task is exploration or learning | the map itself is the product |

**Resolution patterns.**

### Pattern 1: Show the map, gate the detail (summary line per hidden group)

Never hide a group without leaving a factual summary of what is inside. The summary keeps the chunk count low while making the hidden layer predictable - both laws satisfied in one element.

```html
<!-- Good: collapsed, but the collapsed state tells the truth -->
<details>
  <summary>Advanced delivery rules - 2 rules active: retry x3, region EU</summary>
  <fieldset>...</fieldset>
</details>

<!-- Bad: hidden and silent; the user cannot know this exists -->
<div class="advanced-collapsed" aria-hidden="true">...</div>
```

### Pattern 2: Skill-shaped disclosure, not data-shaped

Gate by *task phase*, not by information type. Default view answers "what do I do next"; the same screen, once the user acts, reveals "what am I really changing". The disclosure follows demonstrated need (the user started the operation), which is progressive disclosure's defining condition.

```jsx
// Good: detail unlocks on intent, with the count of affected items up front
const [showImpact, setShowImpact] = useState(false);
return (
  <>
    <p>Unpublish "Atlas" (214 uploads)</p>
    <button onClick={() => setShowImpact(true)}>Review affected items</button>
    {showImpact && <ImpactList ids={atlasUploads} />}
  </>
);
```

### Pattern 3: The four-chunk budget check

For any form or settings page, list what is visible by default. If the count of *decision-required* chunks exceeds four, demote the lowest-frequency chunk into a collapsed group with a summary line (Pattern 1) rather than spreading the page. Repeat until four or fewer remain visible, and verify the demoted items against search/analytics - demotion is a claim about frequency, so it must be backed.

**Verification.**

- Discovery: task completion on "find and change [an advanced setting]" stays under 60 seconds after the change; failures mean the summary lines are vague.
- Error geography: support tickets of the form "I didn't know it would do X" drop after adding summary lines to hidden groups.
- Session telemetry: collapsed groups opened by fewer than ~5% of users are correctly demoted; over ~30% suggests they belong in the default layer.
- Load test: eye-tracking or click-path shows users are not opening every drawer "just in case" (a sign the summary lines failed to inform).

**Escalation.** Ask the owner when demotion would hide a compliance-relevant disclosure (fees, data use) that policy says must be unmissable, or when "advanced" is actually the primary use case for a paying segment the business is courting. Frequency claims and legal visibility are owner decisions.

**Cross-references.** [ux-laws.md](ux-laws.md) Miller's Law and Cognitive Load; LAW-04 and LAW-17 in [ux-laws-encyclopedia-part-01.md](ux-laws-encyclopedia-part-01.md) and [ux-laws-encyclopedia-part-03.md](ux-laws-encyclopedia-part-03.md); progressive disclosure section of [information-architecture.md](information-architecture.md); `collestro-design.md` section 5 ("Progressive disclosure: show the 20% used 80% of the time").

---

## C-05. Postel's Law vs strict validation

**The tension stated.** Postel's Law - be liberal in what you accept, conservative in what you send - asks input handling to tolerate the messiness of real human data: spaces in phone numbers, " St." versus "Saint", plus or minus on country codes. Strict validation asks the opposite: accept only canonical forms, because lenient parsers are how malformed data, duplicate identities, and injection bugs enter the system. Pure Postel builds a database full of near-duplicates the system silently " fixed"; pure strictness builds a form users abandon at the phone field. The modern reading (and the resolution this file adopts) is: **be liberal about format, strict about meaning.**

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Postel (lenient intake) | task completion, inclusion of unusual-but-valid data | silent data mutation, duplicates, parser attack surface |
| Strict validation (canonical intake) | data integrity, unambiguous identity | abandonment, support load, exclusion of edge users |

**When leniency wins.**

| Context | Reason |
|---|---|
| Human-format fields (phone, address, names) | canonical forms do not exist in the wild |
| The system can normalize losslessly (trim, strip separators) | leniency with deterministic cleanup is free |
| Input is display text the system stores verbatim | there is no "wrong" prose |
| Users are typing from paper or voice | they need every format affordance |

**When strictness wins.**

| Context | Reason |
|---|---|
| Identity and keys (email, account ID, IBAN, coupon codes) | one wrong character is a different person or nothing |
| The value drives logic downstream (dates that schedule, quantities that bill) | parse ambiguity becomes money |
| Security-sensitive parsing (filenames, URLs, tokens) | liberal parsers are the classic injection door |
| Duplicates are expensive (one user, one record) | leniency manufactures duplicates |

**Resolution patterns.**

### Pattern 1: Lenient intake, canonical echo, explicit consent to the interpretation

Accept any reasonable format, immediately echo back the canonical interpretation, and make the user confirm it. Leniency becomes a draft, not a commitment.

```jsx
// Good: accept messy input, show the parsed meaning before commit
const [raw, setRaw] = useState("");
const parsed = parsePhone(raw); // strips spaces/dashes, adds +44 from context
return (
  <>
    <input value={raw} onChange={e => setRaw(e.target.value)}
           inputMode="tel" autoComplete="tel" />
    {raw && parsed.ok &&
      <p id="echo">Will be saved as <strong>{parsed.canonical}</strong></p>}
  </>
);
```

### Pattern 2: Replace validation with verification where identity is at stake

For fields where strictness would reject real users (international phone formats, address lines), stop trying to validate the *format* and verify the *value*: send a code, attempt delivery, or show the resolved address from a lookup service. Verification converts the format argument into a solved problem.

```jsx
// Bad: a regex that rejects real-world phones
if (!/^\+?[0-9]{10,14}$/.test(phone)) setError("Enter a valid phone number");

// Good: attempt delivery, let the channel verify
await sendSmsCode(phone); // error surfaces as "we couldn't reach this number"
```

### Pattern 3: A strictness tier table in the design system

Publish per-field-type policy so engineers stop relitigating: Tier F (format-lenient, meaning-strict: phone, address, name), Tier K (strict both: coupon code, IBAN, email syntax pre-verification), Tier T (free text, sanitized: notes, descriptions). Every new field gets a tier; the tier decides blur behavior, error copy, and storage form. The conflict then never reaches the individual PR.

**Verification.**

- Completion: field-level abandonment drops on formerly strict fields after tiering.
- Integrity: duplicate and unparseable record rates do not rise after leniency changes (watch 30 days, not one).
- Security review: the lenient parser is the only place input is interpreted, it is fuzz-tested, and its output is canonicalized *before* storage or logic.
- Echo rate: users accepting the canonical echo exceed 90%; frequent corrections mean the parser guesses wrong.

**Escalation.** Ask the owner when leniency would silently transform legally meaningful data (names on invoices, addresses on customs forms) or when strictness is required by an upstream counterparty (bank API, tax authority). Data policy is not a designer's unilateral call.

**Cross-references.** [ux-laws.md](ux-laws.md) Postel's Law and Tesler's Law; LAW-05 in [ux-laws-encyclopedia-part-01.md](ux-laws-encyclopedia-part-01.md); form rules in `collestro-design.md` section 5; STATE-09 Validation in [../references/ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md); PR-022 Idempotency context in [../templates/screen-specification-library.md](../templates/screen-specification-library.md).

---

## C-06. Peak-End vs data density

**The tension stated.** The Peak-End Rule says people judge an experience by its most intense moment and its ending, not its average - so craft the ending. Data density (and the operational-dashboard tradition) says every screen the user works on must show the full state of their data, because hiding numbers from a working professional creates blind spots and mistrust. The conflict: a "designed" summary ending (a clean recap, a celebratory close) editorializes the data, while an honest data wall makes no moment peak and no ending feel resolved. Reporting flows, dashboards, and any "session" that ends in output (export, report, batch run) live on this fault line.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Peak-End (shaped summary) | memory of the experience, perceived quality, return usage | editorializing: peaks may hide the average truth |
| Data density (full disclosure) | trust, precision, auditability | experiences that are correct and forgotten; no anchor |

**When Peak-End wins.**

| Context | Reason |
|---|---|
| The output is consumed once and remembered (monthly report, trip recap) | memory is the deliverable |
| The audience is non-analyst stakeholders | a shaped narrative is the interface to the numbers |
| The session ends in an emotional decision (submit application, complete onboarding) | the close sets the relationship |
| The full data is available on demand one click away | shaping does not remove truth |

**When data density wins.**

| Context | Reason |
|---|---|
| The screen is a workspace used all day (trading, ops, monitoring) | there is no "end"; there is only the work |
| Numbers drive immediate, consequential action | summary smoothing hides anomalies |
| The user is a professional auditor of their own data | trust requires the raw layer |
| Variance itself is the signal (QC, safety, incident review) | a curated peak can literally be the wrong row |

**Resolution patterns.**

### Pattern 1: Sequence - dense work, shaped close

Keep the working surface fully dense and unedited. At the *session boundary* (export, batch completion, end-of-period), generate a shaped summary layer: the outcome, the notable variance, the next action. Density is never edited, only concluded.

```text
Batch import, step 3 of 3 (the end):

  Import complete - 1,204 rows imported, 9 rows need attention
  [ the 9 rows, right here, sortable, exportable ]   <- density survives
  [ Download full log ]  [ Fix the 9 rows ]          <- the close is shaped
```

### Pattern 2: Density with an honest peak (annotate, do not curate)

In dense workspaces, make the peak a *real* extremum, not an editorial choice: annotate the actual maximum, anomaly, or threshold breach, visually. The peak is pulled from the data, so memory is shaped without lying.

```jsx
// Good: the peak is the data's own extremum, flagged in place
<LineChart data={latency} markers={[peakOf(latency), thresholdBreach()]} />
// Bad: a curated "highlight" chosen for story value
<LineChart data={latency} markers={[marketingLaunchDay]} />
```

### Pattern 3: The dual-layer contract (summary promises the detail)

Wherever a shaped summary exists, bind it contractually: every figure in the summary is clickable into the exact filtered raw view that produced it. This converts "summary versus density" into "summary plus provable density" - the pattern that survives audits.

**Verification.**

- Recall test: a week later, users can name the outcome and the one notable variance (Peak-End delivered) *and* find the underlying rows in under a minute (density delivered).
- Trust check: no summary figure lacks a drill-down; spot-check ten.
- Workspace mode: in all-day workspaces, confirm no "closing moment" pattern has crept in (celebratory states belong to task flows, not monitoring screens).
- Anomaly fidelity: every anomaly the data would show unshaped still appears in the shaped view.

**Escalation.** Ask the owner when the shaped summary will be shown onward to third parties (a report the user forwards): narrative framing of shared numbers is a communications decision. Also escalate if "the peak" would be a failure the business prefers not to surface - refuse quietly burying it; that is an honesty violation (section 2), not a design choice.

**Cross-references.** [ux-laws.md](ux-laws.md) Peak-End Rule; LAW-06 in [ux-laws-encyclopedia-part-01.md](ux-laws-encyclopedia-part-01.md); the dashboard and admin presets in `collestro-design.md` section 12; STATE-15 Partial Success and STATE-21 Background Processing in the UI state encyclopedia.

---

## C-07. Aesthetic-Usability vs clarity-first

**The tension stated.** The Aesthetic-Usability Effect says users perceive attractive designs as more usable and forgive them more - so invest in beauty. Clarity-first says that for consequential tasks the forgiveness is the trap: beauty that smooths over an unclear flow produces users who approve things they did not understand, and the discovery of the gap arrives at the worst moment (bill, diagnosis, contract). The conflict is not "ugly versus pretty" - it is whether aesthetic investment should be allowed to *dampen scrutiny* on screens whose job is to provoke scrutiny.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Aesthetic-Usability | first impressions, tolerance, brand affect | forgiving real defects; polish masking gaps |
| Clarity-first | informed consent, error rates, comprehension | friction and a colder first impression |

**When Aesthetic-Usability leads.**

| Context | Reason |
|---|---|
| Low-stakes browsing and discovery | tolerance buys exploration time |
| Errors are cheap and recoverable | the halo costs nothing real |
| Competing on feel in a crowded, commodity category | aesthetics are the differentiator |
| The aesthetic comes from the subject (craft, texture, material) | meaning and beauty reinforce, not mask |

**When clarity-first leads.**

| Context | Reason |
|---|---|
| Consequential consent screens (pricing, terms, medical, legal) | scrutiny is the task |
| Error-prone data entry with external effects | tolerance postpones and amplifies errors |
| Trust must be earned by evidence, not felt | the halo decays on first contradiction |
| The audience is expert and evaluates substance | experts discount style fast |

**Resolution patterns.**

### Pattern 1: Polish the frame, sharpen the stakes

Apply full aesthetic craft to surfaces where tolerance helps (navigation, browsing, feedback) and deliberately *de-polish* consequential moments into plainness: fewer decorations, more specific numbers, consequences stated in plain text, a comparison, a confirm list. The contrast itself is the clarity device.

```text
Checkout review - deliberately plain:

  You are paying  1,204.00 EUR / month
  Starts          12 Mar 2026
  Minimum term    12 months, then auto-renews
  Cancel          anytime before 12 Mar; after that, notice period 3 months
  [ Confirm and pay ]
```

No gradient, no celebratory confetti before consent: the calm, specific block *is* the aesthetic of trustworthiness.

### Pattern 2: Subject-derived beauty only

Where beauty is wanted on consequential screens, derive it from the domain's materials (ledger paper, clinical cool-white, timetable rhythm - see [../references/tokens.md](../references/tokens.md)) rather than from decorative layers. Subject-derived beauty reads as *competence*, which raises scrutiny in the right way, whereas generic gloss reads as *salesmanship*, which lowers it.

### Pattern 3: Separate the measurement

Never let aesthetic praise substitute for task metrics. Run the aesthetic-first impression test (5-second) and the comprehension test (what will happen, what will it cost, how do I get out) as two separate instruments, and ship only when both pass. If a design passes the first and fails the second, it is not finished - it is persuasive.

**Verification.**

- Comprehension: without scrolling back, users can state the total cost, the commitment, and the exit path; target 90% on consequential screens.
- Halo audit: list every decorative element on the consequential screen; each must either aid comprehension or be removed.
- First-impression scores for the *frame* (browse surfaces) should remain high - clarity-first is a scope, not a philosophy of ugliness.
- Error mix: post-launch, confusion-type errors ("I didn't realize") trend to zero even as cosmetic complaints may rise slightly.

**Escalation.** Ask the owner when the business wants the consequential screen to feel effortless *because* friction measurably costs conversion and the task is high-commitment (long contracts, credit). Present the two metrics separately and make the tradeoff explicit; design should not absorb that decision silently.

**Cross-references.** [ux-laws.md](ux-laws.md) Aesthetic-Usability Effect; LAW-07 in [ux-laws-encyclopedia-part-02.md](ux-laws-encyclopedia-part-02.md); fintech/health preset in `collestro-design.md` section 12; token worlds in [../references/tokens.md](../references/tokens.md); STATE-17 Confirmation in the UI state encyclopedia.

---

## C-08. Goal-Gradient vs honesty

**The tension stated.** The Goal-Gradient Effect says effort accelerates as a goal approaches, and that visible progress itself motivates - so show progress bars, completion percentages, "2 steps left". Honesty (section 2 of this manual, and the trust contract) forbids any progress representation the system knows to be false: inflated percentages, fake remaining steps, invented "profiles 80% complete" scores. The conflict is sharp because manipulation and motivation use the same pixels. A progress bar that ends at 90% then reveals "just one more step" is not a design choice; it is a dark pattern wearing a law.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Goal-Gradient (progress cues) | motivation, completion rates, return effort | when uncoupled from truth: betrayal at the "end" |
| Honesty (truthful states) | trust, long-term retention, consent quality | slightly lower short-term completion |

**When Goal-Gradient cues win.**

| Context | Reason |
|---|---|
| The goal was set by the user (their checklist, their export) | motivation for self-chosen goals is legitimate |
| Progress is computable from real state (3 of 5 steps done) | the cue is a fact, not a nudge |
| The task is long and resumable | progress restores context across sessions |
| Multi-step flows with a genuinely fixed step count | steps-left is knowable and stable |

**When honesty overrides the cue.**

| Context | Reason |
|---|---|
| The percentage is derived from engagement, not progress ("profile 80%") | engagement is not a goal the user set |
| Steps would multiply after the bar (the 90% wall) | the cue will be false within the same flow |
| The metric is a business proxy wearing a user costume | see escalation below |
| The system cannot know remaining work (open-ended imports) | a fake number is worse than no number |

**Resolution patterns.**

### Pattern 1: Bound the principle - real state machines only

Every progress cue must be derivable from the flow's state machine: `stepsDone / stepsTotalKnown`. If the total is unknowable, show phase progress ("uploading... 3 files left") instead of a percentage. The rule kills the fake-bar class entirely.

```jsx
// Good: percent is a projection of real FSM state
const total = steps.length;
const done = steps.filter(s => s.status === "done").length;
<p aria-live="polite">Step {done + 1} of {total} - {steps[done].title}</p>

// Bad: percent invented for motivation
<Progress value={90} />  // followed by two more steps and a "survey"
```

### Pattern 2: Pay the debt - show the true cost of remaining work

Where the honest number is discouraging (a genuinely long upload), keep honesty and recover motivation by making remaining work *concrete and small at the front*: time remaining from measured throughput, number of items left, what happens after. Motivation from specifics beats motivation from flattery.

```jsx
// Good: measured, specific, calm
<p>{uploaded} of {files.length} files - about {etaMin} min left, you can close this tab</p>
// Bad: velocity theater
<Progress animated value={fakePercent} label="Almost there!" />
```

### Pattern 3: Onboarding checklists for goals the user adopted

Completion checklists are legitimate when the items are real actions that unlock real capability for the user (connect calendar, invite teammate, create first doc), each item shows what it unlocks, and dismissal is respected. The checklist is a map of capability, not a leaderboard of compliance.

**Verification.**

- Truth audit: for each progress surface, trace the number to the state machine; any number with no source is removed, not defended.
- End-of-bar fidelity: no flow shows "done" followed by a newly revealed step; instrument the last step and alert on post-completion steps.
- Drop-off profile: if a truthful bar *increases* abandonment at a specific step, fix the step (it is genuinely bad), not the bar.
- Return behavior: users resuming across sessions land mid-flow with context restored (progress cues are doing their real job).

**Escalation.** Ask the owner whenever a proposed cue is engagement-derived ("profile strength", "setup 80%") or tied to a conversion KPI that the truthful number does not meet. Present both numbers; the decision to show the flattering one is a business-ethics decision, and the design system records it as an owner-approved exception or refuses it.

**Cross-references.** [ux-laws.md](ux-laws.md) Goal-Gradient Effect and Zeigarnik Effect; LAW-11 and LAW-12 in [ux-laws-encyclopedia-part-02.md](ux-laws-encyclopedia-part-02.md); STATE-04 Progress and STATE-33 Multi-Step Form in [../references/ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md); the honesty rule in section 2 of this file; SaaS onboarding preset in `collestro-design.md` section 12.

---

## C-09. Zeigarnik vs calm UI

**The tension stated.** The Zeigarnik Effect says interrupted or incomplete tasks stay in memory and create tension that pulls users back - so surfaces that remind you of the unfinished are engaging by design. Calm UI (and the selective-attention research behind it) says every persistent reminder is a tax on the 95% of the session spent doing something else: badges, pulsing dots, "you have 3 unfinished drafts" banners, and streak counters are all interruptions with a brand. The conflict: which incompleteness deserves a permanent seat in the interface, and which deserves to wait until the user asks?

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Zeigarnik (persistent cues) | task resumption, completion rates | ambient anxiety; the badge becomes wallpaper |
| Calm UI (silence by default) | focus, trust in the surface's quiet | forgotten work; real resumption lost |

**When Zeigarnik cues win.**

| Context | Reason |
|---|---|
| The unfinished task has real user cost if forgotten (unsigned document, unpaid invoice) | the reminder protects the user |
| Work is genuinely resumable in one action (a half-written post) | the cue restores context, not guilt |
| The user created the task themselves and set no due date | gentle existence markers serve memory |
| Long-running background work completes (upload done, export ready) | the cue marks a state change, not a nag |

**When calm UI wins.**

| Context | Reason |
|---|---|
| The "task" is engagement the system wants, not work the user wants | manufactured incompleteness is a dark pattern |
| The cue would be permanently visible with no state change | static badges train users to ignore badges |
| The session context is someone else's focus time (shared tools, kiosks) | ambient cues leak across contexts |
| Anxiety is the product's own cost driver (health, finance dashboards) | alarm fatigue is measurable and harmful |

**Resolution patterns.**

### Pattern 1: One resumption point, always in the same place

Instead of scattered reminders, keep a single, predictable "Continue" surface (the app's home or the toolbar's leftmost slot) that lists genuinely resumable work with enough context to resume in one click. Calm everywhere else.

```text
Home / "Continue" surface (the only place resumption lives):

  Continue where you left off
  - Draft: "Q3 plan" - edited 2h ago        [ Open ]
  - Upload: 8 of 12 files done - paused     [ Resume ]
  (nothing here if nothing is resumable - the empty state is silence)
```

### Pattern 2: State-change cues, not state-constant cues

Cues earn visibility only while a state is *new*: a completion toast, an arrival dot that clears on first view. Incompleteness that persists for days belongs in the Continue surface, never as an always-on badge. Classify every cue in the inventory as transient or persistent; persistent ones require a user-cost justification in the spec.

```jsx
// Good: the dot exists only while unread, then disappears
{hasNewResults && <span className="dot" aria-hidden="true" />}
<span className="sr-only" role="status">New results available</span>

// Bad: the exclamation badge that never clears
<span className="badge pulse">!</span>  // pinned forever since 2023
```

### Pattern 3: Deadline-bound cues for real obligations

For genuine obligations (invoice due, signature required), the cue is allowed to persist but must be bound to the deadline: quiet early, specific late ("due in 2 days"), and it names the exact consequence. Time-bound persistence reads as service; time-free persistence reads as nagging.

**Verification.**

- Badge half-life: measure how long persistent badges stay un-actioned; over ~2 weeks means the cue has become wallpaper - demote it to the Continue surface.
- Resumption success: users clicking a resumption cue complete the task within one session at a high rate; low rates mean the cue lacks context.
- Anxiety audit (for health/finance): review the cue inventory with the domain question "does this alarm reflect a state change?" every cue that fails is transient-ized.
- Silence check: screenshot the default state with zero activity; it should contain no pulsing elements at all.

**Escalation.** Ask the owner when the business wants engagement cues (streaks, unfinished-profile badges) whose user cost is real but conversion benefit is proven. Present the wallpaper data and the anxiety cost; the decision to keep them is an owner decision with a review date, not a default.

**Cross-references.** [ux-laws.md](ux-laws.md) Zeigarnik Effect and Selective Attention; LAW-12 and LAW-16 in the encyclopedia parts 2-3; STATE-02 Loading, STATE-21 Background Processing, STATE-28 Undo in the UI state encyclopedia; the calm-UI ethos in `collestro-design.md` section 6 (motion answers action, does not decorate).

---

## C-10. Cognitive Load vs completeness

**The tension stated.** Cognitive Load Theory says intrinsic load (the task's real complexity) plus extraneous load (the interface's bad organization) must fit in working memory, so interfaces must be lean. Completeness says the interface is the user's only window into the system state, and hiding anything that bears on the decision produces uninformed decisions and "I didn't know" support tickets. The conflict shows up in every review screen, every settings page, and every dashboard: how much of the system's truth must be *on the screen*, versus discoverable? Unlike C-04 (which concerns *when* to hide), this conflict concerns *what the decision itself requires* - completeness argues the decision-relevant set must be fully present, however large it is.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Cognitive Load (leanness) | comprehension speed, fewer misreadings | blind-spot decisions |
| Completeness (full decision data) | decision quality, auditability | walls of data nobody reads |

**When Cognitive Load wins.**

| Context | Reason |
|---|---|
| The task has one right answer and no tradeoffs (confirm email format) | extra data is pure noise |
| Users are new and the flow is guided | scaffolding beats completeness during learning |
| Data shown is stable and irrelevant to the decision at hand | it can wait in a details view |
| The interface is a consumer surface, not a workbench | the audience is not paid to hold state |

**When Completeness wins.**

| Context | Reason |
|---|---|
| The decision has visible tradeoffs (allocate budget, pick plan) | the comparison *is* the task |
| Errors are expensive and irreversible | every relevant field earns its place |
| The user is a professional operating the system | the screen is their instrument panel |
| Regulation or audit requires visibility of the deciding factors | completeness is the compliance surface |

**Resolution patterns.**

### Pattern 1: Decision-relevant completeness (the completeness criterion)

Define completeness by *causal relevance to the decision*, not by data volume. List every input the decision outcome depends on; all of them must be visible. Everything causally irrelevant to the decision is movable to detail views without guilt. This turns a philosophy fight into an enumeration task.

```text
Refund approval screen - decision inputs enumerated:

  Order, amount, payment method            [visible]
  Customer history: refunds in 12 mo: 2    [visible - causally relevant]
  Fraud signals: none / 2 low signals      [visible]
  Internal notes (irrelevant to decision)  [collapsed, summary line]
```

### Pattern 2: Chunk the complete set with progressive structure

When the decision-relevant set is genuinely large (a contract review), completeness wins but Cognitive Load is paid via structure: numbered sections, a stable left-rail map showing which sections are reviewed, and a running "you have reviewed 6 of 9" state. Structure converts load from memory into wayfinding - the load moves to perception, which is cheaper.

```jsx
// Good: complete data, chunked, with review state persisted
<ReviewRail sections={contractSections} reviewed={reviewedSet} />
<p aria-live="polite">Reviewed {reviewedSet.size} of {contractSections.length}</p>
```

### Pattern 3: Layered default depth per expertise

For mixed audiences, the complete surface is the *expert* default; a guided mode walks the same complete set in narrative order, marking each item decided. Same data, different chunking - the completeness debt is paid in both modes, and mode is switchable without losing state.

**Verification.**

- Blind-spot audit: enumerate the decision inputs; for each, ask a test user to name it from the screen. Unnamable inputs are completeness failures regardless of how calm the screen feels.
- Misreading rate: decisions reversed or corrected within 24h should not rise after leanness changes.
- Structured-review time: chunked-complete screens should add less than ~30% time versus an unstructured wall (structure is paying for itself).
- Expert spot check: professionals must confirm nothing decision-relevant was demoted.

**Escalation.** Ask the owner when completeness requires showing data the business prefers not to surface (fees, known risks, prior incidents) or when "guided mode" would legally count as advice. Both are policy calls; the design system records the outcome as a documented layer.

**Cross-references.** [ux-laws.md](ux-laws.md) Cognitive Load and Miller's Law; LAW-17 in [ux-laws-encyclopedia-part-03.md](ux-laws-encyclopedia-part-03.md); C-04 in this file (the "when to hide" twin); the admin/data preset in `collestro-design.md` section 12; STATE-19 Conflict and STATE-31 Old Data for completeness of *state* truth.

---

## C-11. Doherty Threshold vs honest progress

**The tension stated.** The Doherty Threshold says system response under ~400ms keeps users engaged and in flow, so the interface should always *feel* instant. Honest progress says a response that only feels instant - optimistic rows that silently roll back, skeletons that mask a failed request, a spinner that ends in "nothing happened" - trades trust for throughput. The conflict is sharpest at the boundary between perceptual tricks (which are fine) and state misrepresentation (which is not). Every team meets it when a "snappy" optimistic write meets its first server rejection.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Doherty (perceived speed) | flow, engagement, tolerance for latency | misrepresented state; rollback surprise |
| Honest progress (truthful latency) | trust, correct mental models | sluggish feel; users invent their own theories of delay |

**When Doherty wins outright.**

| Context | Reason |
|---|---|
| Pure perceptual feedback (hover, press, focus states) | no data truth is at stake |
| Optimistic UI for *reversible* actions with a visible rollback path | speed plus honesty is achievable together |
| Prefetching and cached-first rendering with staleness labels | the trick is disclosed by design |
| Skeletons that match the final layout exactly | the placeholder promises nothing false |

**When honest progress wins.**

| Context | Reason |
|---|---|
| Irreversible or externally visible writes (payments, sends, publishes) | a wrong "sent" is worse than a slow "sending" |
| Latency is long and variable (report generation, batch jobs) | fake quickness collapses at the reveal |
| The operation's result determines the user's next hour | plans must be based on real state |
| Network conditions are known-bad or offline-capable modes exist | pretending online is the failure mode |

**Resolution patterns.**

### Pattern 1: Skeleton that tells the truth about shape and duration

Skeletons are allowed when they match the final layout exactly (no layout shift) and are paired with a real duration class: under ~1s show nothing, 1-10s show skeleton, over 10s show phase progress with cancel. The threshold table is the resolution - it tells you when to fake motion and when to tell time.

```jsx
// Good: duration-tiered honesty
if (!data) {
  if (elapsed < 1000) return null;                    // instant class: no spinner
  if (expected < 10000) return <Skeleton matchedToLayout />;
  return <PhaseProgress stages={["queued","running","done"]} elapsed={elapsed} />;
}
```

### Pattern 2: Optimistic with a contract (reversibility or visible rollback)

Optimistic UI is honest when its rollback is *visible and calm*: the row stays, marked pending, and on failure it either reverts with a named reason or enters retry state with user content preserved. The user never discovers the lie by accident; the UI volunteers it.

```jsx
// Good: optimistic row with an honest pending state
<li className={item.pending ? "row row--pending" : "row"}>
  {item.title}
  {item.pending && <span role="status">saving...</span>}
  {item.error && <span role="alert">Not saved - retry? <button>Retry</button></span>}
</li>
```

### Pattern 3: Fast path, honest fallback (cache-first with staleness shown)

Serve cached data instantly (Doherty satisfied), but label freshness explicitly ("updated 2 min ago", a stale badge after threshold) and make refresh one obvious action. The speed is real; the honesty lives in the staleness contract. This pattern powers dashboards and feeds without lying to anyone.

**Verification.**

- Rollback audit: trigger failures in a test environment; every optimistic write either rolls back visibly or enters a retry state - no silent reverts.
- Layout shift: skeleton-to-content swap has zero CLS (compare screenshots at 375px and 1440px).
- Threshold compliance: instrument p50/p95; nothing shows an unexplained spinner past 10s without cancel or background option.
- Staleness fidelity: cached views always show a correct freshness label; sample-test by stopping the backend clock.

**Escalation.** Ask the owner when honest latency would reveal infrastructure weaknesses (a "queued behind 400 jobs" screen that is accurate but alarming). Present the truthful phase view and the marketing-risk framing together; softening truthful phase language is an owner call, removing it is not (section 2).

**Cross-references.** [ux-laws.md](ux-laws.md) Doherty Threshold; LAW-10 in [ux-laws-encyclopedia-part-02.md](ux-laws-encyclopedia-part-02.md); STATE-02 Loading, STATE-27 Optimistic UI, STATE-31 Old Data, STATE-41 Streaming Partial Output in the UI state encyclopedia; feedback timing tiers in `collestro-design.md` section 5.

---

## C-12. Proximity vs alignment

**The tension stated.** Proximity says near things group, so a label must sit closer to its field than to anything else - even if that breaks the column grid. Alignment says elements on shared edges form clean lines the eye travels, so labels should align in a column - even if that widens the label-to-its-field gap and fakes a grouping the data does not have. The classic casualties: left-aligned label stacks where every label floats equally far from every field (alignment won, grouping died), and ragged "designed" clusters where nothing lines up and the eye has no path (proximity won, structure died). Both principles are strong; they disagree about edge geometry.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Proximity (grouping truth) | correct parsing of what belongs to what | ragged layouts; no reading path |
| Alignment (grid coherence) | scanability, rhythm, perceived craft | false groups; labels orphaned from fields |

**When Proximity wins.**

| Context | Reason |
|---|---|
| Label-field pairs in dense forms | mis-grouping a label is a real usability error |
| Icon-and-caption pairs, image-and-caption pairs | the pair is the unit, not the edge |
| Data clusters that genuinely differ in width (key-value blocks) | forcing alignment would invent false equality |
| Small components inside cards | the component's internal logic outranks the page grid |

**When Alignment wins.**

| Context | Reason |
|---|---|
| Repeated item structures (table rows, list rows) | shared edges make rows scannable as a column |
| Long reading text | left edge regularity is the reading path |
| Navigation and toolbar items | the row is the group, alignment is its glue |
| Marketing and editorial layouts where rhythm carries meaning | the grid is the composition |

**Resolution patterns.**

### Pattern 1: Grid the containers, proximity inside

Resolve by scale: the page grid governs containers (cards, form sections, panels - aligned edges everywhere), while proximity governs *inside* each container (label hugging field, caption hugging image). Both laws get full jurisdiction at their own scale, which is where each was meant to operate.

```css
/* Good: grid for sections, proximity for label-field pairs */
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s6); }
.field label { display: block; margin-block-end: var(--s1); }
.field { margin-block-end: var(--s4); }   /* pair gap < group gap, always */

/* Bad: one rule for everything - labels align but abandon their fields */
.form-grid label { position: absolute; left: 0; }  /* every label 200px from its field */
```

### Pattern 2: The ratio rule (2:1) as the tie-breaker

When a container must choose, apply the gestalt ratio ([gestalt.md](gestalt.md), Proximity): the gap between groups must be at least twice the gap within a group. If alignment forces intra-group gaps wider than inter-group gaps, the grouping is false - restructure rather than widen the page gutter. The ratio converts an aesthetic argument into a checkable number.

```text
Good: intra 8px, inter 24px          Bad: intra 24px, inter 16px
  Email  [____________]                 Email
                                         [____________]   <- label far from field
  Phone  [____________]                 Phone
                                         [____________]   <- fields read as one blob
```

### Pattern 3: Alignment by measurement, proximity by exception

In dense operational layouts, align to the *unit*: each key-value pair keeps its own internal alignment (keys left-aligned within the pair), while pairs are placed by proximity logic. Alignment operates at whatever scale the true unit has, which dissolves the conflict by redefining what "the element" is.

**Verification.**

- The squint test: at blur, groups read as clusters and columns read as lines - both at once.
- Grayscale five-second test: users can say which label belongs to which field with 100% accuracy.
- Ratio audit: measure computed gaps; intra < inter in every form section (CSS variables make this greppable).
- Zoom check at 200%: proximity relationships survive reflow; no label drifts into a neighbor's group.

**Escalation.** Ask the owner when brand guidelines mandate a strict edge grid that structurally violates the ratio in forms (some identity systems do). Offer the compliant alternative (single-column, labels above fields), and record the exception if the brand wins; grouping errors then belong to the brand owner, not the implementation.

**Cross-references.** [gestalt.md](gestalt.md) Proximity, Continuity, and Uniform Connectedness; LAW-19 and LAW-22 in [ux-laws-encyclopedia-part-04.md](ux-laws-encyclopedia-part-04.md); layout rules in `collestro-design.md` section 4; the token spacing scale in [../references/tokens.md](../references/tokens.md).

---

## C-13. Common Region vs whitespace economy

**The tension stated.** Common Region says elements sharing a bounded area (a card, a boxed fieldset, a tinted panel) read as one group - borders and fills are the loudest grouping tool available. Whitespace economy (and density-first traditions) says every border and fill costs pixels, adds visual noise, and boxes that nest in boxes quickly become the "bordered card in a bordered card" mess every audit has met. The conflict: how much bounding does the hierarchy actually need, and where does bounding stop clarifying and start cluttering?

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Common Region (explicit bounds) | unambiguous grouping, scannable zones | box overload; visual noise; cramped interiors |
| Whitespace economy (open layout) | calm, density, cheaper hierarchy | ambiguous groups; structure only experts see |

**When Common Region wins.**

| Context | Reason |
|---|---|
| Groups must survive reflow and variable content (dynamic forms, panels) | spacing alone fails when content reshapes |
| Regions nest semantically (sections within sections) | bounds carry the hierarchy for skim-readers |
| Drag-and-drop or selection targets exist | the region is functional, not decorative |
| Mixed-status content shares one area (a flagged account block) | the boundary separates status from surroundings |

**When whitespace economy wins.**

| Context | Reason |
|---|---|
| Top-level layout on calm surfaces | the page itself is the region; one less box |
| Deep nesting (more than two levels) | boxes in boxes in boxes collapse into noise |
| Mobile viewport pressure | padding + borders eat the content budget |
| Editorial and reading surfaces | fences interrupt prose rhythm |

**Resolution patterns.**

### Pattern 1: One border tier, then spacing steps

Allow exactly one explicit bound per screen region (the outer panel), and express every inner grouping with the spacing ratio and typography scale. Depth is encoded by *indent plus smaller gap*, not by more boxes. This is the default resolution for settings, forms, and dashboards.

```css
/* Good: one tier of bounds; hierarchy via spacing and type */
.panel { border: 1px solid var(--line); border-radius: var(--r-md); padding: var(--s4); }
.group + .group { margin-block-start: var(--s8); }      /* inter-group */
.group :is(h3,p) { margin-block-end: var(--s2); }       /* intra-group */

/* Bad: boxes all the way down */
.card > .card > .card { border: 1px solid var(--line); padding: var(--s2); }
```

### Pattern 2: Region by surface-step instead of line

When a region must be visible but a border would be noisy (nested groups, hover targets, sub-panels), use a background step (`--surface-2`) or a single shared edge rather than a full fence. Common Region is satisfied - the law never demanded a rectangle, only a shared bounded area - while the ink cost stays near zero.

```css
/* Good: bounded area, no border */
.subgroup { background: var(--surface-2); border-radius: var(--r-sm); padding: var(--s3); }
/* Bad: a border to say what a tint already said */
.subgroup { border: 1px solid var(--line); background: var(--surface-2); }
```

### Pattern 3: Bounds that do work (functional regions)

Reserve explicit regions for areas that are operationally real: drop targets, selected multi-edit sets, error groups (the fieldset that fails together is boxed together - see STATE-09). Decorative boxes are removed first in audits; functional boxes are defended last. The rule of thumb: if removing the box would make an interaction ambiguous, it stays.

**Verification.**

- Nesting audit: no visual path crosses more than one explicit bound to reach content; deeper hierarchies must use surface-steps or indentation.
- Squint test: groups still separate with borders hidden (meaning the spacing alone was structural), and gain clarity with the one bound tier applied.
- Density check: measure padding-to-content ratio inside regions; interiors keep at least ~60% content share.
- Removal test: delete each decorative box; if no grouping ambiguity results, the removal ships.

**Escalation.** Ask the owner when the product's brand pattern mandates carded everything (some enterprise identity kits do) and density data shows a comprehension cost. Offer the surface-step compromise; if the brand wins, document it as a brand-driven exception with a review date.

**Cross-references.** [gestalt.md](gestalt.md) Common Region, Uniform Connectedness, and Praegnanz; LAW-23 and LAW-25 in the encyclopedia parts 4-5; elevation logic in `collestro-design.md` section 14 (border or surface-step separation preferred in dense UI); C-12 in this file (the spacing-ratio tie-breaker).

---

## C-14. Serial Position vs chronological truth

**The tension stated.** The Serial Position Effect says people best remember what comes first and last in a list, so the important items should open and close the sequence. Chronological truth (the exact-scheme tradition in [information-architecture.md](information-architecture.md), and audit expectations) says time-ordered data must stay time-ordered, because reordering history by "importance" quietly corrupts the record and destroys predictability. The conflict: every activity feed, changelog, transaction list, and inbox meets it. Front-loading the good stuff is a memo; keeping the log is a duty.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Serial Position (arranged for memory) | attention on what matters; faster decisions | a history users can no longer trust or predict |
| Chronological truth (stable order) | auditability, predictability, mental model of the log | important events buried at position 40 |

**When Serial Position wins.**

| Context | Reason |
|---|---|
| The list is a *presentation*, not a record (landing highlights, marketing feed) | no audit expectation exists |
| Items are peers with no natural order (features, options) | position is a free variable |
| The screen answers "what should I look at?" | importance ordering is the job |
| The underlying data remains queryable in true order elsewhere | memory shaping does not corrupt the record |

**When chronological truth wins.**

| Context | Reason |
|---|---|
| The list is a system of record (transactions, audit log, changelog) | order is part of the data's meaning |
| Users need to predict where the next item appears | reorder-on-importance breaks the search model |
| Entries are evidence (compliance, moderation, incident review) | curation is falsification |
| Sorting is user-visible state shared across sessions (URL, saved views) | silent reordering desynchronizes collaborators |

**Resolution patterns.**

### Pattern 1: Split the audience - the log plus the briefing

Keep the chronological log intact and untouched as the source of truth; put the memory-shaped view in a separate layer above it ("Today's summary: 3 approvals, 1 failed payment") that links into filtered log views. The summary may reorder; the log never does. Every summary claim resolves to a filterable log query.

```text
Activity page:

  TODAY  3 approvals - 1 failed payment - 2 new members   <- briefing (shaped)
  -----------------------------------------------------
  All activity (newest first)                 [Filter v]  <- log (truth)
  09:41  Payment failed - card declined ...
  09:12  Invoice #2041 approved by M. Chen ...
```

### Pattern 2: Chronological log with stable, honest emphasis

Where one surface must serve both, keep chronological order but mark significance with per-row markers (status color + text, pinned "critical" rows that are *explicitly* labeled as pinned and only for true alarms). Position stays truthful; salience comes from annotation, not reordering. Pinned rows must be visually distinct from the flow (a labeled band), never blended in.

### Pattern 3: User-controlled ordering as the escape

Offer sort presets ("Newest", "Largest", "Needs action") with the current sort visible and persistent in the URL. The system's default stays chronological (truth); importance views become explicit user choices rather than designer impositions - and can be shared, which chronological views handle gracefully.

**Verification.**

- Trust test: users can predict where yesterday's last event appears within two interactions; failed predictions mean the order is editorialized.
- Finding test: given a known event ("the failed payment on Tuesday"), users find it in under 30 seconds via the log or its filters.
- Pin discipline: pinned rows exist only for alarm-level events, clear automatically, and never exceed a handful; a permanent pin is a defect.
- Summary fidelity: every briefing claim deep-links into the log view that generated it (spot-check ten links).

**Escalation.** Ask the owner when a "presentation view" of record data will be exported or forwarded as if it were the record (a filtered dashboard printed for an auditor). Curated views masquerading as logs are a compliance question; the design provides the split-view pattern and refuses to blend the layers.

**Cross-references.** [ux-laws.md](ux-laws.md) Serial Position Effect; LAW-30 in [ux-laws-encyclopedia-part-05.md](ux-laws-encyclopedia-part-05.md); exact organization schemes in [information-architecture.md](information-architecture.md); the time-aware UI rule and "recents" guidance in `collestro-design.md` section 5.

---

## C-15. Tesler's Law vs hidden complexity

**The tension stated.** Tesler's Law says complexity cannot be destroyed, only moved: every shortcut the interface takes, someone (usually the system's engineers) must absorb the complexity elsewhere. Hidden complexity is the dark twin of that trade: complexity absorbed *unwisely* - magic that works on the demo path and fails on real paths - leaves users unable to understand or fix failures, and leaves the next engineer archaeology instead of structure. The conflict: how much complexity may the system silently absorb before the absorption itself becomes the bug? "Smart defaults" and "automatic everything" are where this conflict lives.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Tesler (absorb complexity) | effortless mainline; fewer decisions for most users | opaque failure; unmaintainable magic |
| Hidden-complexity caution (make mechanisms visible when they matter) | debuggability, informed users, graceful degradation | friction; screens that look like config panels |

**When Tesler wins (absorb aggressively).**

| Context | Reason |
|---|---|
| The absorbed choice has a safe default for nearly all users (timezones, encodings) | nobody wanted the decision anyway |
| The magic is verifiable by the user after the fact (auto-save, auto-format) | transparency can live in the result |
| Failure is recoverable and explained (retry, undo, clear error) | absorption without accountability is acceptable |
| The domain is boring to users and expert-friendly to encode (slug generation) | the trade is one-sided |

**When complexity must stay visible.**

| Context | Reason |
|---|---|
| The automatic behavior can be wrong in ways the user must catch (auto-categorization of expenses) | silent wrongness compounds |
| The mechanism encodes policy (tax handling, permissions inheritance) | policy needs an owner and an audit trail |
| Failures are expensive or cascade (auto-scaling costs, auto-renewals) | surprises equal money |
| Experts are a primary audience and need the mechanism as a control | hiding tools from tool users breaks the tool |

**Resolution patterns.**

### Pattern 1: Absorb the act, expose the record

The system may take the action automatically, but it must leave a visible, plain-language record of what it decided, when, and why - one click away, not a debug log. Automation without a ledger is hidden complexity; automation with a ledger is Tesler done right.

```jsx
// Good: automation with a visible decision record
<p>Categorized 47 transactions automatically.</p>
<details>
  <summary>What was automatic? 3 low-confidence picks</summary>
  <ul>{lowConfidence.map(t => <li key={t.id}>{t.desc} -> {t.category} [fix]</li>)}</ul>
</details>
```

### Pattern 2: Smart default with a shown alternative

Absorb the decision but print the assumption at the point of consequence ("Importing as CSV - actually Excel? change"), so the default path stays effortless while the mechanism's existence is common knowledge. The assumption line is one sentence; it is the cheapest complexity insurance available.

```jsx
<label>
  Delivery date
  <input type="date" value={autoDate} aria-describedby="date-hint" />
</label>
<p id="date-hint">We set this to 2 business days out - change it for a specific date.</p>
```

### Pattern 3: The blast-radius tier list for automation

Publish an automation policy like the friction tiers in C-03: Tier 1 (cosmetic, fully automatic), Tier 2 (affects user data, automatic + record + one-click override), Tier 3 (affects money/permissions/irreversible state, propose-then-confirm, never silent). New "smart" features inherit a tier at design time, which makes the Tesler trade a reviewable decision instead of an engineering mood.

**Verification.**

- Ledger coverage: every automatic behavior above Tier 1 has a user-visible record; grep the feature inventory for automation without a corresponding surface.
- Override drill: for each absorbed decision, a test user can identify what happened and override it within 60 seconds.
- Failure story: simulate the magic failing (bad input, service down); the user must be able to describe what went wrong without support.
- Support taxonomy: tickets of the form "it did something I didn't ask for" trend down after ledger surfaces ship.

**Escalation.** Ask the owner when automation encodes business policy (pricing rules, content moderation) or when Tier 3 automation is proposed for a competitive "one-click" story. Policy-laden automation needs a named owner and an audit trail; the speed story is theirs to sign for.

**Cross-references.** [ux-laws.md](ux-laws.md) Tesler's Law and Postel's Law; LAW-09 in [ux-laws-encyclopedia-part-02.md](ux-laws-encyclopedia-part-02.md); smart defaults in `collestro-design.md` section 5; C-05 in this file (the intake-side twin); STATE-15 Partial Success and STATE-19 Conflict for automation records.

---

## C-16. Pareto vs coverage

**The tension stated.** Pareto says the vital few carry the value: invest in the 20% of features, screens, and states that serve 80% of usage, and let the rest be merely functional. Coverage says interfaces are judged by their worst hours: the rare state, the long-tail locale, the 10,000th row, the screen reader path - the 80% that is "just edge cases" is where trust and accessibility are won or lost. The conflict is budget geography: spend the senior hours on the popular path and ship the tail on autopilot, or distribute quality evenly and make the popular path merely fine? Teams resolve this badly by accident - coverage loses by default because nobody schedules it.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Pareto (vital few) | impact per hour; the demo path gleams | the tail degrades into bugs, a11y gaps, trust leaks |
| Coverage (uniform floor) | reliability, inclusion, no humiliation paths | popular-path polish thins out |

**When Pareto wins.**

| Context | Reason |
|---|---|
| Early-stage products searching for fit | learning velocity outranks tail quality |
| The tail is genuinely low-stakes (empty states of vanity pages) | perfection there is invisible |
| Time-boxed deliverables with explicit scope cuts | an honest cut beats a dishonest sheen |
| Usage data shows a steep, stable head | the data licenses the bet |

**When Coverage wins.**

| Context | Reason |
|---|---|
| Accessibility and legal surfaces | the rare path is someone's *only* path |
| Error, recovery, and destructive flows | failures are where trust is decided |
| Regulated or auditable domains | coverage is the compliance surface |
| The tail is where experts and power users live | churn hides in the long tail |

**Resolution patterns.**

### Pattern 1: Sequence - a coverage floor, then Pareto on top

Define a floor every surface must meet (works at 320px and 400% zoom, keyboard-complete, contrast computed, all states present, honest copy), and reserve Pareto-style investment *above* the floor. The floor is cheap and schedulable; the polish is concentrated where data says it pays. This ordering dissolves most of the fight: the fight is really about whether a floor exists.

```text
Per-surface budget:

  Floor (non-negotiable, ~30% of budget)
    states, keyboard, contrast, responsive, copy, empty/error
  Vital-few investment (~50%)
    the 3 flows the data says are the product
  Tail (~20%)
    long-tail surfaces at floor quality, never below
```

### Pattern 2: Coverage by enumeration, Pareto by instrumentation

Make coverage a checklist artifact (every component's state list, every template's breakpoint list - see the state encyclopedia), and make Pareto a telemetry claim ("this flow carries 62% of sessions"). When both are explicit artifacts, they stop competing for the same vague budget and start composing: floors are engineered, bets are measured.

### Pattern 3: Tail triage with named costs

Where time forces real cuts, triage the tail into three named buckets: "floor-quality now", "deferred with a ticket and a date", "out of scope, stated in the spec". The anti-pattern is silent omission - the cut that nobody logged and nobody owns. Named costs keep Pareto honest about what it spent.

**Verification.**

- Floor audit: random-sample five tail surfaces per release against the floor checklist; passes trend up over releases.
- Telemetry check: the claimed vital few match real session share within ~10 points; stale bets are re-examined.
- Ticket hygiene: every deferred tail item has an owner and a date; "deferred" items without dates are re-classified as silent omissions.
- Failure-path review: the error and destructive flows of the *popular* path are never below floor - that combination is the worst risk Pareto produces.

**Escalation.** Ask the owner when the floor itself is at risk (deadline pressure proposes cutting keyboard support on a mid-frequency surface). Floors are commitments, not preferences; renegotiating them is an owner decision with the a11y and trust consequences stated in writing.

**Cross-references.** [ux-laws.md](ux-laws.md) Pareto Principle; LAW-14 in [ux-laws-encyclopedia-part-03.md](ux-laws-encyclopedia-part-03.md); state coverage rules in [../rules/design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) chapter 1; the audit checklist in `collestro-design.md` section 10; [accessibility.md](accessibility.md) testing method.

---

## C-17. Parkinson's Law vs deadlines

**The tension stated.** Parkinson's Law says work expands to fill the time available, so constraints - deadlines, budgets, space limits - are what force prioritization and completion. Deadlines-as-design-constraint says the same insight is usable *inside* the product: design sprints, time-boxed drafts, "you have 30 minutes to hold this reservation". The conflict: constraints genuinely produce focus, but artificial deadlines imposed on *users* are theater unless the deadline is real, and artificial deadlines imposed on *teams* (sprint theater, fake launch dates) produce corner-cutting that the interface then inherits as debt. The design question: which time pressure is honest, and what does a deadline buy versus burn?

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Parkinson (constraints drive completion) | focus, shipping, stopping rules | fake urgency; debt; burnout |
| Deadlines-as-honest-constraint | trust, prioritization with real stakes | slippage where no real clock exists |

**When constraints win.**

| Context | Reason |
|---|---|
| The deadline is real and external (legal filing, ticket sale, discount window) | the constraint is information, not pressure |
| The team sets its own stopping rules (a design freeze before a release) | self-imposed constraints shape scope honestly |
| The user *asks* for a container (a 25-minute focus timer, a booking hold) | the deadline is a feature they chose |
| Unbounded polish loops are observable (the button redesign enters week six) | the constraint is the cure |

**When constraints are theater.**

| Context | Reason |
|---|---|
| Countdown timers with no real consequence ("only 3 left!" at restock) | manufactured urgency is a dark pattern |
| The deadline exists to manipulate (cart timers that reset on refresh) | the interface is lying with a clock |
| Sprint pressure pushes unfixed known issues to ship | debt compounds into the tail surfaces (see C-16) |
| Users are stressed and the task has no clock in reality | invented time pressure is cruelty, not motivation |

**Resolution patterns.**

### Pattern 1: Bound the principle - every deadline names its real consequence

Any time-bound UI element must state what actually happens at zero: "your cart is held for 15 minutes - after that, items return to stock". If the consequence is real, show it; if no consequence can be named truthfully, remove the countdown. This single rule eliminates fake urgency mechanically.

```jsx
// Good: a real clock with a real consequence
<p aria-live="polite">Seats held for <Timer seconds={900} /> - after that they return to sale.</p>

// Bad: urgency with no referent
<p className="countdown">Hurry! 09:58</p>  // resets on refresh; nothing happens
```

### Pattern 2: Self-imposed team constraints made visible in the work

Use Parkinson's Law on the design process itself, transparently: a frozen scope per release, a polish budget per surface (see C-16's floor/investment split), and a "one accessory removed" rule before delivery. The deadline is honest because the team set it and can see its effect on scope - and scope cuts are named, not smuggled.

### Pattern 3: User-facing time containers that the user controls

Where time pressure helps users, let them set it: focus timers, "hold my place", draft expiry they configure. The deadline becomes a tool rather than an imposition, which converts the whole conflict into a feature category with clear consent.

**Verification.**

- Referent test: every countdown on the product names a consequence that actually occurs (trace the code path that executes at zero).
- Timer honesty: refresh or re-entry does not reset or extend the clock for manipulation; server time is the source.
- Debt ledger: releases that shipped "under deadline" list their known issues with dates; a release with unnamed shortcuts is flagged in review.
- Stress check: in usability sessions, time-bound elements should raise alertness, not visible anxiety; complaints of pressure are a signal to re-examine referents.

**Escalation.** Ask the owner whenever a countdown is commercially motivated (conversion timers, discount windows) or when a launch deadline would push known accessibility or state-coverage gaps to ship. Both are owner decisions; design supplies the referent rule and the debt ledger and refuses to manufacture urgency on its own initiative.

**Cross-references.** [ux-laws.md](ux-laws.md) Parkinson's Law; LAW-13 in [ux-laws-encyclopedia-part-03.md](ux-laws-encyclopedia-part-03.md); C-08 in this file (urgency versus honesty); C-16 (deadline pressure versus the coverage floor); STATE-30 Waiting in Queue and STATE-43 Idle Timeout Warning in the UI state encyclopedia.

---

## C-18. Mental Model vs system truth

**The tension stated.** The Mental Model principle says design should match the model users hold, because interfaces that speak the user's language are learned instantly and trusted. System truth says the underlying reality (eventual consistency, shared quotas, derived identifiers, async replication) is what it is, and a UI that *pretends* otherwise produces the exact moment of collapse where the model meets the truth - the "where did my edit go" support ticket. The conflict: the user's model is wrong in specific places (files as folders, a save button that means eventual save, one cart across devices), and every place the UI flatters the wrong model is a latent failure. Matching the model wholesale is a lie; exposing the truth wholesale is a sysadmin console.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Mental Model (speak user language) | instant comprehension, low training | model collapse at the mismatch points |
| System truth (show the real state) | correct expectations, debuggable trust | jargon, complexity walls, novice rejection |

**When the model should be honored.**

| Context | Reason |
|---|---|
| The mismatch is invisible in 95% of cases (folders over inodes) | the abstraction is sound and earns its keep |
| The model is *almost* right and the correction is cheap (auto-save with "saved 2 min ago") | modeling costs less than re-education |
| Users are novices or infrequent | their model is the only one they have |
| The vocabulary difference is pure jargon (user says "receipts", system says "ledger entries") | labels are free to follow the user |

**When system truth must surface.**

| Context | Reason |
|---|---|
| The model predicts guarantees the system does not make (offline edits, cross-device sync) | false certainty becomes data loss |
| The mismatch is temporal (eventual consistency, queued sends) | "why isn't it there yet" is a truth gap |
| The model implies exclusivity the system lacks (one editor at a time) | concurrent-edit surprises destroy trust |
| The abstraction breaks at scale (folders with 50,000 items) | the lie fails exactly when it matters |

**Resolution patterns.**

### Pattern 1: Honor the model, repair the seams

Adopt the user's model as the primary language, then repair its specific false promises with small, honest seams: "Saved to this device - syncing...", "2 other people are editing", "visible to everyone in the org". Each seam is one sentence at the exact point where the model would otherwise mislead. The seam list is derived by enumerating the model's false predictions.

```jsx
// Good: model language + named seam
<h2>Your documents</h2>
<p className="hint">Changes save automatically on this device and sync when online.</p>
{offline && <p role="status">Offline - edits are safe here, sync resumes on reconnect.</p>}

// Bad: the model without the seam (collapse guaranteed)
<h2>Your documents</h2>  // silently device-bound, no sync language anywhere
```

### Pattern 2: Teach the true model once, at the moment it pays

Where the truth is structurally different (version history, shared quotas), teach it with a moment-of-need explainer instead of a wall of documentation: the first time the user opens versions, a one-paragraph model card explains "every save keeps a version - nothing is lost by mistake". Teaching at need beats teaching upfront (C-20) and beats hiding the truth (the failure mode this conflict guards).

### Pattern 3: Model-shaped labels, truth-shaped states

Split the responsibility by layer: *labels and structure* follow the user's model (words, groupings, flows), while *state indicators* follow the system's truth (sync state, edit locks, quota meters, pending markers). Conflicts vanish when each layer stops doing the other's job - most model/truth bugs are a state indicator written in model language ("Saved" for an async write).

**Verification.**

- Seam audit: enumerate the user model's false predictions; each one has a visible seam element in the flow.
- Collapse drill: simulate the exact failure the model would misread (offline during edit, concurrent edit, quota full); the user's next action should be informed, not confused.
- Vocabulary test: users name things the way the UI does after first use (labels follow the model, so this passes by construction).
- Support taxonomy: tickets phrased as belief violations ("it said saved!") trend to zero after seams ship.

**Escalation.** Ask the owner when honoring the model requires hiding a structural constraint with product consequences (per-device data versus shared cloud, per-seat licensing versus one account). The abstraction choice is product strategy; design implements whichever abstraction is chosen - with seams, never without.

**Cross-references.** [ux-laws.md](ux-laws.md) Mental Model and Postel's Law; LAW-28 in [ux-laws-encyclopedia-part-05.md](ux-laws-encyclopedia-part-05.md) (past experience) and LAW-05 (Postel); naming guidance in [information-architecture.md](information-architecture.md) (labeling); STATE-11 Offline, STATE-13 Session Expired, STATE-19 Conflict in the UI state encyclopedia; C-20 in this file (the teaching-side twin).

---

## C-19. Jakob consistency vs context-specific innovation

**The tension stated.** Jakob's Law says conform to the patterns users bring with them; the craft layer says a product that is 100% conventional is a commodity, and distinctiveness must come from the subject's world - a tide-chart app should look like tide charts, not like the last SaaS template. The difference from C-01 (Jakob versus one Von Restorff island): C-19 is about *sustained* innovation across the product's own patterns - a novel navigation axis, an unusual reading model, a domain-native interaction that replaces a generic one. Conform too much and the product has no face; innovate too broadly and every screen charges a learning toll.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Jakob (consistency) | orientation, speed, transfer of skill | facelessness; interchangeable with any competitor |
| Context-specific innovation | domain fit, memorability, ownership of the pattern | learning tolls paid on every screen |

**When consistency wins.**

| Context | Reason |
|---|---|
| Structural layers: nav, forms, settings, tables | these are the transfer layer users rely on |
| The product is used alongside many others (part of a toolchain) | users context-switch constantly |
| Innovation candidates are unproven or decorative | novelty without payoff is pure cost |
| The team cannot support a novel pattern (docs, empty states, help) | unsupported innovation decays into confusion |

**When context-specific innovation wins.**

| Context | Reason |
|---|---|
| The generic pattern is actively wrong for the domain (chat bubbles for a legal timeline) | convention here misleads, not orients |
| The innovation is *domain-native* (musical notation in a DAW, a ledger grid in accounting) | users bring the model from the physical world |
| The product's identity depends on the surface (portfolio, editorial) | the work is the interface |
| The pattern reduces steps measurably (a domain-native control replaces three generic ones) | payoff exceeds toll |

**Resolution patterns.**

### Pattern 1: The 90/10 consistency budget

Innovate in one layer per product - interaction, visualization, or layout axis - and keep the other two fully conventional. A product can afford one taught pattern, not five. Choose the layer where the domain has the strongest physical referent, and let every other layer pay Jakob's debt in full.

```text
Score-sheet example (domain: orchestration tool):

  Conventional (90%): nav, settings, tables, forms, dialogs
  Innovative (10%):   the score-timeline itself - a notation-native
                      interaction model borrowed from printed scores
```

### Pattern 2: Innovation with a conventional twin

Every innovative pattern ships with a conventional path to the same outcome (a shortcut menu, a standard form view), so the toll is optional. Experts adopt the innovation; newcomers default to convention; nobody is stuck. This is "split the audience" applied at the pattern level, and it is the cheapest insurance an innovation can buy.

### Pattern 3: Teach the one pattern properly

The single innovated layer gets full support: an empty state that demonstrates it, contextual hints at first use, docs in the product's own vocabulary, and a fallback (Pattern 2). Innovation without a teaching story is not bold; it is unfinished. If the team cannot resource the teaching story, the innovation is not ready to ship.

**Verification.**

- Transfer test: users coming from a competitor complete a core task on first use for all conventional layers (Jakob holds) and discover the innovated layer within the first session (it is findable, not hidden).
- Toll accounting: count the taught patterns; more than one per product is a design smell - consolidate before adding.
- Domain-fit check: show the innovative pattern to domain practitioners; it should read as "of course" rather than "clever".
- Support load: questions about the innovative layer trend down after the teaching story ships; flat lines mean the story is not reaching users.

**Escalation.** Ask the owner when the innovation is the brand bet ("our product must not look like a tool") and the toll is measurable in task time. Brand-bet innovations are portfolio decisions; design supplies the 90/10 budget and the conventional twin, and lets the owner sign for the toll.

**Cross-references.** [ux-laws.md](ux-laws.md) Jakob's Law; LAW-01 and LAW-28 in the encyclopedia parts 1 and 5; C-01 in this file (the single-island twin); the signature-move and restraint rules in `collestro-design.md` section 14; [../workflows/design-intelligence-skills.md](../workflows/design-intelligence-skills.md) SK-17 Visual Direction.

---

Conflicts C-21 through C-30 extend the original twenty. They keep the same format, the same protocol (section 1), and the same overriding rules (section 2 applies without modification). Several new entries have twins among C-01..C-20; each states its difference from the twin explicitly instead of restating it. The closing decision table at the end of the file now summarizes all thirty.

## C-21. Social proof cues vs honesty

**The tension stated.** Social proof - people checking what others did before deciding - is the strongest conversion lever in the persuasion family, and the easiest to fake: counters, quotes, badges, and "trending" claims require no system truth to render. The honesty rule (section 2) forbids manufacturing belief the system knows to be false. The conflict is rarely a deliberate lie; it is drift - a hardcoded number outliving its metric definition, a quote chosen to hide the typical experience, an activity meter simulating what no telemetry measured. Social proof that cannot name its data source is decoration that lies; honesty that forbids all proof slows every decision. The design question: which cues carry verifiable evidence, and which are claims wearing a counter's clothes.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Social proof cues | reduced decision effort, borrowed trust, faster choice | manufactured belief; regulatory exposure; trust collapse on discovery |
| Honesty | evidence that survives audit and scrutiny | slower decisions; fewer persuasion tools; short-term conversion loss |

**When social proof cues win.**

| Context | Reason |
|---|---|
| The number is a live query result (orders, downloads, seats filled) | the cue is evidence, not decoration |
| Reviews are tied to verified purchases with dates | the proof is checkable by the reader |
| The proof matches the viewer's segment ("swimmers like you chose X") | relevance is what makes proof load-bearing |
| The distribution is shown, not just the verdict | aggregate honesty outranks curated anecdote |

**When honesty wins.**

| Context | Reason |
|---|---|
| The count is extrapolated, frozen, or hand-set | a number that cannot name its query is a claim |
| The quote curation hides the typical experience | selection is a quiet form of lying |
| Activity is simulated (fake "12 people are viewing") | the pattern manufactures belief wholesale |
| The proof exposes real users' data without their consent | one user's proof must not cost another's privacy |

**Resolution patterns.**

### Pattern 1: The traceability rule - every number names its query

A social-proof element ships only if a metric definition can be written under it: source system, window, filter. "128 of these sold in the last 30 days" passes; "Popular!" with no referent is either removed or rewritten as ordinary marketing copy and routed through claims review, where exaggeration rules already live. The rule is mechanical, so it survives deadline pressure: no query, no counter.

```text
Good:   "4.2 from 1,930 verified purchases - 61% five stars"
        (query: ratings, window: all time, filter: verified only)

Bad:    "#1 best-seller!"           (no category, no window, no source)
        "People are viewing this"   (simulated activity, no telemetry)
```

### Pattern 2: Distribution over verdict, segment over average

Where the proof would be cherry-picked, pay the honesty debt by widening it: show the rating distribution and the segment match rather than a single verdict, and label curated quotes as curated ("selected by the maker"). Curation survives only when labeled - the reader can then discount it correctly, which is what honesty actually requires: not the absence of persuasion, but discountable persuasion.

### Pattern 3: Consent-bounded proof

Proof drawn from identifiable people (names, photos, workplaces, "your neighbor also bought") requires each disclosed person's consent; otherwise proof is aggregate only. This bounds social proof to what its subjects agreed to, exactly as section 2 bounds progress cues to real state. Aggregate proof is usually stronger anyway - an average from many beats a quote from one.

**Verification.**

- Traceability audit: every numeric social-proof element maps to a written metric definition; elements without one are reclassified as claims or removed.
- Plausibility sampling: counters are reconciled against actual data monthly; a counter that drifted from its query is a defect, not a rounding difference.
- Regulatory check: review and endorsement displays pass the applicable disclosure rules (material connection, incentivized reviews labeled).
- Decay check: stale proof ages out (dated quotes, rolling windows) rather than freezing in place; frozen proof becomes a lie by expiration.

**Escalation.** Ask the owner when marketing wants numbers the data cannot support, or when a conversion-critical surface would lose its strongest cue under the traceability rule. Design supplies the rule and the aggregate alternatives; the decision to run a weaker-but-honest page is an owner decision with the trust cost stated in writing.

**Cross-references.** [ux-laws.md](ux-laws.md) Mental Model and Goal-Gradient Effect (proof as borrowed experience); the honesty rule in section 2 of this file; C-08 (the progress-cue twin) and C-24 (the urgency twin); [../references/anti-default.md](../references/anti-default.md) for the counter-case where proof is a default fingerprint.

---

## C-22. Personalization vs privacy

**The tension stated.** Personalization applies the Mental Model principle to the individual: the interface speaks to what this user saved, did, and prefers, cutting cognitive load and steps. Privacy - data minimization, purpose limitation, consent - caps what the system may know and use. The conflict is not "personalize or do not": it is that every personalization feature is a data-flow decision wearing an interface costume. A UI that knows too much shows it ("we noticed you visited the oncology page"), and a UI that uses data silently shows nothing and becomes surveillance with good typography. The design question: which personalizations earn their data, with what consent, and with what visible seam.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Personalization | relevance, fewer steps, load relief, retention | creepiness; over-collection; fragile trust |
| Privacy | minimization, consent integrity, blast-radius control | generic experiences; extra steps; lost relevance |

**When personalization wins.**

| Context | Reason |
|---|---|
| The data was volunteered for exactly this use (saved items, stated preferences) | purpose is aligned and consent is real |
| The inference is low-sensitivity and user-visible ("recently viewed") | the user can predict the behavior from their own actions |
| The benefit is structural (shorter paths, fewer repeated entries) | the payoff is measurable, not decorative |
| The user can inspect and correct the profile driving it | reversibility converts inference into a setting |

**When privacy wins.**

| Context | Reason |
|---|---|
| The data is sensitive (health, finance, location history) or inferred beyond what was given | the blast radius of exposure outgrows the convenience |
| The use exceeds the purpose the user consented to | purpose creep is the definition of a privacy violation |
| The user cannot see what drove the personalization | unexplainable inference reads as surveillance |
| The profile follows the user across contexts they treat as separate | context collapse is the classic creepy outcome |

**Resolution patterns.**

### Pattern 1: Consent-bounded personalization with a visible seam

Every personalized element carries a one-line seam naming what drove it and offering the exit: "Based on the sizes you saved - edit or turn off". The seam does double duty: it makes the inference inspectable (disarming creepiness) and it is the consent boundary made visible. A personalization that cannot survive a one-line honest explanation is not ready to ship.

```text
Good:   "Because you saved two Tokyo trips - show fares from Tokyo?
         [Yes] [No, use my location]"     <- inference named, exit offered

Bad:    prices silently localized by an inferred address
        the user never entered and cannot find or clear
```

### Pattern 2: Local-first where the inference allows it

When the personalization can run on-device (recent-items lists, on-device suggestions, cached preferences), run it there and say so. The debt privacy charges is the knowledge itself; local processing pays it while keeping the full UX benefit. This also survives offline (STATE-11) - a second, independent reason the pattern earns its complexity budget.

### Pattern 3: The off-switch must return a usable product

Disabling personalization is not a punishment: the generic product behind the switch must be complete (default sort, sensible defaults, working search). Test the switch the way you test the feature. An off-switch that degrades the product into brokenness is a consent form nobody can honestly sign.

**Verification.**

- Data inventory audit: every personalization input maps to a consent record and a stated purpose; uses beyond purpose are defects, not optimizations.
- Seam audit: every personalized element passes the one-line-explanation test; elements that cannot explain themselves are removed.
- Surprise test: in usability sessions, users can predict why the UI knows each thing it knows; unpredictable knowledge is a creepiness defect even when consented.
- Off-switch walkthrough: the generic product is completed task-first; disabling personalization never breaks a core flow.

**Escalation.** Ask the owner for any personalization that would use data beyond the stated purpose, feed on cross-context tracking, or touch regulated categories (health, minors, financial). Those are product and legal decisions; design supplies the seam rule, the inventory audit, and the local-first alternative, and declines to implement silent inference on its own initiative.

**Cross-references.** [ux-laws.md](ux-laws.md) Mental Model and Cognitive Load; STATE-06 Permission Denied and STATE-37 OS Permission Primer in the UI state encyclopedia (the consent surface); C-04 (disclosure of choices) and C-26 (disclosure of mechanism) in this file; [../rules/design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) for the governance rules layer.

---

## C-23. Automation convenience vs skill retention

**The tension stated.** Tesler's Law says the machine should absorb the complexity the user does not need; the deskilling finding says judgment that is never exercised atrophies - automation bias trains people to accept, not to check, and the day the automation fails, the human who has only ever watched is not a fallback, they are a passenger. The difference from C-15 (Tesler vs hidden complexity): C-15 asks where complexity *goes*; C-23 asks what the user can still *do* after months of automation. The conflict is real wherever the user's capability is load-bearing: professional tools, safety-adjacent settings, education products, and any domain where the automation is right 99% of the time and catastrophic the rest.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Automation convenience | speed, consistency, freedom from routine errors | deskilled users; automation bias; no manual fallback |
| Skill retention | capable users who can audit, override, and operate manually | slower routine work; friction; training cost |

**When automation wins.**

| Context | Reason |
|---|---|
| The task is routine, high-volume, and low-stakes (inbox filing, photo stacking) | automation outperforms humans on tedium by definition |
| Correctability is cheap and always available (undo, easy revert) | a wrong automation costs one interaction |
| The task is not the point (the goal is the photo, not file management) | skill in the task has no value to the user |
| The user is casual and will never operate manually anyway | preserving skill nobody will hold is waste |

**When skill retention wins.**

| Context | Reason |
|---|---|
| The skill is the product (learning, fitness, music tools) | automating the practice destroys the value |
| Automation failure is rare but catastrophic, and the human is the fallback | override must stay practiced to exist when needed |
| Regulation or certification requires demonstrated human capability | the manual path is the compliance surface |
| Experts report complacency (alerts accepted unread) | automation bias is measurable and dangerous |

**Resolution patterns.**

### Pattern 1: Automation with scheduled rehearsal

Keep the manual path first-class and schedule its use deliberately: a periodic drill ("this week, set the schedule by hand"), an optional manual mode kept at parity, or a rotation where one operation per session stays human. The rehearsal converts skill retention from a hope into a maintenance program - the same logic that keeps pilots practicing manual approaches despite flawless autopilots.

```text
Drill prompt, scheduling tool:

  Your shifts have auto-scheduled for 6 weeks.
  Keep the autopilot, or hand-drive this week's roster?
  [Hand-drive (recommended every ~8 weeks)]  [Keep autopilot]
```

### Pattern 2: Explain-the-machine, so the user audits instead of obeys

Where full manual operation is impractical, keep judgment alive by making the automation show its reasoning: "moved to Finance because the sender is in your Finance rule - undo or edit the rule". The user who audits decisions weekly retains the model that lets them catch wrong ones; the user who sees only outcomes does not. Explanation is the cheap cousin of manual practice, and it compounds with Pattern 1.

### Pattern 3: Layered control, both paths first-class

Split by layer rather than choosing: defaults automated (the 99%), the manual path documented and reachable in one interaction (the fallback), and the automation's own controls visible (a dashboard of what it did recently, each item reversible). The anti-pattern is the automation that hides its own controls - a system you cannot inspect is a system you cannot supervise.

**Verification.**

- Override drill: a user who has run on automation for weeks completes the manual path within a stated time budget; misses mean the fallback is fiction.
- Automation-bias probe: seeded errors in the automation's output are caught at a measurable rate; near-zero catch rates mean the audit surface (Pattern 2) is failing.
- Onboarding integrity: new users still acquire the domain model while automated (they can explain what the automation does and why); hollow onboarding is the deskilling defect in miniature.
- Control audit: every automated behavior has visible controls and a recent-activity log; unverifiable automation is escalated regardless of performance.

**Escalation.** Ask the owner whenever the automation's failure mode is dangerous or regulatory (safety settings, medical or financial tooling, anything with a mandated human check). The rehearsal cadence and the audit surface are owner decisions with the risk stated in writing; design supplies the layered-control pattern and refuses to hide automation controls even under shipping pressure.

**Cross-references.** [ux-laws.md](ux-laws.md) Tesler's Law and Mental Model; LAW-29 and related entries in the encyclopedia parts (automation and skill); C-15 in this file (where complexity goes) and C-19 (the teaching-story rule for novel patterns); STATE-24 First-Time User in the UI state encyclopedia.

---

## C-24. Urgency patterns vs trust

**The tension stated.** Urgency converts: scarcity, countdowns, expiring holds, and "act now" framing all shorten decision latency by borrowing the physiology of a real deadline. Trust compounds: every manufactured-urgency episode spends the account that makes later, honest claims believable. The difference from the twins: C-08 governs progress cues (whose goal, whose data), C-17 governs deadlines (is the clock real), and C-21 governs proof numbers. C-24 is the whole pattern family - countdown timers, low-stock badges, "X people are viewing", expiring carts - weighed against the long-term trust balance of a product the user must decide to keep returning to. A one-shot landing page can spend trust like disposable income; a subscription product cannot.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Urgency patterns | conversion latency, decision closure, session value | trust bleed; banner blindness; churn on discovery |
| Trust | retention, word of mouth, believability of later claims | slower short-term conversion; calmer metrics |

**When urgency patterns win.**

| Context | Reason |
|---|---|
| The constraint is real and checkable (actual stock, actual window) | the urgency is information, and information converts honestly |
| The user chose the time pressure (auction, booking hold, flash sale they opted into) | consented urgency is a feature |
| The product is single-use or event-shaped (one checkout, one campaign) | the trust account is not the asset being spent |
| The pattern survives the referent test (a real consequence exists at zero) | see C-17 Pattern 1; honesty is what separates urgency from theater |

**When trust wins.**

| Context | Reason |
|---|---|
| The product is used repeatedly (subscription, marketplace, ops tool) | trust is the compounding asset; urgency is a one-time withdraw |
| The mechanism must stay hidden to work (timers that reset, stock that refills) | a pattern that requires hiding is a pattern to drop |
| Urgency is ambient (every screen, every session) | constant urgency resets the baseline to noise |
| The audience is stressed, vulnerable, or decision-fatigued | manufactured pressure on a strained user is a dark pattern |

**Resolution patterns.**

### Pattern 1: The urgency budget

Cap urgency cues by surface and session: one urgency element per flow, drawn from a documented vocabulary (countdown with referent, real stock, real window), never stacked. The budget converts urgency from an arms race into a budgeted channel - and makes the violation visible in review ("this flow has three"). Stacking is not just noisy; it is how "always urgent" becomes "never urgent".

```text
Budget per flow: exactly one urgency element.

Good:   checkout shows "Cart held 09:52 - items return to stock
        after that" (one element, real referent)

Bad:    countdown + low-stock badge + "23 people viewing"
        (three elements; two manufactured; the stack is the tell)
```

### Pattern 2: Post-hoc honesty - the pattern must survive its own expiry

When the clock hits zero and nothing happens, the UI says so: "The hold expired - items returned to stock, nothing was lost." A pattern that ends in a silent nothing was manufactured; a pattern that ends in a stated, real consequence was information. This is C-17's referent rule continued past the deadline, and it is the cheapest trust-repair mechanism available: the expiry moment is where manufactured urgency is caught in public.

### Pattern 3: Offer the calm alternative on every urgency surface

Every urgency element ships with a non-urgency path to the same outcome: "Save it for later" next to the countdown, price-watch instead of flash-sale pressure, the option to buy without the hold. The calm path costs a little conversion and buys a durable fact: the user can always proceed slowly. Products where the calm path works are products whose urgency is believed.

**Verification.**

- Referent audit: every countdown, stock badge, and viewer count names an executable consequence; untraceable cues are removed (same rule as C-21's counters).
- Reset test: refresh, re-entry, and back-navigation never extend or reset a deadline in the user's favor of urgency; server time is the source.
- Stack count: no flow exceeds the urgency budget of one; review flags stacked cues before shipping.
- Trust panel: periodic user interviews ask how the product sells; "pushy", "alarmist", and "they always say that" are trust-defect reports with the same severity as broken flows.

**Escalation.** Ask the owner for every commercially motivated urgency element (conversion timers, scarcity framing). Design's fixed position: the referent rule, the budget, and the calm path are non-negotiable because they implement section 2's honesty rule; the owner decides *whether* to run honest urgency at all, not whether to run manufactured urgency quietly.

**Cross-references.** [ux-laws.md](ux-laws.md) Parkinson's Law and Goal-Gradient Effect; C-08, C-17, and C-21 in this file (the progress, deadline, and proof twins); STATE-30 Waiting in Queue and STATE-43 Idle Timeout Warning in the UI state encyclopedia (the two places time pressure is legitimately structural); the security-gate rule in section 2.

---

## C-25. Density for experts vs simplicity for novices

**The tension stated.** Experts ask a screen to carry more: more columns, more keyboard paths, fewer trips. Novices need the same screen to carry less: one question, one path, generous spacing. The difference from C-10 (Cognitive Load vs completeness, which decides what exists at all) and C-04 (Miller vs progressive disclosure, which decides when detail opens): C-25 is the same screen serving two populations at two skill levels - the split-audience move generalized into a daily-operations problem. Teams fail it two ways: by building two divergent UIs whose concepts drift apart, or by shipping "expert mode" as a dumping ground for everything the simple view refused.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Expert density | trips per task, screen real estate, skimming speed | novice drowning; support load; error rate on first runs |
| Novice simplicity | orientation, one-question screens, guided paths | expert friction; repeated navigation; workarounds everywhere |

**When density wins.**

| Context | Reason |
|---|---|
| The surface is a daily workstation (ops tables, monitoring, trading) | the density pays rent every day, for hours |
| Task time measurably drops with density (data proves it) | the bet is instrumented, not aesthetic |
| The audience is trained and stable (payroll admins, radiologists) | training amortizes the density cost |
| Errors are cheap to catch and fix (validation below the surface) | density without error cost is affordable |

**When simplicity wins.**

| Context | Reason |
|---|---|
| The surface is first-run or infrequent (onboarding, settings, tax filing) | the audience is permanently novice-shaped |
| Errors are expensive or irreversible | simplicity is a safety feature, not a style |
| Support cannot carry two UIs (docs, help, QA budget) | an unsupported mode decays (C-19's teaching rule) |
| The task is emotional or high-stakes for the user | a calm screen is part of the service |

**Resolution patterns.**

### Pattern 1: One structure, two calibers

Keep the information architecture, vocabulary, and layout identical across densities; vary only how much detail the same structure reveals. A table's dense view shows the same rows plus four more columns and inline edits - never a different organization. Divergent structures mean the user pays a learning toll exactly when they upgrade their skill, which is the worst possible timing.

```text
Same screen, two calibers:

  Simple:  Order  #2041   Shipped    [details]
  Dense:   Order  #2041   Shipped    ETA Thu - carrier 4411
           buyer: K. Osei | items: 3 | flag: none
                        (same row object, more columns, same sort)
```

### Pattern 2: Density as a graduated state, not a toggle war

Default simple; let density grow with demonstrated fluency - automatically after N successful tasks, or by an explicit "show more" that is reversible in one interaction. The sequence avoids the two classic failures: the mode nobody finds, and the mode everyone is trapped in. Graduation also gives telemetry: adoption of density is evidence the simple default undershot.

### Pattern 3: The dense view keeps a map back

Every element that exists only in the dense view can name its simple-view counterpart (a tooltip, a consistent id, a link that opens the simple detail). The map keeps experts and novices able to talk to each other - which is what actually keeps one product coherent - and it keeps the two calibers from drifting, because drift breaks the map first.

**Verification.**

- Two-population timing: task time for trained users drops or holds on the dense caliber, and first-session success on the simple default does not fall; both lines must hold.
- Drift audit: the two calibers share vocabulary, sort, and row semantics; any concept that exists in one and not the other is escalated, not silently accepted.
- Graduation telemetry: density adoption is measured; near-zero adoption means the default was right, runaway adoption means the default was wrong - both are findings.
- Mode-flip test: users can switch calibers and complete the task without re-orienting; confusion on flip is a structure failure, not a user failure.

**Escalation.** Ask the owner when the expert caliber doubles QA and maintenance surface (it usually does - two calibers of one screen are two screens to test), or when "expert mode" is proposed as the dumping ground for scope the simple view cut. The cost of two calibers is a roadmap decision; design owns the one-structure rule and the graduation mechanism.

**Cross-references.** [ux-laws.md](ux-laws.md) Miller's Law, Cognitive Load, and Pareto Principle; C-04, C-10, and C-19 in this file (the disclosure, load, and teaching twins); the split-the-audience move in section 1; [../templates/screen-specification-library.md](../templates/screen-specification-library.md) for the domain baselines that pre-decide density per surface.

---

## C-26. Progressive disclosure vs transparency

**The tension stated.** Progressive disclosure says: show what the task needs now, hide the rest until asked. Transparency says: the mechanism behind a consequential output - why this price, why this recommendation, what data fed this ranking - must be inspectable, because the user may need to disagree with it, appeal it, or simply understand it to trust it. The difference from C-04 (Miller vs progressive disclosure, which is about *choices and fields* under a capacity limit): C-26 is about *mechanism*. Hiding options reduces load; hiding mechanism reduces accountability. The conflict is that both are done with the same tool - "more" links and collapsed sections - and teams hide the second while intending the first.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Progressive disclosure | load control, task focus, calm surfaces | opacity of consequential systems; lost trust |
| Transparency | inspectability, contestability, informed consent | jargon walls; load on users who did not ask |

**When progressive disclosure wins.**

| Context | Reason |
|---|---|
| The detail is irrelevant to the current decision (cache internals, queue IDs) | hiding is load control, not concealment |
| The surface is task-focused and repeated (the daily flow) | disclosure tax would be paid on every run |
| The mechanism is one click away and labeled ("Why this?") | disclosure exists, it is just not ambient |
| The user population is broad and mostly does not want the detail | the median user defines the default |

**When transparency wins.**

| Context | Reason |
|---|---|
| The output affects money, health, safety, or rights (pricing, moderation, eligibility) | consequential outputs carry a duty of explanation |
| The user could reasonably disagree and act (recommendations, ranking, fee rules) | contestability is the user's side of the mechanism |
| Regulation or policy requires disclosure (fees, data use, automated decisions) | the floor is legal, not stylistic |
| The moment is a trust hinge (first use of a sensitive feature, an error review) | opaque systems fail the hinge exactly when it matters |

**Resolution patterns.**

### Pattern 1: Hidden until owned - a permanent, standard entry point

Mechanism hides behind a *persistent, conventional affordance* ("Why this?", "How this was calculated"), never behind something the user must discover by accident. The disclosure is progressive; the *entry point* is always visible. The anti-pattern is the explanation that exists in documentation only - if the user cannot reach the reason in one interaction from the output, the transparency debt is unpaid.

```text
Good:   "Recommended: 4.6 match"  [Why this?]
         -> opens: "Matches because you teach grade 9 science
            and it covers the new curriculum; weightings: ..."

Bad:    "Recommended: 4.6 match"   (no affordance anywhere;
         the model is a black box with a score)
```

### Pattern 2: Summary-first, ledger-deep

The surface carries a one-sentence reason in plain language; one interaction deeper carries the full ledger - inputs, weights, dates, sources, appeal path. The two layers are the same explanation at two calibers (C-25's one-structure rule applied to mechanism), so the summary never contradicts the ledger. The ledger is where contestability lives: an appeal or correction link belongs there.

### Pattern 3: Disclose at the hinge, not everywhere

Concentrate transparency where the mechanism's output changes the user's choice: before accepting a price, before relying on a match, after a moderation action. Outside the hinges, disclosure stays behind Pattern 1's entry point. This bounds the load cost to the moments that earn it, which is what makes the transparency program affordable in a task-focused product.

**Verification.**

- One-interaction test: from any consequential output, the reason is reachable in one interaction; outputs that fail the test are transparency defects regardless of documentation.
- Hinge audit: every money-, rights-, or safety-affecting output has a visible explanation path and, where disagreement is possible, an appeal or correction route.
- Load regression: adding the disclosure layer did not raise first-use task failure; if it did, the layer is misplace (ambient instead of hinged), not wrong.
- Ledger truth: the plain-language summary and the technical ledger never contradict (spot-checked per release); a summary that oversells the ledger is a lie with good manners.

**Escalation.** Ask legal or compliance whenever disclosure is regulatory (automated-decision rules, fee disclosure, data use); ask the owner when exposing pricing or ranking logic has competitive consequences. Design's fixed position: the entry-point rule and the hinge audit stand regardless of the exposure decision - what is disclosed can be decided; whether the affordance exists cannot.

**Cross-references.** [ux-laws.md](ux-laws.md) Miller's Law and Cognitive Load; C-04 and C-25 in this file (the choices twin and the two-calibers rule); C-18 (model-shaped labels, truth-shaped states - the vocabulary side of explanations); the accessibility floor in section 2 (explanations must be reachable by keyboard and screen reader, not hover-only).

---

## C-27. Stickiness mechanics vs user autonomy

**The tension stated.** Stickiness mechanics - streaks, infinite scroll, autoplay, badges, re-engagement notifications, variable rewards - are engineered on the habit loop and they work: they raise return frequency and session length. Autonomy says the user owns the decisions to start, continue, stop, and leave, and that an interface rigged to erode those decisions is a dark-pattern product even when each individual mechanic ships with good intentions. The difference from the twins: C-08 governs whether progress claims are true, C-24 governs urgency, C-21 governs proof. C-27 is the habit-loop family itself, judged by one question: does the mechanic serve a goal the user chose, or does it manufacture the goal?

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Stickiness mechanics | retention, frequency, session length | manufactured need; dark-pattern exposure; regret-driven churn |
| User autonomy | consent-shaped engagement, clean stopping points, easy exits | lower raw metrics; shorter sessions; slower growth |

**When stickiness mechanics win.**

| Context | Reason |
|---|---|
| The mechanic encodes a user-set goal (their streak, their reminder schedule) | the loop serves a chosen commitment, not an invented one |
| Recall is genuinely useful (a notification about the thing they asked to track) | the interruption carries information the user wants |
| The mechanic is symmetric (pausing, leaving, and muting are one interaction away) | engagement with an open exit is consent |
| The stopping point is real (end of episode, end of chapter) | natural endpoints respect the user's time budget |

**When autonomy wins.**

| Context | Reason |
|---|---|
| The mechanic cancels natural stopping points (autoplay by default, next-content loading) | removing the exit point is the definition of the problem |
| The exit is harder than the entry (cancel buried, unsubscribe gated) | asymmetry is the dark-pattern signature |
| Notifications invent reasons ("we miss you", streak-rescue guilt) | re-engagement that manufactures the reason is spam with a brand |
| Mechanics target vulnerable states (late-night nudges, loss-framed streak threats) | exploiting a state the user cannot defend is exploitation |

**Resolution patterns.**

### Pattern 1: User-owned goals, configurable and pausable

Every streak, reminder, and challenge is created, configured, and paused by the user: vacation mode that freezes a streak without punishment, per-feature notification schedules, badge criteria the user can read before opting in. The test is simple - if the user cannot turn it off without cost, it is not their goal, it is yours. Mechanics that pass this test are sticky for the right reason.

```text
Good:   streak = 47   [pause]  [edit reminders]  [what counts?]
        vacation mode: pauses streak, no guilt copy, one tap

Bad:    "Don't lose your 47-day streak! Practice NOW"
        (no pause, loss framing, guilt as the mechanism)
```

### Pattern 2: Respect the stopping point

Keep natural endpoints intact: end-of-episode previews that require an opt-in click rather than autoplay, "session summary" closes at the end of a set, infinite feeds offer a real ending where one exists (STATE-42's Infinite Scroll End). Autoplay and infinite scroll are allowed, but as opt-in-per-session choices, not defaults the user must defeat.

### Pattern 3: Exit symmetry

The cost to stop, unsubscribe, cancel, or mute must be at most the cost to start: same number of steps, same prominence, no retention interrogations ("are you sure? really sure?") beyond one honest confirm. Exit symmetry is the single most auditable autonomy rule - it is measurable in clicks, which is why reviewers should measure it rather than debate it.

**Verification.**

- Pause test: every mechanic can be paused and resumed without penalty and without dark-pattern copy; failure is a defect, not a conversion trade-off.
- Exit-flow timing: cancel and unsubscribe paths take no more steps than signup; measured per release, not per argument.
- Stopping-point telemetry: sessions end disproportionately at natural boundaries; sessions that never end cleanly flag the surfaces that trap them.
- Notification audit: every notification type maps to a user-configured intent and has a working mute; notification types without an intent are removed.

**Escalation.** Ask the owner whenever a revenue model depends on a mechanic that fails the pause test or the exit-symmetry rule - the business model question is theirs, and design's answer stays the same regardless: section 2's honesty rule and the autonomy floor above are not tradable. Escalation may change what is measured; it cannot change the exit-symmetry rule.

**Cross-references.** [ux-laws.md](ux-laws.md) Goal-Gradient Effect and Zeigarnik Effect (the two engines of the habit loop); C-08 and C-24 in this file; STATE-42 Infinite Scroll End in the UI state encyclopedia; [../references/anti-default.md](../references/anti-default.md) for where engagement defaults are argued the other way, and why the exit-symmetry rule still holds.

---

## C-28. Error prevention vs speed

**The tension stated.** Prevention - constraints, inline validation, confirmations, staging - stops errors before they cost anything. Speed says every guard is a toll paid by everyone, every time, to save the few from the rare error: the expert pays the confirmation dialog on all 5,000 correct runs to catch the 1 bad one. The difference from C-03 (Fitts vs security warnings, which is about *security* prompts under stress): C-28 is the general case - destructive-action confirmations, submit-time validation walls, step-gating - weighed against throughput and flow. The resolution is calibration: guard cost should scale with blast radius and reversibility, not with the designer's anxiety.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Error prevention | blocked mistakes, protected data, guided recovery | expert friction; flow interruption; confirm-blindness |
| Speed | throughput, flow, expert efficiency | expensive errors; irreversible losses; support load |

**When prevention wins.**

| Context | Reason |
|---|---|
| The action is irreversible or expensive to reverse (delete org, publish, pay) | the guard is priced against the loss, not the frequency |
| The blast radius is large (bulk operations, sends to thousands) | one error becomes thousands |
| The error is silent (a wrong setting that just quietly misbehaves) | undetected errors cost more than any guard |
| The audience is mixed or novice on this surface | the guard teaches while it protects |

**When speed wins.**

| Context | Reason |
|---|---|
| The action is reversible with undo (STATE-27/STATE-28) | reversibility replaces the modal outright |
| The path is a high-frequency expert route (daily ops, power editing) | the guard's cost compounds on every run |
| Validation can happen post-hoc (draft, stage, review later) | block-now-validate-later beats validate-never |
| Interruption breaks flow that is itself the product (composition, coding, creative tools) | the toll is paid in kind - broken work |

**Resolution patterns.**

### Pattern 1: Undo beats confirmation

Wherever reversibility is achievable, build the undo and drop the confirm: a move with real undo needs no dialog, because the error is corrected, not prevented. Reserve confirmation for the genuinely irreversible, where no undo can exist. This single rule removes most confirmations from most products - and each removal is a speed win that costs nothing in safety.

```text
Reversible:  archive, rename, move, delete-own-draft
             -> instant action + "Archived - Undo" (STATE-28)

Irreversible: delete workspace with 40 members, final publish,
             payment -> scoped confirm, naming the consequence
```

### Pattern 2: The calibration ladder

Match guard cost to blast radius, ascending: inline validation (zero interruption) < reversible action with undo < scoped confirmation on the destructive path only < type-to-confirm for the rare catastrophic. The ladder keeps guards honest: a type-to-confirm on a routine rename is a defect, and so is a bare button on the delete-org path. Reviewers audit the ladder, not the dialogs one by one.

### Pattern 3: Validate early, inline, and never at the exit

Push validation to the earliest point it is meaningful - per field as the value is entered, per row as it is staged - so the submit moment carries no surprise wall of errors. Exit-time validation walls are the worst of both sides: they add prevention cost to *every* run *and* catch the error at the most expensive moment. Early validation is the rare pattern that pays speed and prevention at once.

**Verification.**

- Guard-cost audit: for each guard, added time per 100 runs is measured against errors prevented; guards whose prevented-error count is near zero move down the ladder.
- Bypass check: confirm-latency telemetry shows whether users read the dialog; click-through in under a second means the guard has become a toll - recalibrate or make it reversible.
- Undo completeness: every unguarded action of consequence has a working undo or an explicit, accepted statement of irreversibility in the spec; the unguarded-and-unundoable combination is a defect.
- Error-cost ledger: support tickets and incident records name which guard was missing or which toll was wasted; the ledger feeds the ladder's calibration.

**Escalation.** Ask the owner when the guard sits on a revenue path (checkout friction is a business decision with real numbers) or when an irreversible bulk operation is proposed without undo infrastructure. Design owns the ladder and the undo-first rule; the owner decides where on the ladder a revenue path may sit, with the error cost stated in writing.

**Cross-references.** [ux-laws.md](ux-laws.md) Fitts's Law (guard placement) and Peak-End Rule (how the error moment is remembered); C-03 in this file (the security-specific twin); STATE-09 Validation, STATE-17 Confirmation, STATE-27 Instant Update & Undo, and STATE-28 Undo in the UI state encyclopedia; [accessibility.md](accessibility.md) for the rule that undo and guards must be equally reachable by keyboard and assistive tech.

---

## C-29. Consistency across platforms vs platform conventions

**The tension stated.** Cross-platform consistency says the product is one product: same flows, same vocabulary, same look everywhere - which builds a single learnable brand and keeps teams sane. Platform conventions (HIG on Apple platforms, Material on Android, web idioms on the browser) say each platform's natives are what its users bring with them - back gestures, share sheets, pickers, menus. The difference from C-01 and C-19: those govern where a product breaks convention *within* one surface; C-29 governs the *portable* consistency claim. The conflict sharpens on controls the OS owns: a re-implemented picker breaks platform training and, worse, platform accessibility for free.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Cross-platform consistency | one brand, one mental model, one QA story | fighting OS muscle memory; rebuilding native a11y badly |
| Platform conventions | zero-cost orientation per platform, free system behavior | divergent products; doubled specs; brand dilution |

**When cross-platform consistency wins.**

| Context | Reason |
|---|---|
| The domain model is the product (same ledger, same timeline, same scores) | concept consistency is the learning transfer users need |
| Users work across platforms daily (sync-driven, multi-device teams) | the switching cost is paid constantly; consistency repays it |
| The brand's identity is content-shaped (editorial, visualization voice) | identity lives in content presentation, not in control chrome |
| The flows are novel for every platform anyway (no convention exists) | there is no native pattern to contradict |

**When platform conventions win.**

| Context | Reason |
|---|---|
| The OS owns the control (pickers, share sheets, text selection, permissions) | re-implementing breaks training and rebuilds accessibility worse |
| Navigation semantics are platform-shaped (back behavior, menus, app switches) | a non-native back story is the most disorienting defect there is |
| The surface integrates with OS features (widgets, notifications, shortcuts) | system integration is where convention is the contract |
| Platform-native a11y behavior is expected (dynamic type, focus order) | the accessibility floor in section 2 includes per-platform behavior |

**Resolution patterns.**

### Pattern 1: Consistent model, native skin

Fix the consistency claim at the model layer: information architecture, terminology, flows, and data are identical across platforms; controls, navigation, and gestures follow the platform. Users switching devices re-learn the chrome (cheap, because the OS trained them) and carry over the model (expensive, because nobody else can teach it). The pattern also settles team arguments: "consistent" means the vocabulary matches, not the pixels.

```text
Consistent (model):   terms, entities, IA, flow order,
                      color tokens, content patterns
Native (skin):        nav bar, back/gestures, pickers,
                      share, menus, date & time controls
```

### Pattern 2: Native where the OS owns behavior, custom where the brand owns it

Draw the line by ownership: text editing, selection, sharing, permissions, and system dialogs are the OS's behavior and stay native; brand surfaces (hero content, data visualization, editorial layout) are the brand's and may be custom everywhere. The grey zone - list rows, cards, toolbars - resolves by test: if the platform ships an accessible version that does the job, use it; building a bespoke control must buy something the native one cannot (and pass the same a11y bar).

### Pattern 3: One token layer, per-platform mappings

Express the shared brand as tokens (color, type scale, spacing, motion) in one source, mapped per platform into native components. Consistency is enforced at the token level, where divergence is reviewable, and flexibility is granted at the component level, where platform quality lives. This pattern makes the conflict a build-pipeline fact instead of a per-screen argument - see [../references/tokens.md](../references/tokens.md) for the token contract.

**Verification.**

- Task-parity audit: the same core task completes with equivalent steps on each platform; step divergence beyond the platform's chrome is a defect.
- Convention check: each platform passes a basics review (back semantics, menus, pickers, share) against its own guidelines; failures are prioritized above brand requests.
- Vocabulary diff: terms, entity names, and error copy are identical across platforms; a term that diverges is either fixed or documented as deliberately platform-shaped (rarely justified).
- A11y parity: both platforms pass the floor independently - dynamic type, contrast, focus, screen-reader labels - with no trade of one platform's accessibility for the other's brand.

**Escalation.** Ask the owner when brand consistency demands a non-native control where the native one is expected (the cost is a per-platform learning toll plus an accessibility rebuild), or when team capacity forces one platform's spec to become the other's. Design supplies the model/skin split and the token layer; the decision to spend the toll is a portfolio decision with the a11y cost stated in writing.

**Cross-references.** [ux-laws.md](ux-laws.md) Jakob's Law (read per platform) and Mental Model (the layer worth keeping consistent); C-01 and C-19 in this file (the within-surface twins); [../references/tokens.md](../references/tokens.md) for the shared token contract; [accessibility.md](accessibility.md) for the floor that applies per platform; C-30 for the brand-vs-floor version of this fight.

---

## C-30. Accessibility requirements vs brand expression

**The tension stated.** Brand expression wants signature typography, palettes, motion, and bespoke components; the accessibility floor (section 2) wants contrast, text scaling, keyboard paths, reduced motion, and semantics - non-negotiable, by rule. This is the one conflict in the manual where one side cannot lose: no resolution trades the floor. The real fight is therefore about *where expression lives*: teams that treat brand as a styling layer over controls collide with the floor constantly; teams that treat brand as voice, illustration, composition, and content find the floor costs them little. The design work is expanding expression into channels that do not compete with access.

**What each side optimizes.**

| Side | Optimizes | Cost when it loses |
|---|---|---|
| Accessibility floor | usable by everyone, legally defensible, robust | (never traded; a "resolution" that trades it is invalid) |
| Brand expression | identity, memorability, differentiation | muted surfaces; "compliant but characterless" output |

**When the floor dictates (always, concretely).**

| Context | Reason |
|---|---|
| Text and icons that carry information | contrast is comprehension, computed not eyeballed |
| Every interactive component's keyboard and screen-reader path | the semantics are the interface for many users |
| Motion that conveys state (loading, success, progress) | state must be perceivable without animation |
| Expressive motion with no reduced-motion fallback | vestibular disorders make animation a barrier, not a style |

**When brand expression wins (channels that cost the floor nothing).**

| Context | Reason |
|---|---|
| Illustration, imagery, and art direction | decoration that is redundant with accessible meaning |
| Content voice: copy, naming, tone | identity through language, no access cost |
| Layout rhythm, whitespace, composition | expression inside the contrast and scaling constraints |
| Motion that is supplementary and reduced-motion-aware | expresses when safe, disappears when not |

**Resolution patterns.**

### Pattern 1: The accessible twin

Every expressive component ships with a compliant variant, and the compliant variant is used wherever the component conveys information; the expressive twin is reserved for decoration that duplicates accessible meaning. The pair is specified together, tested together, and documented together - which prevents the silent swap where the expressive version drifts onto an information-bearing surface.

```text
Component pair, shipping together:

  Signature:  display serif, tight leading, decorative glow
  Twin:       same hierarchy, body serif, AA contrast,
              real focus rings, dynamic-type aware
  Rule:       information-bearing surfaces use the twin,
              always; the signature is decorative only
```

### Pattern 2: Expand expression into free channels

When a brand brief collides with the floor, move the expression rather than bend the floor: identity through illustration systems, content voice, editorial composition, and interaction sound/haptics (with accessible alternatives). These channels carry personality at zero access cost, and they are usually more distinctive than palette and type tricks, which converge on the same twenty fashionable choices.

### Pattern 3: Constraints designed in, not policed after

Map the brand palette into tokens with enforced contrast pairs, type scales that survive 200% zoom, and motion durations with a reduced-motion mapping - the constraints live in the token contract ([../references/tokens.md](../references/tokens.md)), so compliant choices are the easy choices. Review order follows: accessibility review before brand review, so expression is designed *inside* the floor rather than reconciled after.

**Verification.**

- Computed contrast: real token pairs are computed against the floor at every scale and state, not eyeballed on a hero mock.
- Keyboard and AT walkthrough: every bespoke component passes the full path - focus order, labels, roles, errors - before its styling is reviewed.
- Reduced-motion test: expressive motion degrades gracefully with the OS setting; no state is animation-only.
- Floor-first review log: the review record shows a11y sign-off preceding brand sign-off on every surface; reversed order is a process defect even when the output passed.

**Escalation.** This conflict has no owner escalation path for the floor itself: section 2 forbids trading it, and "the brand needs it" is not a waiver. What escalates is the *choice of expressive channel* when a brand mandate insists on a channel that collides with the floor - design presents the free-channel alternatives (Pattern 2) and the accessible-twin requirement (Pattern 1); the owner may pick the channels, never the floor.

**Cross-references.** [accessibility.md](accessibility.md) (the floor's own file, including the testing method); [../rules/design-system-and-accessibility.md](../rules/design-system-and-accessibility.md) (governance of the floor); [../references/tokens.md](../references/tokens.md) (where the constraints are designed in); STATE-34 Accessibility State in the UI state encyclopedia; C-29 (the platform-convention version of the same "who owns the control" question).

---

## Closing decision table

Thirty conflicts in one line each: the rule that resolves the collision, and the check that keeps the resolution honest. The conflict map in section 3 says which side wins by default; this table says what winning costs and how to prove it held. Use it in review the way the laws file's law-to-checklist map is used: to locate the row fast, then open the conflict for the patterns and verification bullets.

| ID | The one-line rule | The check that keeps it honest |
|---|---|---|
| C-01 | One island per screen; everything else conventional | five-second test names the intended island |
| C-02 | Reduce structurally, curate the consideration set, keep everything reachable | expert finds the hidden item in one interaction |
| C-03 | Security wins on irreversible or high-stress paths - via distance, not friction | error rate and abandoned flows both tracked |
| C-04 | Disclose progressively, always with an escape hatch | "show all fields" is present and used |
| C-05 | Lenient format, strict meaning; the distinction is written at the field | accepted variants are normalized, not stored raw |
| C-06 | Summary first, detail behind it; follow the user's mode | summary never contradicts the detail view |
| C-07 | Clarity first, polish inside clarity | readability is unchanged by the styling pass |
| C-08 | Progress cues describe the user's real state or they go | every cue traces to user-owned data |
| C-09 | One resumption point per task, labeled | users resume without re-orienting |
| C-10 | Show the shape, hide the mass, offer the depth | first-session success holds with completeness available |
| C-11 | Skeleton with real data shape; never invent motion or counts | skeleton mirrors the loaded layout |
| C-12 | Group by proximity inside the grid, never against it | grouping survives without the borders |
| C-13 | One border tier per screen; whitespace does the rest | nesting depth stays under the stated limit |
| C-14 | Chronological truth for audit, summary for deciding | the log and the summary reconcile |
| C-15 | Automate the common case, keep an expert door | the expert door reaches the same system state |
| C-16 | Floor for everything, investment by data, cuts named | tail surfaces pass floor sampling |
| C-17 | Every deadline names a real consequence at zero | the code path at zero actually executes |
| C-18 | Model-shaped labels, truth-shaped states, seams at the lies | the collapse drill leaves users informed |
| C-19 | 90% conventional, one taught pattern, with a twin | transfer test passes on conventional layers |
| C-20 | Guide the first run, then remove the guidance silently | second-session success without prompts |
| C-21 | No query, no counter - proof is traceable or it is copy | every number names its metric definition |
| C-22 | Personalize within consent, with a visible seam and a real off-switch | the one-line explanation test passes |
| C-23 | Automate with rehearsal and an audit surface | the override drill still passes after months |
| C-24 | One urgency element per flow, with a referent and a calm path | refresh never resets the clock |
| C-25 | One structure, two calibers, graduated density | both populations hold their task times |
| C-26 | Mechanism hidden until owned - entry point always visible | the reason is reachable in one interaction |
| C-27 | Goals the user set, exits as easy as entries | pause test and exit timing both pass |
| C-28 | Undo beats confirmation; guard cost scales with blast radius | guard-cost audit and bypass telemetry |
| C-29 | Consistent model, native skin | vocabulary diff and per-platform a11y parity |
| C-30 | The floor is not tradable; expression moves to free channels | a11y sign-off precedes brand sign-off |

Two closing notes. First, the table compresses but does not replace: the verification column is a *pointer*, and a resolution is only as good as the verification bullets in its own entry. Second, section 2's four rules - the accessibility floor, honesty, the security gate, and recorded stakes - apply to every row above without exception; any proposed resolution that violates one is not a resolution and goes back to the patterns.

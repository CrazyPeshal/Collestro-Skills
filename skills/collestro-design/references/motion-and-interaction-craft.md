# Motion and Interaction Craft

Part of `collestro-design`. The deep reference for interaction and motion craft: how to design the duration and easing system, how to time feedback against real latency, how to choreograph entrances and exits, how to handle lists, focus, scroll, optimistic updates, undo, pointer subtleties, reduced motion, and the View Transitions API - with thirty annotated snippets and the decision tables that turn the principles into choices.

This file complements, and does not restate, its neighbors:

- [collestro-design.md](../../collestro-design/SKILL.md) section 6 sets the motion law: motion answers an action or directs attention; one orchestrated moment; micro 100-150ms, element 200-300ms, page 350-500ms; transform and opacity only; reduced-motion honored; prefer CSS and View Transitions. Read that first; everything here builds on it.
- [../faq/design-faq.md](../faq/design-faq.md) section 6 (Q61-Q68) answers the recurring how-to questions with minimal snippets. Come here when the FAQ answer raises the next question.
- [../rules/design-rule-catalog.md](../rules/design-rule-catalog.md) Part F (R-DSN-35..38) is the enforceable layer: purposefulness, orchestration, compositor-safe properties, reduced-motion parity.
- [../references/anti-default.md](../references/anti-default.md) F7 covers the decorative-motion fingerprint; the critique case library ([../examples/critique-case-library.md](../examples/critique-case-library.md)) shows it in context (cases C-09 and C-12).

## Table of contents

- [1. Scope: what this file adds](#1-scope-what-this-file-adds)
- [2. The duration and easing system](#2-the-duration-and-easing-system)
- [3. The feedback-timing ladder](#3-the-feedback-timing-ladder)
- [4. Entrance and exit choreography](#4-entrance-and-exit-choreography)
- [5. List and collection transitions](#5-list-and-collection-transitions)
- [6. Focus and scroll behaviors](#6-focus-and-scroll-behaviors)
- [7. Optimistic, spinner, or progress: the latency decision](#7-optimistic-spinner-or-progress-the-latency-decision)
- [8. Undo and redo for editor-like surfaces](#8-undo-and-redo-for-editor-like-surfaces)
- [9. Pointer and touch subtleties](#9-pointer-and-touch-subtleties)
- [10. Reduced-motion equivalences](#10-reduced-motion-equivalences)
- [11. View Transitions API patterns](#11-view-transitions-api-patterns)
- [12. Annotated snippet gallery](#12-annotated-snippet-gallery)
- [13. Decision tables](#13-decision-tables)
- [14. Cross-references](#14-cross-references)

## 1. Scope: what this file adds

The entry point gives the law in nine lines; the FAQ gives nine answers; the catalog gives four rules. What none of them can give is the craft between the rules: how to *design* the motion system rather than apply it, how to decide when the rules pull against each other, and how the interaction layer (state, latency, undo, pointer, scroll) behaves under real conditions.

Three commitments shape everything below:

1. **Interaction craft comes before motion craft.** Motion is the visible half of state changes; if the state machine underneath is wrong, the best easing curve in the world animates a lie. Sections 3, 7, and 8 are about the state layer; the choreography sections assume it exists.
2. **Every pattern carries its non-motion equivalent.** The reduced-motion contract (R-DSN-38) is not a media query appended at the end; it is a design constraint applied from the first decision. Section 10 is the parity table, but the parity thinking appears in every section.
3. **Duration and easing are a system, not a style.** A team with four durations and no policy has twenty-four implicit decisions per screen. Section 2 exists to collapse that into a written system with derivation rules, so new components inherit timing instead of inventing it.

Read sections 2, 3, and 13 when building a design system's motion layer. Read 4, 5, and 11 when building a specific choreographed surface. Read 7 and 8 when the surface mutates data. Read 6 and 9 when the complaints are about feel: lost focus, jumpy scroll, sticky hover, missed taps. Read 10 during audit, and 12 when implementing any of the above.

## 2. The duration and easing system

The entry point names three durations and two easings. This section is the system-design layer: how many tokens a real product needs, how to derive the ones it does not have, and the policies that keep a hundred components coherent.

### 2.1 The token set

A complete motion system fits in one block. The names below extend the entry point's template; the values are starting points, not laws - what is law is that they are written down and consumed by name.

```css
:root {
  /* durations: perceived speed, not machine speed */
  --dur-0: 80ms;    /* press, release, selection, toggle - "physical" */
  --dur-1: 140ms;   /* hover, focus ring, color swaps - "instant" */
  --dur-2: 220ms;   /* element enter/exit, toast, accordion - "visible" */
  --dur-3: 400ms;   /* page-level, orchestrated entrance - "deliberate" */

  /* easings: energy, not decoration */
  --ease-out:  cubic-bezier(.2, .8, .2, 1);  /* entrances: fast start, soft land */
  --ease-in:   cubic-bezier(.4, 0, 1, 1);    /* exits: gather, leave */
  --ease-snap: cubic-bezier(.3, 1.4, .4, 1); /* one overshoot step: toggles only */

  /* orchestration */
  --stagger: 45ms;          /* between siblings in one entrance */
  --motion-distance: 12px;  /* the one translate distance entrances may use */

  /* reduced motion is a global override, not a per-component job */
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Notes on the set:

- `--dur-0` at 80ms is the one addition most systems are missing: press states at 140ms feel rubbery, and the press is the most repeated interaction in the product. It sits under the entry point's "micro" band, which is the band's lower half, not a contradiction.
- `--ease-snap` (a single small overshoot) is the only spring-flavored curve allowed, and only on state toggles that represent a physical switch. Two overshoots read as a cartoon; a bounce on entrances reads as a toy.
- `--motion-distance` exists so entrances are spatially consistent. A 12px slide is a nudge; 60px is a special effect. One value, one feel.
- Linear easing is not in the set because linear is not an energy - it is the absence of one. Its two legitimate uses (progress bars, spinner rotation) are loops, and loops have their own section.

### 2.2 Derivation rules

Written systems fail when the first unusual case arrives. The derivation rules answer "what duration for the thing not in the table":

- **Distance rule.** Movement duration scales with distance, sub-linearly: doubling the travel distance multiplies duration by roughly 1.4 (the square-root rule used by physics-based systems). In practice: a 12px nudge at `--dur-1`, a half-viewport transition at `--dur-3`. Anything longer than 500ms of travel is a scroll, not a transition - snap or cut it.
- **Size rule.** Larger surfaces read as heavier, so they get the top of their band. A 24px dropdown collapsing sits at the low end of `--dur-2`; a full sheet presenting sits at `--dur-3`.
- **Exit rule.** Exits take roughly 60-70% of the matching entrance's duration. The eye forgives a slow arrival; a slow departure feels like the interface is holding your content hostage.
- **Frequency rule.** The more often an interaction repeats per session, the shorter its duration may be. A save indicator seen forty times a day earns `--dur-1`; an annual onboarding moment may spend `--dur-3` freely. Track frequency, not designer affection.
- **Nesting rule.** A choreography's total window includes its staggers. Five children at 45ms stagger plus 220ms each is 400ms - the whole `--dur-3` budget. Nine children cannot fit; the entrance must become two-phase (container animates, content appears) or the stagger must shrink to 20ms.
- **Interrupt rule.** Any transition that can be re-triggered mid-flight must be defined on the base state (a `transition` on the resting properties), never as an animation that completes later. Interrupted `animation`s jump; interrupted `transition`s retarget smoothly. This single rule eliminates the most common "our animations feel broken" report.

### 2.3 Duration-based or spring?

Physics-based springs (Framer Motion, iOS `UISpringTimingParameters`) and duration-based CSS each have a home:

| Aspect | Duration + curve | Spring (mass/damping) |
|---|---|---|
| Mental model | Time-boxed performance of a change | Physical object with energy |
| Interrupt behavior | Retargets smoothly (transitions) | Retargets natively and beautifully |
| Consistency | High - one curve everywhere | Variable - each spring is tuned |
| Token-friendly | Fully - durations are tokens | Weakly - damping ratios resist naming |
| Best for | The 95%: hovers, toasts, accordions | The 5%: drag-and-drop, scrubbing, swipe |

The corpus's default is duration-based tokens (R-DSN-37 wants a coherent, overridable system; springs resist the global reduced-motion override unless the library handles it). Adopt springs only where the interaction is genuinely physical - the user is holding the element and velocity is real input - and route them through a wrapper that honors `prefers-reduced-motion`.

### 2.4 The system audit

A motion system is healthy when a newcomer can predict the duration of an unfamiliar component before opening its code. The audit:

1. Grep the codebase for `transition:` and `animation:` with literal millisecond values. Each hit outside the token file is a finding - the system is being bypassed.
2. Grep for `ease` literals. Same rule.
3. List the durations actually shipped. More than four means the derivation rules are not being used; more than seven means the system has failed and the fix is consolidation, not documentation.
4. Check every animation for the interrupt rule: transition on base state, not a fire-and-forget animation on a state class, for anything re-triggerable.
5. Check the reduced-motion override actually flattens the shipped properties (transform, opacity) to instant - and then run section 10's parity pass, because a flattened spinner is not a parity pass.

### 2.5 What the system does not cover

Three things deliberately stay outside the token system:

- **Loops** (spinners, progress indetermination, ambient pulses). They are governed by the 5-second pause rule (WCAG 2.2.2) and the R-DSN-35 purposefulness rule, not by duration tokens; a loop's "duration" is its period, and no period feels calm forever. If a loop runs longer than one screen-visit, it is decoration and goes.
- **Scroll-linked motion.** Scroll is user-controlled input; animating against it is choreography (section 6), not token timing. Scroll-linked effects get their own policy: transform-only, low-pass-filtered (no direct 1:1 mapping for text), and off under reduced motion.
- **Video and media playback.** Content motion is content. It obeys the autoplay rules (muted, pausable, no startle) but not the token system; a 12-second product film is not a `--dur-3` with extra steps.

## 3. The feedback-timing ladder

The entry point states the bands (instant under 100ms, state change 100ms-1s, progress over 1s, cancel and background over 10s). This section is the working ladder: what each band demands, what breaks each band, and the artifacts each one needs.

### 3.1 Band 1 - Under 100ms: the "physical" band

Under the Doherty Threshold's 400ms and well inside the 100ms perception line, the interface must feel like an object, not a service. Everything in this band is local and synchronous: press states, toggles, selection, opening a menu, typing echoes, drag feedback.

Requirements of the band:

- The visual response must start within one to two frames. A 140ms hover delay reads as lag even though it is "only" 140ms; the *start* matters more than the *end*.
- No network I/O may gate this band. If a toggle must round-trip before visually changing, it is not a band-1 interaction - it is a band-2 interaction wearing band-1 clothes (see section 7 for the optimistic pattern that fixes it).
- Press states belong to `:active` plus `pointerdown` handling for custom controls; CSS-only `:hover` reactions belong in the next band because hover is ambient, not an action.

What breaks the band: layout thrash before the first frame (a synchronous measurement forcing reflow), lazy-loaded interaction handlers, and - the classic - a spinner where a press state should be.

### 3.2 Band 2 - 100ms to 1s: the "acknowledged" band

The system has received the action and will resolve it within this band. The user's need is acknowledgment, not entertainment: what changed, what is pending, what happens next.

Requirements:

- State change must be visible by 100ms even if resolution lands at 900ms. The button shows its pending treatment immediately; the row shows its saving treatment immediately.
- Anything pending for over 300ms may earn a skeleton or spinner; anything under that should simply complete - a 200ms spinner is noise that makes the action feel slower (the spinner appears and vanishes inside the perception window, communicating nothing).
- Async results announce politely: a status region with `aria-live="polite"`, so screen reader users get the same acknowledgment timeline.
- Optimistic candidates live here: if the operation usually completes in under a second and is reversible, section 7 says treat it as band 1 with a rollback.

What breaks the band: skeletons that do not match the final layout (the content swaps in with a jump, resetting the user's reading position), buttons that change size when entering pending state, and toasts that arrive before the change they announce.

### 3.3 Band 3 - 1s to 10s: the "negotiated" band

Past one second, the user is no longer waiting on the interface; they are waiting on work. The contract changes: honest progress, or an honest estimate of uncertainty, plus the ability to reconsider.

Requirements:

- Show real progress with units where the protocol provides them (bytes, rows, percent of a known total). Fake progress bars are C-11's grey-value bug for time: the interface displaying data it knows is wrong.
- Where progress is unknowable (an RPC with no progress protocol), show elapsed time and keep the interface responsive - never freeze the UI to "wait honestly".
- Cancellation must exist and must be visible: a cancel affordance for the operation, and navigation away must never lose the operation's result (background it, notify on completion).
- The operation's effect must be idempotent-safe: a user who clicks cancel at 9.9s and retry at 10.1s must not double-charge or double-create. This is a design constraint on the operation, not a UI nicety.

What breaks the band: spinners stretched to 8 seconds (the user has no model of what remains), modality (a blocking dialog that prevents any other work during a long fetch), and silent retries that the user cannot see or stop.

### 3.4 Band 4 - Over 10s: the "background" band

At ten seconds the operation stops being a waiting experience and becomes a task. The design moves it out of the way:

- The UI returns control immediately: the operation lives in a task tray, a jobs list, or a notification, with its own status surface.
- Completion announces once, politely, and links to the result. Failure announces with the reason and one recovery action.
- The user may start the same operation elsewhere concurrently; the system either permits it (harmless) or prevents it visibly (one in-flight badge), never silently.
- Long tasks survive navigation: closing the panel must not cancel the work, or the affordance lied when it said "background".

### 3.5 The ladder as a component contract

Every async component states its band in its specification, and the band determines the states it must ship (per the state encyclopedia):

| Band | States the component must ship | Motion artifacts |
|---|---|---|
| 1: instant | default, hover, focus-visible, active, disabled | press treatment at `--dur-0`; no spinner |
| 2: acknowledged | + loading, success, error | pending treatment immediately; skeleton matching layout; polite status |
| 3: negotiated | + progress, cancel, partial | progress with units; cancel affordance; navigation-safe |
| 4: background | + task tray entry, completion notice, failure notice | tray badge; one polite completion toast with link |

The ladder also decides *where honesty lives*: band 2 may be optimistic (with rollback), band 3 may not (the user is watching), band 4 may not (the user has left). A payment that shows a checkmark at 400ms and reverses at 8s used band-2 confidence for a band-3 operation - the most expensive timing error in product design.

## 4. Entrance and exit choreography

One orchestrated moment is the rule (R-DSN-36). This section is the score: how to write one entrance that reads as intentional, how to exit without hostage-taking, and how the pieces combine.

### 4.1 The score of an entrance

A choreographed entrance has four lines: what moves, in what order, at what spacing, within what total budget. Write it as a table before writing a line of CSS:

| Order | Element | Move | Duration | Delay |
|---|---|---|---|---|
| 1 | Page surface | none (background present) | 0 | 0 |
| 2 | Primary heading | fade + 12px rise | 260ms | 0ms |
| 3 | Primary proof (image, number, chart) | fade + 12px rise | 260ms | 70ms |
| 4 | Primary action | fade + scale .98 to 1 | 220ms | 140ms |
| 5 | Everything else | none (rendered, static) | 0 | 0 |

Budget arithmetic: 140ms delay + 260ms run = 400ms total, the `--dur-3` ceiling. Note what the score refuses: the nav animating (it was already there; animating existing chrome reads as a costume change), the footer animating (below the fold; nobody saw it), and anything staggered beyond the first viewport.

Rules the score obeys:

- **One axis of motion per entrance.** All elements rise (or all fade, or all scale). Mixing rise + scale + slide in one entrance reads as three entrances sharing a budget.
- **Primary first, action last.** The eye lands on the headline, then the proof, then the affordance. The action arriving last is the handoff: here, this is yours.
- **The budget is the ceiling, not the target.** A 260ms total entrance is perfectly confident. Padding to fill 400ms is choreography as vanity.
- **Static elements stay static.** The strongest orchestration signal is contrast: two things move, everything else holds still.

### 4.2 Implementation: the entrance that interrupts well

```css
/* entrance defined as transition on the resting state: retargets cleanly */
.arrive { opacity: 0; translate: 0 var(--motion-distance); }
.arrive.is-in {
  opacity: 1; translate: 0 0;
  transition:
    opacity var(--dur-2) var(--ease-out),
    translate var(--dur-2) var(--ease-out);
}
.arrive.is-in:nth-child(3) { transition-delay: calc(var(--stagger) * 1); }
```

```js
requestAnimationFrame(() => {
  container.querySelectorAll(".arrive").forEach(el => el.classList.add("is-in"));
});
```

Why a class toggle and a transition, not an `animation`: if the user navigates before the entrance finishes and comes back, the transition retargets from wherever it was; the `animation` restarts from zero. The `animation` form is acceptable only for non-retriggerable one-shots, and the reduced-motion override flattens both - but only the transition form survives being interrupted gracefully.

### 4.3 Exits: the half-duration rule

Exits take 60-70% of the entrance's duration and never hold content hostage. The full contract for an exit:

- **The exit is interruptible from the outside.** A dialog asked to close while its exit animation runs must close, not queue a second close.
- **Nothing depends on the exit completing.** State is updated when the *decision* to close is made, not in an `animationend` handler (the handler is where tab-focus ghosts and double-escapes are born). The animation is cosmetic; the state is truth.
- **Focus leaves first.** Before the exit runs, focus returns to the trigger (or a sensible neighbor). An element that animates away while holding focus strands keyboard users in a void - the single most common exit bug in component libraries.
- **Removed content leaves the DOM when the exit lands**, not when the state flips; until then it is `pointer-events: none` and `aria-hidden="true"`, so nothing inside it can be interacted with or announced.

```css
.panel[data-state="closing"] {
  opacity: 0; translate: 0 var(--motion-distance);
  pointer-events: none;
  transition: opacity var(--dur-2) var(--ease-in), translate var(--dur-2) var(--ease-in);
}
```

```js
function close(panel, trigger) {
  panel.setAttribute("aria-hidden", "true");
  panel.dataset.state = "closing";
  trigger.focus();                        // state truth: already closed for interaction
  panel.addEventListener("transitionend",
    () => panel.remove(), { once: true });
  // safety valve: transitionend can be swallowed by a paused tab
  setTimeout(() => panel.isConnected && panel.remove(), 500);
}
```

### 4.4 Page-level choreography and the View Transitions contract

For whole-page or whole-view changes, the modern contract is the View Transitions API (section 11 for the mechanics). The choreography rules carry over unchanged: one moment per navigation, the outgoing view exits in `--dur-2`, the incoming view arrives in `--dur-2` with its own single entrance for the element that changed, and everything else appears without ceremony. What is new at page scale is the *continuity rule*: name only the elements that persist across the views (a header, a card that becomes a detail page), and let the rest cross-fade. Five named morphing elements is a portfolio piece; two is a product.

## 5. List and collection transitions

Lists are where motion craft is most visible and most often wrong, because three kinds of change happen at once: items enter, items leave, and the survivors *move*. The FAQ's Q66 covers the minimal insert/remove; this section covers the full system: keys, the three motions, virtualization discipline, and the measurement that keeps it honest.

### 5.1 Keys before motion

No list transition is possible without stable identity. The framework rule (React keys, Vue keys, `view-transition-name` per element) is the same rule: identity survives reordering, so the runtime can move what it recognizes instead of destroying and rebuilding. Index keys destroy it - and index-keyed lists produce the specific pathologies that get mistaken for "CSS is janky": removals animate the wrong row, insertions shift-enter from the bottom, and focus lands on the wrong item after a sort.

The checklist before any list animation exists:

1. Every item has a stable, domain-meaningful key (an ID, not an index).
2. Identity is preserved across sort, filter, and pagination within a view.
3. The item's DOM node is reused on reorder, not recreated (verify in the inspector: reorder and watch for node replacement).
4. Focus and selection follow the key, not the position - a selected item stays selected through a sort.

If any of these fail, fix identity first; animating an identity-less list is decorating a defect.

### 5.2 The three motions

Enter, exit, and move have different jobs and different constraints:

**Enter** (120-180ms, `--dur-1` to `--dur-2`): the new item fades and rises by `--motion-distance`. Nothing else moves for the enter itself; if siblings must shift to make room, that shift is a *move* motion and belongs to the move treatment. Enter never displaces content with a jolt - either the layout has reserved space (append at the end of a feed) or the displacement is animated as part of the same change.

**Exit** (80-140ms, the half-duration rule): the leaving item collapses its height and fades. Two requirements make exits survivable: the height collapse is measured and animated (not `height: auto`, which cannot transition), and the exiting item is excluded from interaction and accessibility immediately (`aria-hidden`, `pointer-events: none`), with DOM removal deferred to the animation's end.

**Move** (200-300ms, `--dur-2`): surviving siblings glide to their new positions. This is the motion that makes a reorder legible - without it, a remove is a teleport and an insert is an earthquake. FLIP (First, Last, Invert, Play) is the technique; the View Transitions API now ships a version of it for free.

### 5.3 The FLIP pattern, annotated

```js
function withFlip(container, mutate) {
  const items = [...container.children];
  const first = new Map(items.map(el => [el.dataset.key, el.getBoundingClientRect()]));

  mutate();  // the DOM change: append, remove, sort - anything

  const last = new Map([...container.children]
    .map(el => [el.dataset.key, el.getBoundingClientRect()]));

  for (const el of container.children) {
    const f = first.get(el.dataset.key);
    if (!f) continue;                          // new item: enter motion handles it
    const l = el.getBoundingClientRect();
    const dx = f.left - l.left, dy = f.top - l.top;
    if (!dx && !dy) continue;
    el.style.translate = `${dx}px ${dy}px`;    // invert: jump back to origin
    el.style.transition = "none";
    requestAnimationFrame(() => {              // play: glide to rest
      el.style.transition = `translate var(--dur-2) var(--ease-out)`;
      el.style.translate = "0 0";
    });
  }
}
```

Notes on the pattern: it measures twice and mutates once, so layout happens exactly twice per change regardless of item count; it uses `translate` (a compositor-owned transform) so the glide never touches layout; and it keys off `dataset.key` so identity drives everything. Its cost model is what makes it safe for mid-sized lists (tens to low hundreds of items). Beyond that: virtualize first, animate second.

### 5.4 Virtualization and the animation budget

Long lists (hundreds and up) change the rules entirely:

- Virtualized lists render only visible items; enter/exit animations at the viewport edges fight the windowing. The honest choice: animate only *user-triggered* mutations (reorder, insert-above, delete) on the small set of visible nodes, and let scroll-driven appear/disappear be instant. A virtualizer animating every scroll-frame entrance is a jank generator with a smoothness costume.
- The animation budget per interaction is small: one mutation, three to five visible nodes animated, `--dur-2` ceiling. A bulk operation (delete 200 rows) gets a single aggregate treatment - a summary line, a progress indication if slow, an undo toast - never two hundred individual animations.
- Filter transitions deserve the same restraint: the instant-filter pattern (results update immediately, a subtle opacity dip marks the change) outperforms animated grid refiltering in every usability test the corpus knows of, because the user is scanning for their target, not admiring the shuffle.

### 5.5 Selection, focus, and sort persistence

The unglamorous half of list craft, and the half users actually feel:

- **Selection survives reorder and refilter.** Selected keys persist in state; the selection count updates; bulk actions operate on keys, not rows.
- **Focus follows intent.** After deleting an item, focus moves to the next item (or the previous, if the last was deleted) - not to `body`, not nowhere. After a sort triggered by a control, focus stays on that control; after an item-level action, focus stays with the item's new position (found via its key).
- **Sort and filter state is URL state** (the critique library's thread three): a shared link reproduces the exact view, including scroll position where the design supports deep links.
- **The empty and no-results states are part of the transition.** Filtering to zero must land in an honest no-results state (STATE-08), not an empty region; animating from "five rows" to "nothing" without an explanation is the blank-body lie with a fade.

### 5.6 The measurement gate

List transitions ship behind two numbers, checked on a mid-tier device profile:

| Metric | Target | Why |
|---|---|---|
| Interaction latency (click to first visual change) | under 100ms | band 1 of the ladder |
| Frame rate during a reorder of 30 visible items | 55fps+ sustained | the move motion is the jank source |
| Layout shifts per change | exactly 2 (one per measure) | FLIP discipline |
| Scroll jank with virtualization on | no long frames over 50ms | windowing correctness |

If the reorder misses frame targets, the fix order is: check for layout-property animation first, then re-render storms (state updates per item instead of per list), then measurement count, then - only then - consider dropping the move motion. Cutting motion is the last resort, not the first, because the legibility it buys is what the user actually needed from the change.

## 6. Focus and scroll behaviors

Focus and scroll are the two user-controlled cameras of the interface. Motion craft here is mostly restraint: the camera moves only when the user asks, or when the system must explain a change of context that the user could not have seen.

### 6.1 Focus: the four movements

Every focus change is one of four movements, each with its own contract:

**Movement 1 - User-initiated tabbing.** The interface's only job is a visible ring and a logical order. The craft details: the ring uses `:focus-visible` so pointer users are not ring-spammed; the ring is 3:1 against its surroundings in both themes; `focus Not Obscured` (WCAG 2.4.11) holds - sticky headers and floating bars use `scroll-margin-top` so focused elements are never hidden (see 6.3); and the tab order follows reading order because DOM order is reading order.

**Movement 2 - Programmatic handoff (dialog, popover, route).** When a surface takes over, focus moves *into* it; when it closes, focus returns to the invoker. The handoff is synchronous with the state change - never deferred to an animation's end. Native `<dialog>` and `popover` implement the handoff; a hand-rolled modal re-implements it and usually forgets the return trip. The corpus prefers the native elements precisely because their focus behavior is not re-decided per feature.

**Movement 3 - Context-announcing focus (filter results, live region).** When a system-side change produces results the user asked for (a search, a filter), focus moves to the results container or its heading, and the count is announced through a polite live region. The rule: focus moves only for *requested* changes. Moving focus on every async update is a hostileness - the user's reading position is a place, and the system does not get to teleport it.

**Movement 4 - Focus after list mutation.** Covered in 5.5: follow the key, land on a neighbor, never on `body`.

### 6.2 The focus-visible discipline

```css
/* one ring rule for the whole product */
:where(a, button, input, select, textarea, [tabindex]):focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
  border-radius: inherit;
}
/* custom controls announce focus through the same token */
.card[tabindex="0"]:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 4px;
}
```

The craft points: `:where()` keeps specificity at zero so the rule never fights component styles; `outline-offset` is a design decision (tight rings read cramped on rounded elements; offset rings read intentional); and `border-radius: inherit` lets the outline follow the element's shape instead of squaring it off. In forced-colors mode, `CanvasText` replaces the token (the global default from R-DSN-14's shipped globals).

What never ships: `outline: none` without a `:focus-visible` replacement; rings only on hover; and the `tabindex="0"` carpet-bombing of non-interactive elements (a `tabindex` on a `<div>` that contains its own buttons is a tab-order defect, not an accessibility feature).

### 6.3 Scroll: the discipline table

| Behavior | Rule | Why |
|---|---|---|
| `scroll-margin-top` on targets | every anchor target and focused element gets it = sticky header height + 8px | focus not obscured (2.4.11) |
| `scroll-padding` on containers | set on the scroll container to match | the container-side twin of the same guarantee |
| Smooth scroll | only for explicit in-page navigation (a "back to top" click, an anchor link); never for programmatic position resets | forced motion on a user-controlled camera reads as hijack |
| Scroll anchoring | leave browser anchoring on; never `overflow-anchor: none` globally | content injected above the fold must not yank the page |
| Scroll snap | `proximity`, never `mandatory`, except true paginated surfaces where every unit fits the viewport | mandatory snap fights the user's finger on partial units |
| Scroll-linked animation | transform-only, throttled by the browser (scroll-timeline), off under reduced motion | the camera may decorate; it may not shudder |
| Momentum zones | custom drag surfaces set `touch-action` deliberately (section 9) | the browser's scroll is a feature, not an obstacle |

The smooth-scroll nuance deserves its own note: `scroll-behavior: smooth` on `html` global is a known trap. It turns every programmatic focus jump and every anchor correction into a ride, and under reduced motion the global override sets it back to `auto` - which means behavior *changes* between users for reasons neither can see. The correct pattern: smooth only via explicit classes on the specific jumps that deserve it.

```css
/* opt-in smooth jumps only */
html { scroll-behavior: auto; }                  /* default: instant */
.smooth-jump { scroll-behavior: smooth; }        /* applied to deliberate nav only */
:target, [tabindex="-1"]:focus { scroll-margin-top: calc(var(--header-h) + 8px); }
```

### 6.4 Sticky layers and the obscured-focus sweep

Sticky headers, floating action bars, and cookie banners are the three usual suspects in focus-obscuration bugs. The sweep: tab through every page at 100% and 200% zoom, and at each focused element ask "is every pixel of the ring visible?" The fixes, in order of preference: shrink the sticky layer's footprint, add `scroll-margin`/`scroll-padding` equal to its height, or - for banners - make them non-sticky. What does not work: negative margins to "pull" focused elements above the header (fragile at every zoom), and z-index escalation (hides the problem behind the problem).

### 6.5 Scroll restoration and the back button

Back navigation must restore both scroll position and view state, or back is a lie. The browser restores scroll on `history` navigation by default - until a route framework re-renders asynchronously and the restoration lands before content exists. The craft points: restore view state (filters, sort, tab) synchronously from the URL on mount; reserve the scroll-restoration contract by rendering the skeleton of the previous layout (matching heights, per the FAQ's skeleton rule); and never reset scroll on a re-render that the user did not initiate. The test: paginate to page five, click an item, go back - you should be on page five, scrolled to the item, with your filter intact.

## 7. Optimistic, spinner, or progress: the latency decision

The most consequential interaction-craft decision is also the least discussed: for a mutation, does the interface update immediately (optimistic), acknowledge and wait (pending), or negotiate with progress? The answer is a function of four variables - reversibility, typical latency, conflict risk, and consequence - and getting it wrong is expensive in both directions: optimistic on irreversible operations manufactures false success; pessimistic on trivial operations manufactures lag.

### 7.1 The decision table

| Operation | Reversible? | Typical latency | Conflict risk | Verdict |
|---|---|---|---|---|
| Like, bookmark, follow | yes | < 500ms | none | optimistic, rollback toasts on failure |
| Toggle a setting | yes | < 500ms | low (last write wins) | optimistic with saved-status confirmation |
| Reorder, move to folder | yes | < 1s | medium (others editing) | optimistic + move motion; revert motion on failure |
| Rename, edit title | yes | < 1s | medium | optimistic for the label; reconcile on response |
| Add to cart | yes | < 1s | low | optimistic count badge + item flight; server reconciles |
| Send message / comment | mostly (delete after) | < 2s | low | optimistic insert with pending marker, not a checkmark |
| Payment, transfer | no | 2-10s | low | pending state; progress; explicit success; never optimistic |
| Delete (single, owned) | undoable via soft delete | < 1s | low | optimistic remove + undo toast |
| Delete (bulk, shared) | no | 1-5s | medium | pending + progress; explicit confirmation before |
| Upload | no (result is new data) | 1-30s | low | progress with units; partial success states |
| Everything offline | varies | unknown | high | queue with visible pending state; sync on reconnect |

Two rows deserve their comment. **Send message**: optimism here is about *insertion*, not *delivery* - the message appears in the thread immediately with a subtle pending treatment (a clock, a "sending" label), and the treatment resolves to a checkmark or an error with retry. The user's typing flow is preserved; the truth is not faked. **Payment**: the only honest treatment is pending plus progress plus an explicit terminal state, because a false checkmark is a support ticket and a regulatory complaint.

### 7.2 The optimistic contract

Optimistic UI is not "draw it before the server says". It is a four-part contract, and skipping a part is how optimism becomes lying:

1. **A pending representation exists.** The optimistic state is visually distinguishable on close inspection (a slightly dimmed row, a pending glyph) but does not disrupt the flow. The user should never *need* to notice it, and must always be able to.
2. **Failure rolls back visibly and explains.** The revert restores the exact prior state and raises a toast with the reason and one action: `Move to Projects failed - folder was deleted. Undo` or `Retry`.
3. **Reconciliation is idempotent.** The mutation carries an idempotency key so a retry after a timeout cannot double-apply. The UI's optimism is only as good as the server's tolerance for replays.
4. **Concurrent edits win rationally.** If another user changed the same object, the response reconciles by the object's version, and the interface shows the merge outcome - not a silent overwrite in either direction.

```js
// the state machine underneath every optimistic mutation
// idle -> mutating(pending, optimistic value) -> settled(value)
//                                            \-> failed(prior value, reason)
async function toggleStar(item) {
  const prior = item.starred;
  item.starred = !prior;                       // optimistic value
  render(item, { pending: true });
  try {
    await api.star(item.id, { idempotencyKey: crypto.randomUUID() });
    render(item, { pending: false });          // settled
  } catch (err) {
    item.starred = prior;                      // rollback
    render(item, { pending: false });
    toast(`${err.message}.`, { action: "Retry", onAction: () => toggleStar(item) });
  }
}
```

The pattern is the state machine from entry point section 5 with one addition: the optimistic value is a *present state with a flag*, not a second source of truth. The rule that keeps it honest: derive the render from one state object; the flag travels with it.

### 7.3 The rollback experience

A rollback is a user-facing event, and it has its own craft:

- **The revert is instant, not animated.** The failure is already bad news; animating the reversal doubles its screen time for zero information. Restore the prior state in one frame.
- **The toast says what failed, why, and offers one action.** "Retry" for transient failures, "Undo" was never an option here (the operation did not happen), "View details" for permission or conflict failures.
- **The toast does not blame.** "The folder was deleted by Priya at 14:02" is factual and calm; "Your action failed" is noise; "Error 409" is an abdication.
- **Focus and keyboard path survive the rollback.** The control that started the mutation regains a sensible state - not `disabled`, not stuck pending - so the retry is one Enter away.
- **Serial failures stop the optimism.** After two consecutive failures of the same operation, the interface stops being optimistic for it in this session and reverts to pending-acknowledge. An optimist that fails repeatedly is a liar with a pattern.

### 7.4 The pending treatment catalog

For the non-optimistic path, the pending treatments, from smallest to largest surface:

| Treatment | Use when | Craft notes |
|---|---|---|
| Button pending state | any button-triggered mutation under 2s | label swaps to "Saving..." + spinner glyph; width locked; double-click impossible |
| Inline row treatment | table/list row mutations | the row dims or shows a spinner in its action cell; siblings stay interactive |
| Skeleton | first content load, over 300ms | matches final layout exactly (FAQ Q64's rule); no shimmer loop over 5s |
| Progress with units | band 3 operations with protocol | real numbers; elapsed time when units are unavailable |
| Blocking dialog | only when navigation would orphan the work | the last resort; always with cancel and elapsed time |
| Task tray entry | band 4 | out of the way; completion is one polite toast |

The button-pending treatment has one non-obvious craft detail worth its own rule: the pending label should state the operation in the same vocabulary as the trigger - the button said "Save changes", the pending state says "Saving changes", the completion toast says "Changes saved". One verb, three tenses (the entry point's copy rule applied to time).

### 7.5 The offline queue

Offline and flaky networks are section 5 of the entry point's "awkward realities". The queue pattern, briefly, because it is where optimistic UI goes to be tested:

- Mutations attempted offline enter a visible queue (a badge with count, a "3 changes waiting to sync" line), each with its optimistic representation already applied.
- On reconnect, the queue drains in order, reconciling responses; conflicts surface as conflicts (the conflict state, not a silent overwrite).
- The queue is inspectable: the user can see what is pending, and can abandon an item (which rolls back its optimistic representation).
- Nothing in the queue is destructive-final: deletes become "marked for deletion" until confirmed by the server, so an offline queue drain after a lost device cannot mass-delete data the user thought was cancelled.

```html
<p class="sync" role="status">
  3 changes waiting to sync - <button type="button">Review</button>
</p>
```

The queue's motion craft is minimal and strict: a status line, a count, no spinning globe. Sync is background work; its representation is information, not energy.

## 8. Undo and redo for editor-like surfaces

The entry point names the shape: editor-like surfaces use `{ past[], present, future[] }`. This section is the architecture: the command layer that makes undo real, the coalescing that makes it usable, the UI patterns that expose it, and the boundaries where undo must gracefully stop.

### 8.1 The command pattern underneath

Undo is impossible on a state dump alone for anything but tiny documents, and wrong for most collaborative surfaces. The working architecture is commands: every user action becomes an object that knows how to apply and reverse itself.

```js
// every edit is a command; history is a list of commands
let history = { past: [], present: null, future: [] };

function apply(cmd) {
  const result = cmd.do(doc);                 // pure: returns next doc + label
  history = {
    past: [...history.past, history.present].filter(Boolean).slice(-50),
    present: result.doc,
    future: [],                               // a new edit kills the redo branch
  };
  render(result.doc);
  announce(result.label);                     // "Inserted row 4"
}

function undo() {
  if (!history.past.length) return announce("Nothing to undo");
  const prev = history.past.at(-1);
  const restored = history.present.inverse(prev);  // or recompute from commands
  history = { past: history.past.slice(0, -1),
              present: prev, future: [history.present, ...history.future] };
  render(restored);
  announce(`Undone: ${history.present.label}`);
}
```

Design rules the command layer obeys:

- **Commands are labeled with user vocabulary.** The undo menu reads "Insert row 4", "Rename column", not "mutation 8842". The label is captured at apply time, when the intent is known.
- **Inverse operations are real, not snapshots.** For text, the inverse of an insert is a delete of the same range. Snapshots of the whole document are the fallback for pathological cases (global find-replace), and they are memory-budgeted.
- **The redo branch dies on a new edit.** The `[...].slice(-50)` cap bounds memory; the `future: []` reset enforces the mental model every user learned from every editor: new action, no redo.
- **Selection (or scroll, or camera) is not command state.** Undo restores document state; it must not teleport the user's view. It may gently move *focus* to the affected range - the standard editor behavior - but the scroll position belongs to the user.

### 8.2 Coalescing: the difference between usable and maddening

Raw command-per-keystroke undo is unusable: typing "hello" would be five undos. Every editor coalesces, and the policies are worth writing down because they are the hidden craft:

- **Text coalesces by time gap and boundary.** Keystrokes merge until a 500-800ms pause or a word boundary (space, punctuation). The result: "hello" is one undo, "hello world" is one or two.
- **Structural edits never coalesce.** Deleting a row, splitting a paragraph, pasting - each is its own command even in rapid succession. Users build mental units around structure; undo must match those units, not the millisecond.
- **Drag operations are one command.** A drag that produces forty intermediate positions is one "Move card to Done" on release.
- **Slider and scrubber input coalesces on release.** The drag is feedback; the command is the final value.
- **The coalescing window is configurable per surface** - a code editor coalesces differently than a design canvas - and the setting is a system decision, not per-component improvisation.

```js
// text coalescing sketch
const COALESCE_MS = 700;
let openTextCmd = null;

function onTextInput(e) {
  const now = Date.now();
  if (openTextCmd && now - openTextCmd.lastAt < COALESCE_MS
      && !isBoundary(e.inputType)) {
    openTextCmd.append(e);                     // grow the open command
    openTextCmd.lastAt = now;
  } else {
    openTextCmd = newTextCommand(e);           // close old, open new
    apply(openTextCmd);
  }
}
function isBoundary(inputType) {
  return inputType === "insertParagraph"
      || inputType === "insertFromPaste"
      || inputType === "deleteWordBackward";
}
```

### 8.3 The UI surfaces for undo

Three surfaces cover the spectrum, and most products need two:

**The toast undo** (destructive actions, non-editor surfaces): a timed toast with an Undo button and the countdown made honest by static copy ("Item deleted. Undo"). Craft details: the toast's timer is 6-10 seconds; the countdown is *not* rendered as a shrinking bar (a fake urgency signal); expiry is a real decision the user was told about ("deleted permanently" state visible somewhere honest); and the undo must also be available after the toast dies, from an activity or trash surface, because toast timers are a UI convenience, not a data policy.

**The keyboard undo** (editor surfaces): `Ctrl/Cmd+Z` and `Shift` variant for redo, wired to the command layer, with the label announced to screen readers on each step. The craft: undo depth is effectively unlimited within the memory cap; the menu (Edit menu or long-press context) shows the next label so undo is legible before it is committed; and the browser's native undo for `contenteditable` is either adopted wholesale or suppressed wholesale - a hybrid produces two parallel histories that fight.

**The history panel** (heavy editing surfaces): a list of past commands with labels, clickable to jump to any point. Craft: jumping truncates the redo branch after confirmation ("This will discard 4 later edits"); the panel shows the present marker; and the panel is optional UI - the data model does not depend on it being open.

### 8.4 Where undo ends

Honest boundaries, each with its replacement:

- **Server-committed, multi-party operations** (a merged pull request, a sent batch email): undo becomes "compensating action with a visible trail" - revert commit, recall message - and the interface says "Revert" not "Undo", because the semantics differ and pretending otherwise misleads.
- **External side effects** (a payment captured, a webhook fired): no undo; the flow designs confirmation *before* (STATE-17) because after is impossible.
- **Undo of an undo** is redo, always. A surface that treats them differently has two history models, which is one more than the user has.
- **Collaborative surfaces**: local undo never rewrites others' committed work. The standard resolution: your last local edit is undone by applying an inverse on top of the merged state, and the interface shows the result - the operation succeeded, the world moved on. This is the boundary where the `{ past, present, future }` model meets a CRDT or an operational transform, and the UI's job is to keep the vocabulary ("Undo your last change") while the sync layer handles the algebra.

## 9. Pointer and touch subtleties

The pointer layer is where "it feels cheap" or "it feels solid" is decided. Nothing here is complicated; all of it is missed: hit slop, press states, swipe intent, capture, `touch-action`, sticky hover, and the parity between mouse and touch expectations.

### 9.1 Hit slop: the invisible margin

Fingers miss. The 44px recommendation exists because a 32px control with 44px worth of slop is more forgiving than a 44px control without. Hit slop is the invisible extension of a target's active area beyond its visual bounds:

```css
/* visual size stays 32px; touch area becomes 48px */
.icon-btn {
  inline-size: 32px; block-size: 32px;
  padding: 0;
}
.icon-btn::before {
  content: "";
  position: absolute;
  inset: -8px;              /* 8px of slop on every side */
}
.icon-btn { position: relative; }
```

Rules for slop:

- **Slop may overlap neighbors' slop, never their hit areas' core.** Two adjacent 32px buttons with 8px slop each have a 16px contested zone - acceptable, because the slop zone is the forgiving edge, not the target.
- **Slop never extends past the container's scroll edge** in a way that makes a edge-of-screen control easier to press than its visible neighbor (the classic mobile-app delete-button miss).
- **The slop is invisible by definition.** No visual treatment (a hover ring, a border) may reveal it, or the visual and physical disagree.
- **The mechanism is `::before` expansion or padding-with-negative-margin** - never a click handler on a wrapper that also catches sibling events (the wrapper approach is how delete-next-to-edit accidents happen).

The inverse discipline: visual affordance must match physical size within reason. A 24px visual with 48px of slop feels ghostly - presses land where nothing is visible. The working pair: visual 32px + slop to 44-48px, or visual 44px + slop 4-8px.

### 9.2 Press states: the 80ms handshake

A press state is the interface saying "I have your finger". Its timing is tighter than hover because it starts a transaction:

```css
.btn {
  transition: background-color var(--dur-1) var(--ease-out),
              transform var(--dur-0) var(--ease-out);
}
.btn:active { transform: scale(.97); }
/* darker treatment derives from tokens, never a new hex */
.btn-primary:active { background: color-mix(in oklab, var(--accent), var(--ink) 12%); }
```

The craft points:

- **The press starts on `pointerdown`, not click.** Click fires on release; a press state that waits for release feels like wet paper. CSS `:active` gets this right natively; JS-driven treatments must bind `pointerdown` explicitly.
- **The release is part of the state.** On `pointercancel` (the finger slid off, the call came in), the press treatment must release too - a stuck `:active` on a custom control is a common mobile defect. `setPointerCapture` makes `:active` reliable by keeping the element informed through drag-out.
- **Scale presses down, never up.** `.97` to `1.0` on release is the physical metaphor (the button yields). Growing on press inverts the metaphor and reads as a jump.
- **The press treatment derives from tokens** (`color-mix`, or a prepared `--accent-press`), never a hand-picked hex - the R-DSN-12 rule that interactive variants are derived.
- **Touch eliminates the tap-highlight** only with a replacement: `-webkit-tap-highlight-color: transparent` must be paired with a real press state, or touch users get no feedback at all.

### 9.3 Sticky hover and the pointer band

The touch-device hover problem: a tap leaves the element in `:hover` state on some platforms, so the menu opened by hover cannot be dismissed and styles stick. The fix is gating hover by pointer capability:

```css
@media (hover: hover) and (pointer: fine) {
  .row:hover .row-actions { opacity: 1; }
}
/* touch path: actions always visible, or toggled by an explicit control */
```

The deeper rule: hover must never be the only carrier of essential information or essential controls (the entry point's accessibility floor; WCAG 1.4.13 territory). Hover reveals *supplementary* affordances; the touch path reaches the same affordances through visible controls. The test: unplug the mouse mentally - can every task still be completed? The row-actions case has a canonical touch answer (always-visible actions, or an explicit toggle) and a lazy one (opacity-0-on-touch, which is a hidden control, which is a defect).

### 9.4 Swipe intent: displacement, velocity, axis

Swipe gestures fail in specific, diagnosable ways: the axis fights the scroll, the threshold is arbitrary, the cancel leaves residue. The working model for swipe-as-intent (dismiss, reveal actions, navigate):

- **Axis lock first.** At gesture start, determine the dominant axis from the first ~10px of movement; lock to it. Horizontal-intent gestures surrender the gesture to vertical scroll (the page scrolls); the row does not half-dismiss while the list scrolls. Locking late is the source of every "my swipe fights my scroll" report.
- **Displacement and velocity both count.** Intent = displacement past a threshold (say 40% of the element width) OR velocity past a floor (a flick that travels 30% fast counts). Displacement-only feels dead for flicks; velocity-only feels trigger-happy.
- **The element follows the finger at 1:1 (or with deliberate damping), never a fixed speed.** Fixed-speed slide animations during touch-follow feel like the element is swimming upstream.
- **Commit and cancel are both animated, in opposite directions, at `--dur-2`.** Cancel must return exactly to rest - a 2px residue after a cancelled swipe is a defect users can feel but not name.
- **Every swipe has a visible alternative** (WCAG 2.5.7 dragging-movements): the swipe-revealed actions also exist as a context menu, an edit mode, or buttons. Swipe is an accelerator, never the only path.

```js
// swipe intent, axis-locked, sketch
el.addEventListener("pointerdown", (e) => {
  const startX = e.clientX, startY = e.clientY;
  let axis = null, dx = 0;
  el.setPointerCapture(e.pointerId);

  el.onpointermove = (ev) => {
    const mx = ev.clientX - startX, my = ev.clientY - startY;
    if (!axis) {
      if (Math.abs(mx) > 10 || Math.abs(my) > 10)
        axis = Math.abs(mx) > Math.abs(my) ? "x" : "y";
      else return;
    }
    if (axis !== "x") return;                 // vertical: let the scroller own it
    dx = Math.max(0, mx);                     // reveal actions to the right
    el.style.translate = `${dx}px`;           // follow the finger, 1:1
  };
  el.onpointerup = () => {
    const flick = /* last velocity from move events */ 0;
    const commit = dx > el.offsetWidth * .4 || flick > .5;
    el.style.translate = commit ? `${el.offsetWidth}px` : "0px";
    el.style.transition = "translate var(--dur-2) var(--ease-out)";
    if (commit) revealActions(el);            // the visible alternative exists too
  };
});
```

### 9.5 Pointer capture and drag surfaces

Custom drag surfaces (sortable lists, sliders, canvas tools) share a contract:

- `setPointerCapture` at `pointerdown` - without it, leaving the element mid-drag drops events and strands the gesture.
- `pointercancel` is handled: the drag reverts cleanly (the element returns to origin; the operation is abandoned, not half-applied). Pointercancel fires for scroll takeover, palm rejection, and incoming calls; every one of those must leave the surface consistent.
- The drag surface sets `touch-action: none` *only on itself* while capturing - a global `touch-action: none` disables scrolling for the whole page and is one of the classic "your site is broken on mobile" root causes.
- Drag previews are the element or a faithful ghost at 1:1 scale, with a drop-target treatment (insert line, cell highlight) that is distinguishable in both themes.
- Keyboard parity exists: a drag-reorder has "move up / move down" actions for keyboard and screen reader users, which is also the non-motion equivalent under reduced motion.

### 9.6 Long-press and multi-tap

Long-press context menus and double-tap zoom are platform-native patterns with platform-native expectations; custom implementations inherit the expectations or fail:

- Long-press must have a *timeout with progress feedback* (a haptic or a subtle scale) at the platform's interval (~500ms iOS, ~400-500ms Android), must cancel cleanly on move (it competes with pan), and must have a visible alternative (the same menu on a secondary click, a "more" button, or keyboard access).
- Double-tap-to-interact conflicts with double-tap-to-zoom: on the web, `touch-action: manipulation` keeps the double-tap zoom latency elimination while allowing pinch; a custom double-tap must then be justified (it usually is not - a single tap should do the thing).
- Tap-vs-double-tap ambiguity in custom surfaces is resolved by delay, and delay is a latency debt: prefer single-tap semantics; use double-click only where desktop convention genuinely expects it (select-then-act on files).

### 9.7 The pointer parity checklist

Run at audit time; every row is a real defect class seen in production:

| Check | Pointer | Touch | Pen |
|---|---|---|---|
| Press feedback starts on | mousedown | touchstart/pointerdown | pen down |
| Hover-dependent info has | hover | visible control or always-on | hover works |
| Drag has | pointer + keyboard | pointer + keyboard + buttons | pressure ignored or optional |
| Scroll never fights custom gesture | n/a | axis-locked swipe | same as touch |
| Target size | 24px min | 44px recommended | 44px with tilt ignored |
| Cancel path | Esc key | pointercancel | same as touch |
| Sticky hover | fine | `@media (hover: hover)` gate | same gate |

## 10. Reduced-motion equivalences

R-DSN-38 sets the rule: the reduced path preserves the information the motion carried. This section is the equivalence table - for each common motion pattern, what the reduced path shows instead - plus the audit that catches the failures the global override cannot.

### 10.1 The equivalence table

| Motion pattern | Information it carries | Reduced-motion equivalent |
|---|---|---|
| Toast slide-in | a message arrived, dismissible | toast appears in place; live region announces |
| Skeleton shimmer | loading is underway | static skeleton shape + visible "Loading" label or spinner glyph |
| Count-up statistic | the value | the final value, immediately, formatted |
| Fade-slide entrance (hero) | what to look at first | rendered instantly; layout already ranks (type scale does the work) |
| Stagger list entrance | items are related siblings | rendered list; grouping carried by spacing |
| Dialog scale from trigger | where the dialog came from | dialog opens in place; focus handoff carries the origin |
| Card morph to detail (VT) | continuity of the object | instant navigation; the detail page names the object in its h1 |
| Swipe-to-reveal actions | actions exist beside the row | visible action buttons or a menu control |
| Drag to reorder | relative order change | move up/down controls; order announced |
| Progress spinner | work in progress | percent text where known; indeterminate label otherwise |
| Pull-to-refresh | refresh is available | explicit refresh button, always visible |
| Hover-reveal toolbar | tools for this item | always-visible compact toolbar or keyboard/menu access |
| Autoplaying carousel | featured content cycles | static row/grid with controls; autoplay off entirely |
| Marquee announcement bar | a message exists | static banner text |
| Notification dot pulse | something new | static dot with count; badge semantics unchanged |
| Parallax / scroll-linked | depth, ambience | static backgrounds; the content is not depth-dependent |
| Typing indicator dots | the other person is typing | text: "Priya is typing..." |
| Confetti celebration | completion milestone | static confirmation state with the milestone stated (STATE-25) |

The table's pattern: motion carries either *attention* (where to look), *continuity* (what relates to what), or *status* (what is happening). The reduced equivalent carries the same information through position, text, or immediate rendering. If a pattern's row cannot be filled - if the motion's information has no non-motion carrier - the pattern is not reducible and must be redesigned, not flattened.

### 10.2 The two-step audit

The global override (flatten all durations) is step one and finds only half the failures. Step two is the meaning audit, run per screen:

1. Enable reduced motion. Walk the primary flow.
2. At every animated moment, ask: "what did I just learn?" If the answer is nothing - a spinner froze into a static glyph with no status text, a count-up froze at 0, a reveal-on-scroll left content at opacity 0 (the `animation-fill-mode` bug: flattened duration means `forwards` fills with the *initial* frame for JS-driven classes... and the reverse for CSS animations that were assumed to complete) - record a parity failure.
3. Specifically test the JS/motion-library paths: libraries with their own reduced-motion handling (Framer Motion's `useReducedMotion`, GSAP's matchMedia) must be checked; the global CSS override does not reach JS-driven `requestAnimationFrame` loops or canvas animations, which need an explicit check and branch.
4. Check interactive completeness: nothing that required motion to reach (a swipe-only action, a hover-only menu) may block the reduced-motion user, because they use the same features.

The audit's pass condition, stated once: **every task completable, every status readable, every relationship visible, with all motion removed.**

## 11. View Transitions API patterns

The View Transitions API moves whole-view morphing from a framework feature to a platform primitive. The entry point's preference ("prefer CSS and View Transitions over JS animation libraries") makes this the default tool for page-scale choreography. This section is the patterns layer: the mechanics, the naming discipline, the five canonical patterns, and the pitfalls that make teams switch it off.

### 11.1 The mechanics in one screen

A same-document view transition snapshots the old visual state, lets you mutate the DOM, snapshots the new state, and animates between them - all without per-frame JS:

```js
function updateView(renderFn) {
  if (!document.startViewTransition || reducedMotion()) {
    renderFn();                          // fallback: just do the change
    return;
  }
  document.startViewTransition(renderFn);
}

const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
```

The pseudo-element tree the browser builds during the transition:

```text
::view-transition                     (overlay, on documentElement)
  ::view-transition-group(name)       (one per named element + root; moves/resizes)
    ::view-transition-image-pair(name)
      ::view-transition-old(name)     (snapshot of the old state)
      ::view-transition-new(name)     (snapshot of the new state)
```

Default behavior without any naming: the `root` group cross-fades old against new - which alone is a meaningful upgrade for MPA-feeling navigations. Naming an element with `view-transition-name` promotes it to its own group, where it can morph position and size independently.

### 11.2 The naming discipline

`view-transition-name` is a global registry for the duration of the transition: two live elements with the same name at snapshot time abort the whole transition. The discipline:

- **Name only what persists.** The header, the morphing card, the expanding image. Every named element must have exactly one instance per state.
- **Names are semantic, not positional**: `--vt-hero-image`, not `--vt-card-3` - because the element that "is" the hero changes across the transition (that is the point of a morph).
- **List items get unique names only if they individually morph** (e.g., reorder animation via `view-transition-name: item-42`). Otherwise the list's container is the named element and items cross-fade with the root.
- **Dynamic names are set and removed in code**, and the removal is part of the mutation function inside `startViewTransition` - the snapshot happens before the callback runs, so names set *inside* the callback are what the new state is captured with.

```css
.card.is-hero { view-transition-name: hero-card; }
.detail-hero-image { view-transition-name: hero-card; }
::view-transition-group(hero-card) {
  animation-duration: var(--dur-3);
  animation-timing-function: var(--ease-out);
}
```

```js
// list items get names only for the transition, then they are cleaned up
function promoteItem(item) {
  item.style.viewTransitionName = "hero-card";
  document.startViewTransition(() => {
    showDetail(item.dataset.id);
    detailImage.style.viewTransitionName = "hero-card";
    item.style.viewTransitionName = "";
  });
}
```

### 11.3 The five canonical patterns

**Pattern 1 - The card morph (list to detail).** The signature use. The clicked card's image and title are named; the detail view names its corresponding elements; the transition morphs them while the rest cross-fades. Budget: `--dur-3`, `--ease-out`. The detail page's entrance beyond the morph is static - the morph *is* the entrance.

**Pattern 2 - The tab underline morph.** A single underline element is named; switching tabs moves it. With CSS-only tabs (`details`, radio-based), this needs no JS at all if the underline is one element that the checked state repositions.

**Pattern 3 - The expand-in-place (table row to panel).** The row is named; the panel (a popover or an expanding region) is named with the same name; the transition reads as the row unfolding. The craft: the panel's resting animation (its own open transition) is suppressed during the VT, or the two animations stack.

**Pattern 4 - The reorder flash.** List items named individually; a sort mutation triggers the transition; items glide to new positions. This is FLIP with the measurement outsourced to the browser. Budget the name count: twenty named items is fine; two thousand is a snapshot storm - virtualized lists reorder without per-item names.

**Pattern 5 - The cross-document fade (MPA).** For sites without a JS router:

```css
@view-transition { navigation: auto; }
/* old and new document cross-fade at the root; duration via the pseudo tree */
::view-transition-old(root),
::view-transition-new(root) { animation-duration: var(--dur-2); }
```

Cross-document transitions are opt-in per stylesheet, honor the same pseudo-element tree, and degrade to normal navigation everywhere the API is absent - which is the correct failure mode: the site works identically, just without the garnish.

### 11.4 The fallback contract

The API is progressive enhancement by definition: `document.startViewTransition` in a feature check, and the render function runs directly otherwise (as in 11.1). The contract has three clauses:

1. **State changes identically with or without the transition.** The transition never carries state; the mutation function does all the work in both paths.
2. **Reduced motion skips the transition** (the `reducedMotion()` branch above) - the parity rule applied to page choreography. The global CSS override does *not* neutralize VT animations reliably, because the pseudo-element animation is generated per-transition; the explicit branch is required.
3. **The transition may fail; the change may not.** A name collision, a snapshot failure, a tab hidden mid-transition - any of these aborts the transition. Code inside the callback must be written as if no transition will run, because sometimes none will.

### 11.5 The pitfalls table

| Pitfall | Symptom | Prevention |
|---|---|---|
| Duplicate `view-transition-name` | whole transition aborts | name only persistent elements; dynamic names set-and-cleared |
| Snapshot cost on large surfaces | jank at transition start | name elements, not the page; avoid snapshotting canvases/video (they snapshot as a static frame) |
| `position: fixed` elements in the snapshot | sticky headers "jump" | VT captures them at their position; give sticky chrome its own name so it morphs, or accept the fade |
| Interaction during transition | clicks land on the overlay | the overlay is `pointer-events: none` by default, but the *old* DOM is gone - treat the transition window as non-interactive for the changing region |
| Long transition + impatient user | feels slow | the budget rule: `--dur-3` ceiling; the VT is the one moment, not an overture |
| Scroll position inside the morph | content shifts mid-transition | morphing elements should not contain their own scroll containers |
| Animating `width/height` in the pseudo tree | layout thrash in the overlay | the browser handles group sizing; style only opacity/transform on old/new |
| The callback throws | transition aborts; state may be half-mutated | the mutation function is the same one used in the fallback path; make it atomic |

### 11.6 Debugging view transitions

The tooling workflow: in DevTools, the Animations panel captures the pseudo-element tree during a transition; the Elements panel shows the `::view-transition` tree only *while* one runs (pause on it via the Animations panel's slow-motion). The three routine checks: exactly one group per named element (a missing group means the name was absent at snapshot time); old/new images present for each pair (a missing `new` means the element did not exist post-mutation); and the root group's duration matches the token, not a library default.

## 12. Annotated snippet gallery

Thirty snippets, grouped by concern. Each entry states what it shows, the code, and why it is right or wrong - the annotation is the payload; the code is the evidence. Tokens referenced (`--dur-*`, `--ease-*`, `--motion-distance`) are the ones defined in section 2.

### Press, hover, and focus (S-01 to S-06)

**S-01 (good). Press state that survives rapid tapping.**

```css
.btn {
  transition: transform var(--dur-0) var(--ease-out),
              background-color var(--dur-1) var(--ease-out);
}
.btn:active { transform: scale(.97); }
```

Why: the transition lives on the base state, so mashing the button retargets mid-flight instead of queueing; `--dur-0` keeps the press physical; the release is automatic because the property returns with the resting rule.

**S-02 (bad). The kitchen-sink transition.**

```css
.card { transition: all .3s ease; }
```

Why: `transition: all` animates every property that ever changes on that element - including inherited or JS-set ones you never intended (`color`, `width` from a late stylesheet, `padding` from a media query). The result is random visible transitions that no one can reproduce or remove, and layout properties animating on mid-tier devices. Enumerate properties; if the list grows past three, split the element.

**S-03 (good). Hover reveal with keyboard and touch parity.**

```css
@media (hover: hover) and (pointer: fine) {
  .row .row-actions { opacity: 0; transition: opacity var(--dur-1) var(--ease-out); }
  .row:hover .row-actions,
  .row:focus-within .row-actions { opacity: 1; }
}
```

Why: gated by pointer capability (touch never gets hover), keyboard parity via `:focus-within`, micro duration because the reveal is ambient. The touch path ships visible controls elsewhere in the component - the media query hides only the redundant reveal.

**S-04 (bad). Focus ring removed on hover-ish grounds.**

```css
button:focus { outline: none; }
button:hover { outline: 1px solid #999; }
```

Why: kills the keyboard ring entirely (`:focus` also catches mouse clicks), replaces it with a hover-only outline at sub-3:1 contrast and a raw hex. The correct pattern is the `:focus-visible` rule from section 6.2 - one ring, token-colored, always available to keyboard users, invisible to pointer users who did not ask for it.

**S-05 (good). The focus handoff for a custom disclosure.**

```js
toggle.addEventListener("click", () => {
  const open = menu.hidden;
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  if (open) { menu.querySelector("a,button").focus(); }
  else { toggle.focus(); }             // return trip, synchronous with state
});
```

Why: focus moves when state changes, not when the animation ends; the return trip is explicit; `aria-expanded` travels with it. For anything richer than a simple menu, the native `<dialog>` or `popover` attribute replaces this hand-rolled version and its edge cases.

**S-06 (bad). Focus deferred to the animation.**

```js
panel.addEventListener("transitionend", () => firstField.focus(), { once: true });
```

Why: keyboard users tab into the void for `--dur-2` while focus sits on `body`; if the transition is interrupted or the tab hidden, `transitionend` never fires and focus never moves at all. Focus is state; move it when the state changes.

### Pending, async, and status (S-07 to S-12)

**S-07 (good). Button pending state with locked width.**

```css
.btn[data-pending] { color: transparent; position: relative; }
.btn[data-pending]::after {
  content: "";
  position: absolute; inset: 0; margin: auto;
  inline-size: 1em; block-size: 1em;
  border: 2px solid currentColor; border-top-color: transparent;
  border-radius: 50%;
  animation: spin .8s linear infinite;
}
@keyframes spin { to { rotate: 1turn; } }
```

Why: the label goes invisible (not removed), so width never shifts; the spinner is a border trick with no layout cost; the loop period (800ms) is honest work-time, and the reduced-motion override flattens it - which is fine *because* the button also sets `aria-busy` and the status region announces the outcome.

**S-08 (bad). Spinner as the only status.**

```html
<div class="spinner"></div>
```

Why: an indeterminate loop for a band-3 operation with no units, no cancel, no live region. Screen readers hear nothing; sighted users see energy without information. If the duration is unknown, elapsed time and a cancel affordance are the minimum honest treatment (section 3.3).

**S-09 (good). Status region that announces outcomes politely.**

```html
<p class="save-status" role="status" aria-live="polite">Saved</p>
```

```js
function announce(msg) {
  const region = document.querySelector(".save-status");
  region.textContent = "";
  requestAnimationFrame(() => { region.textContent = msg; });
}
```

Why: `role="status"` implies `aria-live="polite"`; the clear-then-set frame forces re-announcement when the same message repeats ("Saved" after a second save); politeness keeps the announcement out of the user's way mid-typing.

**S-10 (bad). The toast that announces nothing.**

```js
toastEl.classList.add("visible");
toastEl.textContent = "Changes saved";
```

Why: a purely visual toast. Screen reader users never learn the save happened; sighted users on keyboard miss it if it is off-focus. A toast is a status region plus a visual: `role="status"`, polite, with the same content read and shown.

**S-11 (good). Skeleton matching the final layout.**

```html
<div class="card-skeleton" aria-hidden="true"></div>
<p class="sr-only">Loading your projects...</p>
```

```css
.card-skeleton {
  aspect-ratio: 16 / 9;              /* same box the image will occupy */
  background: var(--surface-2);
  border-radius: var(--r-md);
}
```

Why: reserves the exact final geometry (no layout shift when content lands), hides itself from assistive tech while a real text status carries the meaning, and does not shimmer-loop for five seconds to look busy. The skeleton is a promise about layout; keep it.

**S-12 (bad). The disappearing-content skeleton.**

```html
<div class="skeleton" style="height: 24px;"></div>
<!-- replaced by: -->
<div class="content" style="height: 61px;">...</div>
```

Why: the skeleton guessed a height, the content disagreed, and the swap shifts everything below - the interface moved the user's reading position to save two lines of CSS. Measure, or reserve with `aspect-ratio`/`min-height` from the content's known geometry.

### Entrance and reveal (S-13 to S-17)

**S-13 (good). One orchestrated hero entrance.**

```css
.hero > * { opacity: 0; translate: 0 var(--motion-distance); }
.hero.is-in > * {
  opacity: 1; translate: 0 0;
  transition: opacity var(--dur-2) var(--ease-out), translate var(--dur-2) var(--ease-out);
}
.hero.is-in > :nth-child(2) { transition-delay: var(--stagger); }
.hero.is-in > :nth-child(3) { transition-delay: calc(var(--stagger) * 2); }
```

Why: three children, one axis (rise), `--stagger` spacing, transition-based (interruptible), class-triggered after `requestAnimationFrame`. Everything below the hero renders static. This is the whole entrance budget; nothing else on the page animates on load.

**S-14 (bad). The stagger everything pattern (F7).**

```css
.section > * { animation: slide-up .6s ease both; animation-delay: calc(var(--i) * 100ms); }
```

Why: every section, every child, scroll-triggered, 600ms each - the page is never still, the budget is spent ten times over, and under reduced motion the `both` fill-mode can leave content invisible when the flattened animation misbehaves with JS-triggered classes. This is the decorative-motion fingerprint; the fix is deleting it and spending the budget once (S-13).

**S-15 (good). Reveal-on-scroll that respects the camera.**

```js
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting && !reducedMotion()) {
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    } else if (e.isIntersecting) {
      e.target.classList.add("no-anim");   // reduced path: render complete
    }
  }
}, { rootMargin: "0px 0px -10% 0px" });
```

Why: unobserves after firing (no re-trigger on scroll-back), excludes a reduced-motion branch that renders the final state (the `no-anim` class bypasses the transition entirely), and the negative `rootMargin` fires slightly after entry so the animation is actually seen rather than missed. Legitimate only for the one section where reveal carries meaning - not a site-wide default.

**S-16 (good). The exit that never holds focus hostage.**

```css
.panel[data-state="closing"] {
  opacity: 0; translate: 0 var(--motion-distance);
  pointer-events: none;
  transition: opacity var(--dur-2) var(--ease-in), translate var(--dur-2) var(--ease-in);
}
```

Why (recap of 4.3, in shipping form): exiting at 60-70% of entrance duration, pointer-events cut immediately, focus returned before the exit runs, DOM removal deferred but guaranteed by a timeout safety valve.

**S-17 (bad). Dialog closed by the animation's end event.**

```js
closeBtn.onclick = () => {
  dialog.classList.add("closing");
  dialog.addEventListener("animationend", () => {
    dialog.removeAttribute("open");       // state decided by the animation
  });
};
```

Why: double-Esc during the exit queues two handlers; a paused tab never fires `animationend` and the dialog stays semi-open holding focus; the state (`open` attribute) and the visual disagree for `--dur-2`. State first, animation as cosmetic (4.3).

### Lists and collections (S-18 to S-22)

**S-18 (good). The measured exit collapse.**

```js
function collapseAndRemove(item) {
  item.style.height = item.offsetHeight + "px";     // capture
  item.setAttribute("aria-hidden", "true");
  requestAnimationFrame(() => {
    item.style.transition = "height var(--dur-2) var(--ease-out), opacity var(--dur-2)";
    item.style.height = "0px"; item.style.opacity = "0";
    item.addEventListener("transitionend", () => item.remove(), { once: true });
  });
}
```

Why: height captured before collapse (auto cannot transition), the item is inert and hidden from AT immediately, DOM removal deferred to the animation with a `{ once: true }` cleanup. Siblings' shift is handled separately by FLIP or VT (the move motion is a different treatment).

**S-19 (bad). Animating margin to make room.**

```css
.list-item.collapsed { margin-block-end: -48px; max-height: 0; transition: margin .3s; }
```

Why: margin and max-height are layout properties; the animation reflows the page every frame. On a 60-item list this is a guaranteed dropped-frame factory on mid-tier phones. The measured-collapse pattern (S-18) or the grid-rows trick (S-20) does the same job on the compositor's terms.

**S-20 (good). The accordion that animates layout safely.**

```css
.acc { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--dur-2) var(--ease-out); }
.acc.open { grid-template-rows: 1fr; }
.acc > .acc-inner { overflow: hidden; min-height: 0; }
```

Why: the `0fr -> 1fr` grid trick animates height without measuring it; `min-height: 0` unclamps the inner; the transition retargets cleanly if the user toggles mid-flight. This is the sanctioned way to animate a dimension when the two-measure FLIP is not already in place.

**S-21 (good). List reorder via View Transitions.**

```js
sortBtn.addEventListener("click", () => {
  document.startViewTransition(() => {
    items.forEach((el, i) => (el.style.viewTransitionName = `item-${el.dataset.id}`));
    applySort();
  });
});
```

Why: the browser measures and morphs (FLIP outsourced), names are per-key not per-index, and the fallback path is the plain `applySort()` - the reorder works identically without the API. Name counts stay bounded by the visible set in virtualized lists.

**S-22 (bad). The index-keyed animated list.**

```jsx
{rows.map((row, i) => <Row key={i} row={row} animated />)}
```

Why: index keys destroy identity, so deletions animate the wrong row, sorts teleport content, focus lands on the wrong item, and the "animated" prop is decorating a defect (5.1). Key by domain ID before any motion exists.

### Scroll, gestures, and surfaces (S-23 to S-27)

**S-23 (good). Scroll margin for the sticky-header world.**

```css
:target, [tabindex="-1"]:focus {
  scroll-margin-top: calc(var(--header-h) + 8px);
}
```

Why: every programmatic scroll target clears the sticky header - the WCAG 2.4.11 fix as a one-liner. The container-side twin (`scroll-padding` on the scroller) covers cases where the element scrolls within an inner container.

**S-24 (bad). Global smooth scroll.**

```css
html { scroll-behavior: smooth; }
```

Why: every anchor jump, focus correction, and route change becomes a ride; the reduced-motion override silently changes behavior between users; and long-page smooth scrolls (2000px in 300ms) read as hijack. Opt-in per jump (section 6.3).

**S-25 (good). Touch-action stated per surface.**

```css
.carousel { touch-action: pan-y; }        /* horizontal gestures: mine; vertical: the page's */
.canvas-drag { touch-action: none; }      /* only while a drag is actually captured */
```

Why: `pan-y` keeps vertical scroll native while claiming horizontal pans - the axis-lock contract in one property; `none` is scoped to the drag surface and never global (a page-level `touch-action: none` kills scrolling site-wide and is the classic "broken on mobile" root cause).

**S-26 (good). The hit-slop pattern.**

```css
.chip { position: relative; }
.chip::before { content: ""; position: absolute; inset: -10px; }
```

Why: the visible chip stays 28px; the touch area becomes 48px; the slop is invisible by construction (`::before` has no paint). The adjacent-chip spacing accounts for the overlap (section 9.1's contested-zone rule).

**S-27 (bad). The hover-only toolbar on a data grid.**

```css
.grid-row .actions { opacity: 0; }
.grid-row:hover .actions { opacity: 1; }
```

Why: on touch, the actions are unreachable (sticky hover or nothing); for keyboard users, focus does not trigger the reveal (`:focus-within` missing); and the affordance's existence is invisible until discovered by accident. Visible controls, or the S-03 gated version with a touch alternative shipped alongside.

### Status, theme, and resilience (S-28 to S-30)

**S-28 (good). Reduced-motion branch in JS-driven animation.**

```js
const media = matchMedia("(prefers-reduced-motion: reduce)");
function animate(el) {
  if (media.matches) { el.classList.add("done"); return; }   // final state, now
  // spring/RAF loop here, skipped entirely under the preference
}
media.addEventListener("change", () => document.body.classList.toggle("reduced", media.matches));
```

Why: the CSS global override does not reach JS loops; this branch does. The change listener keeps the body class in sync if the user toggles mid-session, and the reduced path lands on the same final state the animated path would have.

**S-29 (bad). The celebration that only motion can express.**

```css
.success-checkmark path { stroke-dasharray: 100; animation: draw 600ms ease forwards; }
/* reduced motion: dasharray flattened, nothing visible */
```

Why: the checkmark's visibility depends on the animation completing; under reduced motion the path renders at its initial dash state - the success state is literally invisible. The static checkmark plus the text "Payment complete" carries the meaning without the draw; the draw becomes optional garnish, not the message.

**S-30 (good). Theme swap without a transition trap.**

```css
:root { color-scheme: light dark; }
/* no transition on background/color: an instant theme swap is the correct default */
.theme-anim body { transition: background-color var(--dur-2), color var(--dur-2); }
```

Why: transitioning colors on a theme swap re-paints the whole page over 220ms and - if any element lacks the transition - produces a half-faded mixed state that looks broken. Instant swap is the honest default; if a crossfade is wanted, View Transitions on the root does it correctly, once, with a snapshot.

### Late additions: craft pairs (S-31 to S-40)

**S-31 (good). Tab underline morph with View Transitions.**

```css
.tabs { position: relative; }
.tabs [role="tab"][aria-selected="true"] { view-transition-name: active-tab; }
::view-transition-group(active-tab) { animation-duration: var(--dur-1); }
```

Why: one named element (the selected tab's own box) carries the whole underline morph without a separate underline element and its measurement code; the fallback is an instant tab switch, which is the correct baseline anyway. Duration at `--dur-1` because tab switches are frequent - the frequency rule from 2.2.

**S-32 (bad). The counter that animates on every render.**

```js
function render(stat) {
  animateCount(el, stat.value);       // 800ms count-up on every update
}
```

Why: band-1 data (a number that changed) delayed behind band-3 theater. The value is the information; a count-up on every refresh makes a frequently-updated dashboard feel slower than it is, and under reduced motion the count must be skipped or it freezes mid-value. Reserve count-ups for a genuinely rare, ceremonial moment - or remove them (F9's fix in the critique library).

**S-33 (good). Pull-to-refresh replaced by an honest control.**

```html
<button type="button" class="refresh" aria-label="Refresh inbox">
  Refresh
</button>
```

Why: on the web, custom pull-to-refresh fights the browser's own overscroll and scroll physics, needs `touch-action` surgery, and duplicates a gesture the platform already owns differently per OS. A visible refresh control with a pending state (S-07) is the same function with none of the gesture arithmetic - and it is keyboard-reachable.

**S-34 (bad). The auto-dismissing error toast.**

```css
.toast { animation: toast-out 4s forwards; }
```

Why: errors are state, not events - they persist until resolved. A self-dismissing error toast teaches users to screenshot alerts before they vanish. Success confirmations may auto-dismiss (they are acknowledgments); errors wait, with a dismiss control, and are mirrored in the status region.

**S-35 (good). Press ripple with spatial origin.**

```js
btn.addEventListener("pointerdown", (e) => {
  const r = document.createElement("span");
  r.className = "ripple";
  r.style.setProperty("--x", `${e.clientX - btn.offsetLeft}px`);
  r.style.setProperty("--y", `${e.clientY - btn.offsetTop}px`);
  btn.append(r);
  r.addEventListener("animationend", () => r.remove());
});
```

Why: the ripple originates from the actual press point (the only information a ripple carries: where you touched), uses transform/opacity, removes itself, and is absent under reduced motion. If the ripple exists purely as brand flavor with no origin fidelity, it is decoration - delete it.

**S-36 (bad). The checkbox that fakes itself.**

```html
<div class="toggle" onclick="toggle(this)"></div>
```

Why: a div with an onclick is not a checkbox - no role, no keyboard, no state announcement, and its transition animates a lie the platform would have rendered correctly for free. A native `<input type="checkbox">` with `accent-color` and a `--dur-1` transform on a styled track keeps semantics and adds feel; the R-DSN rule on semantic-first markup is also an interaction-craft rule.

**S-37 (good). The drag preview that respects reduced motion.**

```js
if (!reducedMotion()) {
  ghost.style.transform = `translate(${dx}px, ${dy}px)`;   // 1:1 follow
} else {
  target.style.outline = "2px solid var(--focus)";          // position marker instead
}
```

Why: under reduced motion the ghost-follow is replaced by a positional marker on the drop target - the information (where this will land) survives without per-frame movement. The drag itself is user-controlled input, but the *ghost* is system-rendered motion, and the parity rule reaches it.

**S-38 (bad). Loading gate on the whole page.**

```js
await loadData();          // 1.4s of nothing
renderPage();
```

Why: the whole page is held hostage for a data fetch that affects one panel. Band discipline: render the shell immediately, stream the slow panel into its skeleton (S-11), and let the user read what exists. The all-or-nothing await is the SPA's version of the blank-body lie.

**S-39 (good). The interruptible carousel that never autoplays.**

```html
<div class="rail" role="group" aria-label="Recent uploads" tabindex="0">
  <!-- native horizontal scroll; snap optional; overflow visible as a cut-off cue -->
</div>
<button class="rail-prev" aria-label="Previous">Previous</button>
<button class="rail-next" aria-label="Next">Next</button>
```

Why: native scroll does the motion (the user owns it), buttons provide non-gesture access, the visible cut-off is the continuity cue, and there is no autoplay to pause. This is the FAQ's Q67 conclusion in components - shown here because it is also the *motion* answer: the best rail animation is the scroll the user performs.

**S-40 (bad). The infinite hero loop.**

```css
.hero-bg { animation: pan 20s linear infinite; }
```

Why: a 20-second infinite loop violates the 5-second pause rule, runs forever in a background tab, and burns battery for decoration nobody asked for. If the hero needs life, it needs *one* entrance (S-13); if it needs a video, the video needs controls and a poster. Nothing loops in the corpus's motion system - loops are for progress, and progress has an end.

## 13. Decision tables

The tables in this section are the compressed form of sections 2 through 12: when the decision is in front of you, look up the row, act, and cite the section if challenged. Each table is self-contained.

### 13.1 Duration chooser

| What changes | Duration | Easing | Notes |
|---|---|---|---|
| Press, release, toggle | `--dur-0` (80ms) | out | scale down .97; derives from tokens |
| Hover, focus ring, selection | `--dur-1` (140ms) | out | ambient, not transactional |
| Small element enter/exit (menu, chip, toast) | `--dur-2` (220ms) | out / in | exits at 60-70% of entrances |
| Accordion, panel, drawer | `--dur-2` | out | grid-rows trick or measured collapse |
| Page / view transition | `--dur-3` (400ms) | out | the one orchestrated moment |
| Half-viewport travel | `--dur-3` | out | distance rule at the top of its band |
| Any travel over 500ms | cut or snap | - | that is scroll, not transition |
| Stagger between siblings | `--stagger` (45ms) | - | cap 5 siblings or 200ms total |
| Reorder glide (FLIP/VT) | `--dur-2` | out | per-item; aggregate for bulk |
| Spinner rotation loop | .8-1s period, linear | linear | the one sanctioned loop |
| Theme swap | instant | - | VT root fade if a moment is wanted |

### 13.2 Feedback pattern chooser (the latency decision)

| Situation | Pattern | From |
|---|---|---|
| Reversible mutation, < 500ms, no conflict risk | optimistic + rollback toast | 7.1-7.3 |
| Reversible mutation, < 1s, possible conflict | optimistic + reconcile on response | 7.2 |
| Message/comment insert | optimistic with pending marker, not a checkmark | 7.1 |
| Irreversible mutation, < 2s | button pending state; explicit success | 7.4 |
| 1-10s operation, progress known | progress with units + cancel | 3.3 |
| 1-10s, progress unknown | elapsed time + responsive UI + cancel | 3.3 |
| Over 10s | task tray entry; polite completion notice | 3.4 |
| First content load, > 300ms | skeleton matching final geometry + sr-only status | S-11 |
| First content load, < 300ms | nothing - complete the change | 3.2 |
| Offline mutation | visible queue with count; sync on reconnect | 7.5 |
| Two consecutive failures of the same op | stop being optimistic for it this session | 7.3 |

### 13.3 Transition technique chooser

| The change | Technique | Why |
|---|---|---|
| Property swap on one element | CSS transition on base state | interruptible by construction (2.2) |
| Entrance choreography (multi-element) | class toggle + transition-delay | S-13; retargets cleanly |
| List insert/remove | measured collapse + enter rise | S-18, 5.2 |
| List reorder (small) | FLIP | 5.3; two layout passes |
| List reorder (large/virtualized) | instant, or VT with bounded names | 5.4 |
| Whole-view change | View Transitions API, names for persisters | 11.1-11.3 |
| Cross-document navigation fade | `@view-transition { navigation: auto }` | 11.3 pattern 5 |
| Dimension animation (accordion) | grid-template-rows 0fr/1fr | S-20 |
| Drag-follow | transform on pointermove + capture | 9.5 |
| Anything else | question whether it should animate | R-DSN-35 |

### 13.4 Gesture intent matrix

| Gesture | Intent signals | Commit rule | Non-gesture alternative |
|---|---|---|---|
| Swipe row actions | axis lock + displacement 40% OR velocity | `--dur-2` commit/cancel, exact rest | visible buttons or menu |
| Swipe to dismiss | same + destructive styling | undo toast after commit | delete control on the item |
| Drag reorder | capture + 1:1 follow | drop indicator on landing | move up/down controls |
| Pull to refresh | overscroll at top only | not custom on web; use a control | refresh button |
| Long-press menu | platform interval + progress cue | cancel on move | context button / keyboard |
| Pinch zoom | native | never intercepted | zoom control |
| Double-tap | rarely custom | single-tap semantics preferred | - |

### 13.5 Reduced-motion parity quick table

| If you built | The reduced path must show | Cite |
|---|---|---|
| Skeleton shimmer | static shape + "Loading" text | 10.1 |
| Count-up | final value immediately | 10.1 |
| Hero entrance | rendered final layout | S-13's no-anim branch |
| Card morph (VT) | instant navigation | 11.4 clause 2 |
| Swipe actions | visible buttons | 9.4, WCAG 2.5.7 |
| Drag follow | position marker on target | S-37 |
| Toast slide | in-place toast + live region | S-10 |
| Spinner | status text (percent or label) | S-08 |
| Celebration | static milestone confirmation | 10.1 (STATE-25) |

### 13.6 The motion budget worksheet

Fill one per surface during CRITIQUE; a surface that cannot fill row 3 does not ship motion beyond feedback.

```text
Surface: ______________________

1. Feedback inventory (must be complete):
   press / hover / focus / disabled / pending: each has a token treatment?  [ ]
2. The one orchestrated moment (or "none"):
   What: ______________________  Duration: ____ms  Trigger: ____________
   Everything else static:  [ ]
3. The information test: if all motion were removed, what would the user lose?
   Answer: ______________________ (if "nothing" or "the vibe": cut the motion)
4. Loops: none, or spinner/progress only, pausable, under 5s without controls: [ ]
5. Reduced-motion branch implemented and walked: [ ]
6. Interrupt test passed (mash the control; no stuck states): [ ]
```

### 13.7 Anti-pattern quick reference

| Anti-pattern | Tell in code | Fix |
|---|---|---|
| Kitchen-sink transition | `transition: all` | enumerate properties (S-02) |
| Decorative stagger | `calc(var(--i) * 100ms)` everywhere | one entrance (S-14) |
| State by animation-end | `transitionend` decides state | state first, animation cosmetic (S-17) |
| Hover-only affordance | `opacity: 0` + `:hover` only | gated reveal + touch/keyboard path (S-27) |
| Layout-property animation | `transition: margin/width/height` | transform/opacity or grid-rows (S-19) |
| Fake progress | timed bar for unknown duration | units or elapsed time (3.3) |
| Optimistic irreversible | checkmark before server truth | pending + explicit terminal state (7.1) |
| Infinite loop | `infinite` outside progress | cut it or pause it (S-40) |
| Global smooth scroll | `html { scroll-behavior: smooth }` | opt-in per jump (S-24) |
| `touch-action: none` global | page will not scroll on touch | scope to the drag surface (S-25) |
| Reduced-motion freeze-with-meaning-lost | flattened spinner, invisible checkmark | parity branch (S-28, S-29) |

### 13.8 The 30-minute motion audit

```text
Minutes 0-5   Inventory: list every transition/animation on the surface
              (grep transition:|animation: in the component CSS; count loops).
Minutes 5-10  Token check: any literal ms or easing outside the token file?
              Any transition: all? List findings.
Minutes 10-15 Ladder check: for each async action, name its band and verify
              the band's artifacts (pending treatment, units, cancel, tray).
Minutes 15-20 Interrupt test: mash each control; rapid-toggle disclosures;
              open/close dialogs twice. Note stuck states.
Minutes 20-25 Reduced-motion pass: flatten, walk the flow, apply 10.2's
              meaning audit at every animated moment.
Minutes 25-30 Budget worksheet (13.6) for the surface; write the one
              orchestrated moment or record that none is allowed.
```

Output: findings with rule citations (R-DSN-35..38 plus the section numbers of this file), the worksheet, and a fix list ordered by user impact - the same output contract as the critique library's reports.

### 13.9 Motion-by-state coverage matrix

Cross-reference of the state encyclopedia's states with the motion expectations defined in this file. An audit walks this matrix against the component inventory; every cell either cites its pattern or declares "no motion" (which is usually correct).

| State | Motion expectation | Pattern |
|---|---|---|
| STATE-01 Empty | none; the empty state renders and explains | - |
| STATE-02 Loading | skeleton matching geometry, or instant for < 300ms | 3.2, S-11 |
| STATE-03 Saving | button pending treatment; double-submit locked | 7.4, S-07 |
| STATE-04 Progress | units-based progress; linear loop only | 3.3 |
| STATE-05 Error | instant inline appearance; no shake; focus moves | 6.1, C-11 |
| STATE-06 Permission denied | static; explains; no pulsing lock icons | 10.1 |
| STATE-07 Success | one quiet confirmation; no confetti loops | 10.1, STATE-25 note |
| STATE-08 No results | instant swap; count announced politely | 5.5, S-10 |
| STATE-09 Validation | inline, adjacent, immediate on blur | 6.1 movement 1 |
| STATE-10 Warning | static emphasis; never a blinking banner | S-40 |
| STATE-11 Offline | queue badge appears; no spinning globe | 7.5 |
| STATE-12 Reconnecting | status line; no full-screen takeover | 7.5 |
| STATE-13 Session expired | focus moves to re-auth; draft preserved | 6.1 movement 2 |
| STATE-14 Unsaved changes | dirty indicator; navigation guard | C-04 fix 2 |
| STATE-15 Partial success | list shows per-item status; no aggregate animation | 5.4 bulk rule |
| STATE-16 Disabled | none; disabled explains, it does not animate | R-DSN-35 |
| STATE-17 Confirmation | dialog focus handoff; Esc cancels | 6.1 movement 2 |
| STATE-18 Timeout | elapsed time + cancel + idempotent retry | 3.3 |
| STATE-19 Conflict | shows both versions; no flicker polling | 7.2 |
| STATE-20 Upload | per-file progress; aggregate for bulk | 3.3, 5.4 |
| STATE-21 Background | tray entry; polite completion toast | 3.4 |
| STATE-22 Cancelled | instant restore of prior state | 7.3 |
| STATE-25 Completion | static milestone statement; optional one-shot | 10.1 |
| STATE-26 Hover/focus/pressed | the full token treatment at --dur-0/1 | 2.1, S-01 |
| STATE-27 Optimistic | pending representation visible on inspection | 7.2 |
| STATE-28 Undo | undo toast with honest window; keyboard parity | 8.3 |
| STATE-29 Rate limited | countdown as text; no panic animation | C-08 fix 2 |
| STATE-31 Old data | promoted timestamp + refresh control | C-02 fix 4 |
| STATE-34 Accessibility | every row of this table's parity | 10.2 |
| STATE-41 Streaming | incremental render; stop control always visible | 3.2 |

### 13.10 Platform conventions worth honoring

The entry point's mobile rule: honor platform conventions unless brand overrides, and give every gesture an alternative. The motion-relevant conventions, condensed:

| Platform | Convention | Web equivalent / note |
|---|---|---|
| iOS | spring defaults, haptics on commit, swipe-back edge gesture | springs via wrapper honoring reduced motion; haptics unavailable; browser back owns the edge |
| iOS | modal sheets slide from bottom, dismissible by drag | `<dialog>` + VT or CSS; drag-dismiss needs the 9.4 intent model |
| Android | Material motion: easing pairs, container transform | the VT card morph is the web's container transform |
| Android | ripple feedback from touch origin | S-35 with origin fidelity |
| Web | `prefers-reduced-motion` is user-set and must be honored globally | the global override + parity branch (10.2) |
| Web | `prefers-color-scheme` changes mid-session | theme swap is instant (S-30) |
| All | keyboard parity for every pointer gesture | 9.7's checklist |

### 13.11 The testing matrix

Motion defects are device- and condition-dependent; the minimum test grid before shipping a choreographed surface:

| Condition | What to check | Typical catch |
|---|---|---|
| Mid-tier Android, throttled CPU 4x | frame rate during reorder and entrance | layout-property animation |
| Reduced motion emulated | parity walk (10.2) | frozen-meaning animations |
| 200% zoom | focus not obscured; choreography overlaps | sticky-header occlusion |
| Touch only (no mouse) | sticky hover; hover-only affordances | unreachable controls |
| Throttled network, slow 3G | band placement honesty | optimistic irreversible ops |
| Background tab during transition | transitionend safety valves | stuck closing states |
| Rapid interaction (mash test) | interruptibility; state/animation agreement | queued weirdness |
| RTL locale | translate directions; stagger order | mirrored layouts animating the wrong way |

The RTL row deserves its comment: `translate: 0 12px` is direction-safe, but horizontal entrances (`translate: -12px 0`) and stagger order are direction-dependent. Logical properties and `:dir()`/`[dir]` selectors are the fix; the test is flipping `dir="rtl"` on the root and walking the entrance.

### 13.12 The latency measurement protocol

Timing claims need a protocol, or they are vibes. The corpus's minimum:

1. **Measure on the device profile that matters** (mid-tier hardware, throttled CPU per the testing matrix), not the developer laptop.
2. **Measure the interaction, not the frame rate**: click to first visual change (band 1), action to acknowledgment (band 2), operation to terminal state (band 3). `performance.now()` around the state change plus a visual confirmation.
3. **Percentiles over averages**: report p50 and p95. A p50 of 90ms with a p95 of 900ms is a band-2 interaction lying about its band.
4. **Record with the surface's spec**: the numbers join the component's documentation, so the next person inherits measurements instead of re-litigating them.
5. **Re-measure after changes that touch the render path** - a new font, a layout refactor, a moved script. Latency regressions are silent and cumulative.

## 14. Cross-references

### The corpus map for motion and interaction work

| Need | File | Section |
|---|---|---|
| The motion law (nine lines) | [collestro-design.md](../../collestro-design/SKILL.md) | section 6 |
| State architecture, feedback timing bands | [collestro-design.md](../../collestro-design/SKILL.md) | section 5 |
| Enforceable motion rules | [design-rule-catalog.md](../rules/design-rule-catalog.md) | Part F, R-DSN-35..38 |
| Quick how-to answers | [design-faq.md](../faq/design-faq.md) | section 6, Q61-68 |
| Decorative-motion fingerprint | [anti-default.md](../references/anti-default.md) | F7 |
| Worked critique examples with motion defects | [critique-case-library.md](../examples/critique-case-library.md) | C-09, C-12 |
| State-by-state requirements | [ui-state-encyclopedia-part-01.md](../references/ui-state-encyclopedia-part-01.md) | STATE-01..45 |
| Conflict decisions (honesty vs threshold) | [ux-law-conflicts.md](../laws/ux-law-conflicts.md) | C-11 |
| Token worlds to copy | [tokens.md](../references/tokens.md) | all six |

### Reading path by role

- **Design system author**: sections 2, 3, 13, then 10; ship the token block and the audit (2.4) as part of the system's release checks.
- **Feature engineer**: sections 3, 7, 12 for the snippets you will actually paste, then 9 if the surface is touch-heavy.
- **Editor or canvas builder**: sections 5, 8, 9 in that order; the undo architecture is the spine of the work.
- **Reviewer or auditor**: sections 13.7, 13.8, 10.2 - the anti-pattern table, the 30-minute audit, and the parity walk - then the critique library's case format for the report.

### Citation conventions

Findings that cite this file use the section-snippet form: "section 7.2, contract clause 2" or "S-17". The snippet IDs (S-01..S-40) are stable; if a snippet is corrected, its ID stays and the annotation changes, so past critiques keep pointing at the right evidence. The decision tables are cited by number (13.1-13.12).

### What this file deliberately does not do

- It does not restate the FAQ's Q61-Q68 answers; when both files cover a topic, the FAQ gives the minimal implementation and this file gives the system and the edge cases.
- It does not pick an animation library; the entry point's preference (CSS and View Transitions first, JS libraries only when choreography demands them) is the decision, and section 2.3 is the boundary condition for the exception.
- It does not cover canvas/WebGL, Lottie files, or motion design for brand films - content motion obeys the autoplay and reduced-motion rules, but its production is outside the corpus's scope.
- It does not define the celebration policy beyond STATE-25's restraint note; a product-level decision, not a corpus-level one.

### Maintenance note

This file changes when the platform does: the View Transitions section tracks a spec that is still gaining features (scoped transitions, cross-document refinements), and the snippets are checked against shipping browsers at each corpus revision. The stable layers - the ladder, the bands, the parity rule, the naming discipline - are unlikely to move; the API mechanics are the part to re-verify. When a snippet here and a shipped browser disagree, the browser wins and the correction lands in the next revision with its ID intact.

### Closing note

Motion is the most visible layer of the craft and the easiest to waste. The system in section 2 exists so that most timing decisions are inherited rather than made; the ladder in section 3 exists so latency is designed rather than suffered; and the parity rule in section 10 exists so the elegance is never purchased with an accessibility debt. A team that adopts only three things from this file should take the token block, the decision table 13.2, and the parity table 13.5 - those three collapse most of the recurring arguments, and they are the difference between an interface that feels engineered and one that feels decorated.

### Appendix A: the motion token block, annotated

The block from section 2.1, line by line, with the reasoning recorded so future maintainers inherit the why with the what.

```css
:root {
  --dur-0: 80ms;    /* press and release: the band under "micro". A press that
                       starts at 140ms reads as rubber; 80ms reads as solid. */
  --dur-1: 140ms;   /* hover, focus, selection: ambient changes the user did not
                       ask for. Fast enough to never feel like an event. */
  --dur-2: 220ms;   /* element enter/exit: the workhorse. Long enough to read,
                       short enough to never block a second interaction. */
  --dur-3: 400ms;   /* page-scale orchestration: the ceiling. Used at most once
                       per view. If a choreography needs 600ms, it is two
                       moments - cut one. */

  --ease-out:  cubic-bezier(.2, .8, .2, 1);
  /* the default. Fast start lands the change in perception immediately;
     the long tail softens the arrival. Everything enters with this. */

  --ease-in:   cubic-bezier(.4, 0, 1, 1);
  /* exits only. The slow start is the "gathering" beat; the fast end is the
     departure. An ease-in entrance feels like the element is reluctant. */

  --ease-snap: cubic-bezier(.3, 1.4, .4, 1);
  /* the only overshoot curve. Physical toggles exclusively. Two overshoots
     in one surface read as cartoon; zero overshoots read as stiff. One is
     the craft. */

  --stagger: 45ms;  /* sibling spacing in one entrance. 45ms reads as a wave;
                       100ms reads as a relay race. Capped by the nesting rule. */

  --motion-distance: 12px;  /* the one entrance translate distance. A nudge.
                       60px is a special effect and special effects are
                       rationed to zero per release. */
}
```

Maintenance rules for the block itself: the comments travel with the tokens; a token is never redefined inside a component; and adding a fifth duration requires rewriting this appendix - the friction is intentional.

### Appendix B: three worked choreography scores

Full scores for the three surfaces teams most often choreograph. Copy the format, not the values.

**B.1 - Settings save (no orchestration, by design).**

```text
Trigger: user changes a select
t=0     select shows new value (native, instant)
t=0     status line appears: "Saving..."
t=~300ms  status line: "Saved" (role=status, polite)
Exits:  none
Loops:  none (saving state is text, not a spinner, under 500ms)
```

Why no choreography: frequency. This interaction runs dozens of times a day; the frequency rule (2.2) drives its duration toward zero. The only motion artifact is the status line's appearance, which is instant. Restraint is the choreography.

**B.2 - Dashboard first load.**

```text
t=0     shell renders: header, empty chart frames with axes
t=0-400ms  one orchestrated entrance:
          1. page title (fade, 200ms)
          2. alert band, if any (fade + 12px rise, 220ms, 70ms delay)
          3. primary KPI row (fade, 220ms, 140ms delay)
t=data  charts populate into their reserved frames (no re-entrance)
Exits:  none
Loops:  none
```

Why: the alert band outranks the KPIs and enters before them - the score encodes the triage priority (critique library case C-02). Charts never re-animate on data refresh; only the first paint is choreographed.

**B.3 - Destructive confirmation with undo.**

```text
Trigger: user clicks "Delete 3 orders"
t=0     dialog opens: focus handoff, scale-in 200ms (or instant under reduced motion)
t=confirm  dialog closes instantly; rows enter pending treatment
t=~600ms  rows removed via measured collapse (S-18); siblings glide (FLIP, --dur-2)
t=~600ms  undo toast appears in place (no slide), role=status
t=+8s    toast expires; a permanent trail remains in the activity log
Exits:  dialog instant-close (decision speed matters more than its exit)
Loops:  none
```

Why: the dialog's exit is cut because the user has decided - ceremony after decision is friction. The undo toast does not slide; sliding draws the eye down-right for no informational gain. The 8-second window is stated as policy elsewhere, not as a shrinking bar.

### Appendix C: glossary

- **Axis lock**: committing a touch gesture to one dominant axis from its first ~10px, surrendering the rest to the scroller (9.4).
- **Band**: one of the four feedback-timing bands (instant / acknowledged / negotiated / background) that determines a component's state obligations (section 3).
- **Coalescing**: merging rapid low-level commands (keystrokes, slider ticks) into one undo step by time gap and boundary rules (8.2).
- **Command**: a user edit represented as an object with do/inverse and a user-facing label; the unit of undo history (8.1).
- **Derived variant**: an interactive state (hover, press) computed from tokens (`color-mix`) rather than hand-picked values (9.2).
- **Exit rule**: exits run at 60-70% of the matching entrance's duration (2.2, 4.3).
- **FLIP**: First-Last-Invert-Play; the measure-mutate-measure technique for list moves (5.3).
- **Frequency rule**: interactions used more often earn shorter durations (2.2).
- **Hit slop**: invisible enlargement of a touch target beyond its visual bounds (9.1).
- **Interrupt rule**: re-triggerable motion is defined as a transition on the base state, so mid-flight retargeting is smooth (2.2).
- **Nesting rule**: a choreography's total window includes staggers and is capped at `--dur-3` (2.2).
- **One orchestrated moment**: the single choreographed entrance a view is allowed (R-DSN-36, section 4).
- **Optimistic contract**: the four-part obligation - pending representation, visible rollback, idempotent reconciliation, rational conflict handling (7.2).
- **Parity**: the reduced-motion requirement that information survives with motion removed (R-DSN-38, section 10).
- **Score**: the written table of what moves, in what order, at what spacing, within what budget (4.1, Appendix B).
- **Sticky hover**: a touch device's tendency to leave `:hover` applied after tap; solved by capability gating (9.3).
- **View transition name**: the per-transition unique registry key that promotes an element to its own morphing group (11.2).

### Appendix D: the interaction contract template

Every interactive component's specification includes this block, filled in. It is the format review uses to reject components with missing states before they reach code review.

```text
Component: ______________________

Identity:      role, keyboard semantics (native element or ARIA pattern)
Bands:         which feedback band does each async behavior live in (section 3)

States (all required):
  default      appearance and geometry
  hover        gated by (hover: hover); touch path named: ________
  focus-visible ring token, offset: ________
  active       press treatment: ________ (scale/darken), starts on pointerdown
  disabled     why it is shown, what explains enabling
  loading      pending treatment: ________ (button/row/skeleton)
  empty        first-use rendering with the first action
  error        inline message location, focus behavior, recovery action
  success      confirmation surface (status region / toast / inline)

Motion:
  durations    every duration resolves to --dur-N; exceptions: ________
  easings      every easing resolves to a token; overshoot used: yes/no
  loops        none, or: what / period / pause control
  reduced      the non-motion equivalent per animated pattern (10.1)

Latency:
  optimistic   yes/no; if yes: pending representation, rollback toast copy,
               idempotency key, conflict rule (7.2)
  undo         yes/no; if yes: window, keyboard path, expiry policy (8.3)

Pointer:
  targets      visual size + slop = effective size (>= 24px hard, 44px touch)
  gestures     list each; non-gesture alternative for each (9.4)
  capture      set/cancel behavior for drag surfaces (9.5)

Checks:
  interrupt test passed (mash test): [ ]
  reduced-motion parity walk passed: [ ]
  200% zoom focus-not-obscured: [ ]
  RTL walk (if horizontal motion): [ ]
```

A component spec with an empty line in the states block is an unfinished component; one with a filled exceptions line that names raw durations is a finding.

### Appendix E: routing table - where a motion question goes

Questions recur; each has one home. Answer once, route forever.

| The question | Home | Why |
|---|---|---|
| "What duration for X?" | This file, 13.1 | the chooser table |
| "Why does it feel laggy?" | This file, section 3 (ladder) | band placement |
| "Optimistic or spinner?" | This file, 13.2 | the decision table |
| "How do I animate a collapse?" | FAQ Q62, then S-20 here | minimal snippet first |
| "Reduced motion - what exactly?" | R-DSN-38, then 10.1 here | rule then equivalences |
| "Is this animation decoration?" | anti-default F7; R-DSN-35 | the fingerprint and the rule |
| "Our list animation janks" | This file, 5.6 (measurement gate) | fix order matters |
| "Undo for our editor?" | This file, section 8 | architecture, not snippet |
| "Dark mode and motion together?" | critique library C-10; tokens.md | worked example |
| "A stakeholder loves the marquee" | critique library C-12, pushback section | precedent with evidence |
| "How do we test interrupts?" | This file, 13.8 | the mash test protocol |
| "What VT pitfalls exist?" | This file, 11.5 | the pitfalls table |

The routing table's purpose: the corpus answers each question in one place, and every other place links rather than paraphrases. Paraphrase is how documentation drifts.

### Appendix F: pairing with the critique case library

The cases give this file its failure evidence; this file gives the cases their fix mechanics. The working pairs:

| Case | Its motion/interaction defects | This file's fix |
|---|---|---|
| C-02 (dashboard) | numbers that jitter, no refresh honesty, dead-end drills | 5.5 persistence, tabular figures, 3.4 staleness handling |
| C-03 (checkout) | error wall, double submit, hidden summary | 3.2 band 2 contract, 7.4 pending, STATE-14 |
| C-06 (admin table) | blank-body lie, bulk delete without undo | 5.5 states, 8.3 toast undo, 13.2 |
| C-08 (auth) | focus never moves on error | 6.1 movement 1, S-05, S-06 |
| C-09 (marketing) | stagger everything, count-ups, infinite loop | S-13 vs S-14, S-32, S-40 |
| C-10 (dark mode) | count-up frozen by the global override | 10.2 step 3 (JS paths need explicit branches) |
| C-11 (form) | shake instead of location, tooltip-only hints | 6.1, 13.9 STATE-09 row |
| C-12 (hero) | five simultaneous animations, focus-stealing banner | 4.1 budget, 13.6 worksheet, 9.3 |

When extending either file, check the pairing stays bidirectional: a new section here should be reachable from the case it fixes, and a new case should cite the sections that supply its fixes.

### Appendix G: the micro-detail checklist

Section 14 of the entry point names micro-details; this is the motion-and-interaction slice of that list, as a passable checklist.

```text
[ ] ::selection styled with token colors (readable in both themes)
[ ] caret-color set (matches --ink, not the browser default)
[ ] accent-color set on native checkboxes/radios/range
[ ] ::placeholder legible (>= 3:1) and never carrying requiredness
[ ] :active press state tuned (scale + color-mix), on every custom control
[ ] -webkit-tap-highlight-color transparent WITH a real press replacement
[ ] scroll-margin-top under every sticky layer; scroll-padding on containers
[ ] scroll-snap only where units fit; proximity, not mandatory
[ ] focus ring: :focus-visible, token-colored, offset, radius: inherit
[ ] custom scrollbar (if any) subtle and theme-aware, or left native
[ ] overscroll-behavior considered on modals (contain scroll bleed)
[ ] text selection during drag does not fight the gesture (user-select: none
    on the drag surface only, restored after)
[ ] touch-action stated per surface, never global
[ ] the mash test: rapid toggling leaves no stuck state
[ ] theme swap is instant; no per-element transition races
```

None of these is large; together they are the difference users call "solid". They are also the cheapest findings to fix in any audit - which is why they close this appendix rather than opening the file.

### Appendix H: review questions for motion-heavy surfaces

For reviewers staring at a choreographed surface and unsure where to begin, the eight questions that surface most defects:

1. **What is the one orchestrated moment here?** If the answer is a list, there is no answer (R-DSN-36).
2. **What happens if the user taps twice, fast?** The mash test (13.8); stuck states are state-living-in-animation defects.
3. **What does the reduced-motion path show at each animated moment?** The parity walk (10.2); frozen meaning is the standard failure.
4. **Which band is each async action in, and does its treatment match?** The ladder (section 3); spinners in band 2 and optimism in band 3 are the classic swaps.
5. **What carries the information if the motion is removed?** If nothing, the motion is the message - redesign the message.
6. **Where does focus start, move, and return?** The four movements (6.1); `body` as a focus destination is always a defect.
7. **What does the 95th-percentile device see during the entrance?** Frame drops from layout-property animation (2.4 audit, 5.6 gate).
8. **Is anything looping, and does it stop?** The 5-second rule (WCAG 2.2.2); S-40 is the tell.

Eight questions, thirty minutes, most of the findings. The rest of this file exists to answer them well.

### Appendix I: the perception notes behind the bands

The timing bands are conventions with research lineages, and this file should say which is which - the same honesty the law files apply to UX "laws".

- **The 100ms instant line** descends from classical perception research on perceived instantaneity (events under ~100ms are experienced as immediate). Treat it as a floor to aim under, not a measured cliff: the difference between 80ms and 140ms is felt, the difference between 40ms and 80ms mostly is not.
- **The 400ms Doherty Threshold** comes from system-response studies (Doherty and colleagues, late 1970s) reporting productivity and engagement gains when response stays under ~400ms. The modern reading: the threshold is about *acknowledgment*, not completion - which is exactly how section 3's band 2 uses it (state change visible immediately, resolution may take longer).
- **The 1s and 10s lines** are the classic Nielsen-era waiting-time conventions (1s keeps flow; 10s demands attention management). They are conventions, not measurements, and the corpus holds them because they map cleanly onto state obligations - the ladder's value is the state contract per band, not the exact milliseconds.
- **The 5-second loop rule** is WCAG 2.2.2 (pause, stop, hide) - the one timing in this appendix that is a compliance requirement, not a convention.
- **Duration taste** (80/140/220/400) is craft convention informed by platform defaults, not research output. Teams may retune the numbers; what they may not do is skip writing them down.

The general honesty rule, matching the law files' stance: when a finding cites a band, cite the band's *obligation* (what state must exist), not the millisecond as if it were measured truth. The state contract is the defensible claim; the number is the implementation.

### Appendix J: three before/after transformations

Concrete transformations showing the decision sequence - what was cut, what was kept, and why. The format is the one to use in review documents.

**J.1 - The card grid reveal.**

```text
Before:  12 feature cards, each fade-slide-up with calc(var(--i) * 90ms) delay,
         scroll-triggered per section; total motion: 12 entrances, ~2.4s window.
Diagnosis: R-DSN-36 violation (per-section effects), budget spent 12 times,
         reduced-motion path left cards at opacity 0 until scrolled (JS gate bug).
After:   cards render statically; the page's one moment is the hero entrance;
         a single IntersectionObserver adds "is-in" to the one data-strip section
         that demonstrates the product (the reveal carries meaning there).
Cut:     11 of 12 entrances, all delays over 140ms, the shimmer loop on the strip.
Kept:    press states, hover elevations, focus rings - the feedback layer.
```

Why the cut order: budget violations first (the staggering), then parity failures (the JS gate), then loops (the shimmer). The reveal survived because it has an information job: it marks the section where the product demonstrates itself.

**J.2 - The delete flow.**

```text
Before:  click Delete -> confirm() dialog -> spinner 1.8s -> alert("Deleted").
Diagnosis: band 2 operation treated as band 3 (spinner for a 2s op), browser
         dialogs (unstylable, focus-stealing, not tokenized), alert() as status.
After:   optimistic removal + measured collapse (S-18); undo toast (8.3) with
         8s window; failure rolls back instantly with reason + Retry (7.3);
         server uses idempotency key so Retry never double-deletes.
Kept:    a typed-confirmation dialog ONLY for the bulk variant (count >= 10),
         because the blast radius there exceeds what an undo window should carry.
```

Why the asymmetric confirmation: single delete is undoable (optimism correct); bulk delete of shared data is band 3 with real consequence (pending + explicit confirm correct). Same action, different bands, because consequence differs - the ladder applied, not memorized.

**J.3 - The editor history.**

```text
Before:  undo = document snapshots every 400ms during typing; redo broken;
         undo restores scroll position; coalescing absent (one undo per char).
Diagnosis: snapshot history (8.1 fallback misused as primary), view state
         inside command state, no coalescing policy (8.2).
After:   command-based history with labels; text coalesces at 700ms gap and
         word boundaries; structural edits never coalesce; undo moves focus to
         the affected range but never scroll; memory cap 50 commands; redo
         branch dies on new edits; Edit-menu shows next-command labels.
Result metrics to watch: undos-per-correction (target: 1-2), accidental-undo
         reports (target: zero), history memory (bounded).
```

Why snapshots failed: a 400ms snapshot cadence means undo granularity is arbitrary - sometimes a character, sometimes a paragraph - and the user cannot form a model of what undo will do. Commands with coalescing make undo *predictable*, which is the entire usability claim of undo.

### Appendix K: adoption plan for an existing product

A four-week plan for retrofitting this system onto a shipped product, ordered so each week's work makes the next cheaper:

- **Week 1 - Write the tokens.** Ship the block from section 2.1 with the product's tuned values; grep for literal durations and easings; convert the top 20 occurrences. Do not redesign any motion yet - just make the system exist.
- **Week 2 - Fix the parity debt.** Run the 10.2 audit on the five highest-traffic screens; fix every frozen-meaning failure (they are usually small: a status text, a branch in JS). This week buys the accessibility story before any aesthetics.
- **Week 3 - Fix the band debt.** Apply 13.2 to the top ten async operations: move irreversible optimism back to pending, add pending treatments to naked awaits, add cancel and units to band-3 operations. These are behavior fixes, not styling.
- **Week 4 - Spend the budget.** For each major view, fill the 13.6 worksheet: cut decorative motion, keep or build the one orchestrated moment, run the mash test. This is the week the product starts to feel engineered.

The plan's ordering is the point: tokens before parity before behavior before aesthetics. Each layer depends on the previous one existing, and reversing the order produces pretty motion on dishonest state.

### Appendix L: provenance note

The techniques in this file are the corpus's synthesis of standard practice: the FLIP technique (originated in browser-animation practice and now formalized in the View Transitions API), the command-pattern history model (standard editor architecture), the feedback bands (Nielsen-era conventions plus the Doherty line), and the pointer contracts (platform HIG and Material guidance, condensed). Where this file states numbers - 45ms stagger, 80ms press, 8-second undo window - they are craft conventions of this corpus, chosen to be defensible defaults, and tuned per product by the token system. Nothing here requires a specific framework; the JS snippets are deliberately framework-free so they translate, and the CSS is deliberately token-based so it survives the next palette change.

The file is done when its checklist appendix passes on the surface you are building. Everything before the checklists is reasoning; the checklists are the deliverable.

### Appendix M: motion notes by component family

Per-family notes for the components that generate most motion decisions. Each entry: the sanctioned motion, the forbidden motion, and the one subtlety that is usually missed.

**Buttons.** Sanctioned: press scale at `--dur-0`, pending state (S-07), success swap for one-shot actions. Forbidden: pulsing primary buttons (begging for attention), size-animating labels. Missed subtlety: the pending state must lock the geometry - a shrinking label shifts layout and can move the button out from under the user's finger mid-click.

**Modals and dialogs.** Sanctioned: scale/fade in from the trigger at `--dur-2`, instant close, native `<dialog>` semantics. Forbidden: slide-in from the wrong side, closing animations that delay the state. Missed subtlety: the overlay fade and the panel transition are two different animations with one budget - the panel leads, the overlay follows; animating them identically reads as one flat fade.

**Tabs.** Sanctioned: the underline morph (S-31) or an instant switch; panel content cross-fades at `--dur-1` if at all. Forbidden: sliding whole panels (the page jumps under the user's reading position). Missed subtlety: tab panels that preserve scroll positions per tab need the panel swap to be instant - a cross-fade over reflowing content is a guaranteed layout shift.

**Toasts.** Sanctioned: in-place appearance (no slide), polite live region, auto-dismiss only for acknowledgments (S-34). Forbidden: bottom-corner slides that move the eye, stacking with animation cascades. Missed subtlety: a toast's width should be capped and its action button keyboard-reachable - a toast is a status region that happens to be visible, not a modal.

**Tables and data grids.** Sanctioned: row pending treatments, measured collapse on delete, FLIP/VT for reorder, instant filter updates. Forbidden: animated column resizes (layout property), animated row height on hover. Missed subtlety: sticky headers + row animations interact - a collapsed row under a sticky header can leave the viewport math inconsistent; test the collapse with the header stuck.

**Charts.** Sanctioned: instant render on data update; axis transitions only when the data window changes meaningfully. Forbidden: count-ups on every refresh (S-32), animated series color transitions per frame. Missed subtlety: chart animation libraries default to 1s+ easings - override them to the token durations or disable them; a dashboard is a band-1 surface.

**Drawers and side panels.** Sanctioned: translate at `--dur-2`, `pointer-events: none` when closed (the FAQ's Q68 rule), focus trap while open, focus return on close. Forbidden: drawers that animate `width` (layout), body scroll-lock as a side effect of opening. Missed subtlety: an open drawer must survive a window resize and an orientation change - the transition property on the base state retargets; a keyframe-driven slide does not.

**Command palettes and autocomplete.** Sanctioned: instant list updates (the user is typing - band 1), selection highlight moves instantly, open/close at `--dur-1`. Forbidden: animated filtering, staggered results. Missed subtlety: the selected item must scroll into view via `scroll-margin`/`scrollIntoView({ block: "nearest" })` - not centered, which yanks the user's context.

**Menus and popovers.** Sanctioned: instant or `--dur-1` fade/scale, anchor-positioned (native `popover` or an anchor API), close on outside pointerdown with focus return. Forbidden: delay before open (hover-intent timeouts belong to a bygone pointer), animated repositioning while scrolling. Missed subtlety: a submenu must not require a diagonal hover journey across the gap - either the gap is zero, or the close is delayed by ~150ms with intent forgiveness; keyboard users get the same forgiveness via arrow-key navigation.

**Carousels and rails.** Sanctioned: native scroll (S-39), visible cut-off as continuity cue, buttons for non-gesture access. Forbidden: autoplay, mandatory snap on partial units, swipe-only access. Missed subtlety: scroll-snap on a rail should align to the *start* of items in reading direction - `scroll-snap-align: start` with `scroll-padding-inline-start` matching the container inset, or the first visible item hangs half-cut in RTL.

**Inline editable text.** Sanctioned: click-to-edit swaps the view for a field with focus placed at the interaction point; save on Enter/blur with a pending treatment; Esc cancels. Forbidden: contenteditable-that-looks-static (the affordance lie), auto-growing fields that shift the page while typing. Missed subtlety: the static view and the editing view must occupy identical geometry - a 1px height difference between the two states is visible in text-heavy pages and reads as flicker.

### Appendix N: the self-review pass for this file's consumers

The final sixty seconds before shipping a motion-bearing surface, adapted from the entry point's self-review:

1. **List the three weakest motion decisions on the surface.** Fix the top one; the other two get findings with citations.
2. **Play the whole surface's motion in your head at 1x speed.** Any moment you cannot narrate ("this moves because...") is decoration; cut it.
3. **Ask what a stranger would think the interface is selling.** If the answer is "animation skill" rather than the product, the budget was spent on the surface instead of for it.
4. **State what you did not verify** - real devices, screen readers, slow networks, RTL, the paused-tab `transitionend` edge. The unverified list is honest shipping.
5. **Check the checklists**: Appendix G (micro-details), 13.6 (budget worksheet), 10.2 (parity). All pass, or the findings are written.

A surface that passes this pass and the audit checklist of the entry point is done. If it does not feel finished, the missing thing is almost never another animation - it is the one piece of information the motion was standing in for.

### Appendix O: conflicts within motion craft

Four recurring tensions inside this file's own guidance, resolved the way the conflict manual resolves law-vs-law tensions: name the tension, state the context that decides, give the resolution move.

**O.1 - Continuity vs simplicity (the morph question).** View Transitions and FLIP buy spatial continuity; every named element adds snapshot cost, naming discipline burden, and one more thing that can abort. Resolution: continuity is worth paying for when the user must *track an object* across a change (card to detail, row to panel); simplicity wins when the change is a context switch the user conceptualizes as a jump (route to settings). The test: would a user describe the change as "this thing opened" (morph) or "I went somewhere" (cut)?

**O.2 - Optimism vs honesty.** Section 7's optimism rule and section 3's honesty rule can collide: the fastest feedback is a checkmark the server has not earned. Resolution: the pending representation is the reconciliation point - optimism may promise *intent was registered* (the item appears, dimmed), never *outcome* (a checkmark). The checkmark is the server's word, delivered in the response. If the design cannot distinguish registered-intent from outcome visually, the operation is not optimistic; it is premature.

**O.3 - Consistency vs context.** The token system demands uniform durations; context (frequency, consequence, platform) demands variation. Resolution: variation happens at the derivation-rule level (2.2) - written, named, shared - never at the component level. A component that needs 300ms for an element transition writes the derivation in its spec ("size rule: full sheet, top of band") and consumes the closest token; if no token fits, the derivation rules get a new row, not a literal.

**O.4 - Choreography vs interruptibility.** The richest entrances (keyframed, springy, sequenced) are the hardest to interrupt gracefully; the interrupt rule demands base-state transitions. Resolution: choreography earns interruption-safety by construction - class-toggle transitions with delays (S-13), not keyframe sequences - and anything that cannot be made interruptible must be non-retriggerable (one-shot, unobserve-after-fire, S-15) and under the reduced-motion branch. If it fails both, it does not ship.

### Appendix P: where to start on a legacy surface

For the surface with ten years of accumulated motion decisions and no system:

1. **Inventory without judging.** List every transition and animation with its trigger and duration. The list itself is diagnostic: over twenty distinct durations, or any `transition: all`, and the surface has no system.
2. **Fix parity first.** The reduced-motion walk (10.2) on the primary flow. Parity failures are defects, not style; they are also the smallest fixes.
3. **Delete loops.** Every `infinite` that is not a progress indicator goes. This is the highest-confidence, lowest-argument deletion in motion work.
4. **Tokenize the survivors.** Map every remaining duration to the nearest token; note the outliers in the derivation rules rather than adding tokens.
5. **Design the one moment.** Pick the surface's single most-viewed entrance and score it (4.1). Everything else renders statically.
6. **Write the contract.** Appendix D for the three most complex components. The next person inherits the decisions instead of the artifacts.

The plan fits in two focused days for a mid-sized surface, and step 2 alone usually changes user-perceived quality more than any visual redesign of motion would.

### Appendix Q: snippet index

The forty snippets by concern, for lookup:

| Concern | Snippets |
|---|---|
| Press and feedback | S-01, S-35, S-36 |
| Transition hygiene | S-02, S-30 |
| Hover and reveal | S-03, S-27, S-39 |
| Focus management | S-04, S-05, S-06 |
| Pending and status | S-07, S-08, S-09, S-10, S-11, S-12, S-38 |
| Entrances and reveals | S-13, S-14, S-15, S-16, S-17 |
| Lists | S-18, S-19, S-20, S-21, S-22 |
| Scroll | S-23, S-24 |
| Touch and gestures | S-25, S-26, S-33, S-37 |
| Reduced motion | S-28, S-29 |
| Status and loops | S-32, S-34, S-40 |
| View Transitions | S-31 |

### Final note

This file's promise is narrow: interaction and motion craft, from token to gesture, with the state layer underneath kept honest. The entry point keeps the law, the FAQ keeps the quick answers, the catalog keeps the rules, and the case library keeps the evidence. What this file adds is the connective craft - the derivation rules, the decision tables, the scores, the contracts, and the forty snippets - so that a team can stop re-deciding motion per feature and start inheriting it, the way it inherits its type scale and its spacing. When the surface finally feels engineered rather than decorated, it is because the decisions were made once, written down, and honored by every component that followed.

### Appendix R: one component, specified end to end

A worked example of everything above applied to the smallest mutation in any product - the star toggle - because a component that is fully specified in 60 lines teaches the contract better than a chapter of principles.

```text
Component: StarToggle (favorite an item)

Identity:  native <button aria-pressed>, no ARIA pattern needed
Bands:     the toggle mutation is band 2 (acknowledged), optimistic allowed
           per 13.2 row 1 (reversible, <500ms, no conflict risk)

States:
  default        outline star, --line color, 32px visual
  hover          gated by (hover: hover); color to --ink at --dur-1
  focus-visible  ring token, offset 2px, radius inherit
  active         scale .97 at --dur-0; fill flips at pointerup (commit)
  disabled       60% opacity, cursor default, title explains why
  loading        not used (optimistic; see below)
  empty/error    failure: revert fill + toast "Could not star - {reason}. Retry"
  success        filled star in --accent + one polite announcement

Motion:
  durations    press --dur-0, fill/hover --dur-1; nothing else moves
  easings      --ease-out only; no overshoot (a star is not a switch)
  loops        none
  reduced      no motion carries meaning here; global override suffices;
               fill state change is instant and is the full information

Latency:
  optimistic   yes. Pending representation: filled at 85% opacity (visible
               on inspection, invisible in flow). Rollback: instant revert,
               toast with reason + Retry (7.3). Idempotency key on the PUT.
               Conflict: server response wins; optimistic flag dropped.
  undo         no (toggling back is the undo)

Pointer:
  targets      32px visual + ::before slop inset -6px = 44px effective
  gestures     none (click/tap only); keyboard: Space/Enter native
  capture      not needed (no drag)

Checks:
  [ ] mash test: rapid toggling retargets fill transition cleanly
  [ ] reduced walk: fill change announces; no motion-only meaning
  [ ] 200% zoom: ring unobscured (no sticky layers above)
  [ ] RTL: no directional motion to flip
```

The whole contract in sixty lines, and every line cites a section of this file. Note what the component does *not* have: no scale-bounce on star (overshoot is for switches), no flying star to a header counter (that is a cart, not a favorite), no celebratory pulse on success (status is the fill itself). The restraint is the spec.

### Appendix S: reviewing the reviewers

For the person who audits other people's critiques of motion-bearing surfaces, the five checks that catch weak critique work:

1. **Findings cite bands, not vibes.** "This spinner sits in band 2 but the operation is band 3" is a finding; "the loading feels slow" is a mood.
2. **The parity walk happened.** A critique without a reduced-motion pass on a motion-heavy surface is incomplete; send it back.
3. **The budget worksheet was filled.** If the "one orchestrated moment" line is blank, the reviewer did not run the CRITIQUE step.
4. **Quick wins are separated from the ranking.** Mixed lists mean the severity scale was not applied (critique library, section 2).
5. **Something was praised honestly.** A critique with an empty "what works" section was written before the surface was understood.

A critique that passes these five is worth the team's hour; one that fails them costs the team the hour and the trust.

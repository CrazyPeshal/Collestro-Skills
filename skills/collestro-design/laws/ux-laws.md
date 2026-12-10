# UX Laws — Field Reference

Part of `collestro-design`. Read this when a design decision needs a principled justification, or when reviewing an interface against known human-factors results.

**Honesty note.** Many "UX laws" are heuristics derived from experiments with narrow conditions. Each entry states the origin and, where relevant, how well the original finding holds up. Treat laws as lenses that generate hypotheses to test, not as proofs.

## Table of contents

1. [How to use a law](#how-to-use-a-law)
2. [Jakob's Law](#jakobs-law)
3. [Fitts's Law](#fittss-law)
4. [Hick's Law](#hicks-law)
5. [Miller's Law](#millers-law)
6. [Postel's Law](#postels-law)
7. [Tesler's Law](#teslers-law)
8. [Doherty Threshold](#doherty-threshold)
9. [Law of Proximity](#law-of-proximity)
10. [Law of Similarity](#law-of-similarity)
11. [Law of Common Region](#law-of-common-region)
12. [Law of Prägnanz](#law-of-prägnanz)
13. [Von Restorff Effect](#von-restorff-effect)
14. [Serial Position Effect](#serial-position-effect)
15. [Peak-End Rule](#peak-end-rule)
16. [Zeigarnik Effect](#zeigarnik-effect)
17. [Aesthetic-Usability Effect](#aesthetic-usability-effect)
18. [Pareto Principle](#pareto-principle)
19. [Parkinson's Law](#parkinsons-law)
20. [Goal-Gradient Effect](#goal-gradient-effect)
21. [Cognitive Load](#cognitive-load)
22. [Occam's Razor](#occams-razor)
23. [Choice Overload](#choice-overload)
24. [Mental Model](#mental-model)
25. [Selective Attention](#selective-attention)
26. [Conflicts between laws](#conflicts-between-laws)
27. [Law-to-checklist map](#law-to-checklist-map)

---

## How to use a law

1. Name the decision (e.g. "where does the primary action go?").
2. Pick the one or two laws that bear on it. More than two usually means the decision is under-specified.
3. State the prediction the law makes ("a larger, nearer target will be hit faster").
4. Design the smallest test of the prediction (a click test, a five-second test, a task-completion timing).
5. Record the result. If the test contradicts the law, trust the test and note the context.

Every entry below uses the same fields: **Definition, Origin, Why it works, Apply, Good example, Anti-example, Edge cases, Common mistakes, Verify.**

---

## Jakob's Law

**Definition.** Users spend most of their time on *other* products, so they expect yours to work like those.

**Origin.** Jakob Nielsen (Nielsen Norman Group). Stated as a formulation of the consistency heuristic.

**Why it works.** People transfer mental models from familiar products. A familiar pattern costs no learning; a novel one costs attention that is no longer available for the task.

**Apply.**
- Put the logo top-left linking home, search top or top-right, cart/account top-right, for web commerce.
- Use platform-native controls (date pickers, share sheets, back gestures) before custom ones.
- When you must break a convention, break it in one place, label it, and keep everything around it conventional.
- When redesigning, ship changes gradually or offer an opt-in preview; users who have habituated to a layout pay a re-learning cost.

**Good example.** A checkout that uses the standard order: contact → shipping → payment → review, with a persistent order summary.

**Anti-example.** A bank app that replaces the standard tab bar with a radial menu "for delight". Task success drops because every task begins with finding the menu.

**Edge cases.** Conventions differ by platform and region (iOS back-swipe vs Android system back; RTL layouts mirror). "Other products" means the *user's* other products: internal tools are compared with the user's other internal tools.

**Common mistakes.**
- Treating the law as "never innovate". The law says innovation has a cost that must be paid back.
- Copying a competitor's pattern without checking it is actually conventional rather than one company's idiosyncrasy.

**Verify.** First-click test on the nav; ask five users where they would look for X before showing the design.

---

## Fitts's Law

**Definition.** The time to acquire a target is a function of the distance to it and its size. Commonly written MT = a + b·log₂(D/W + 1) (Shannon formulation), where D is distance and W is target width along the movement axis.

**Origin.** Paul Fitts, 1954, psychomotor experiments on tapping tasks. Later adapted to pointing devices (MacKenzie).

**Why it works.** Aimed movement has a fast ballistic phase and a slow corrective phase. Bigger, closer targets need less correction.

**Apply.**
- Make frequent and primary actions large and near the current focus of attention.
- Minimum touch target 24×24 CSS px (WCAG 2.2 SC 2.5.8, AA); aim for 44×44 pt (Apple) or 48×48 dp (Material) on touch.
- Screen edges and corners are "infinite" targets for a mouse (the cursor stops), which is why docks and menu bars live there on desktop.
- Separate destructive actions from frequent ones with distance and spacing, not just colour.
- Extend hit areas with padding or pseudo-elements without changing the visual size.

**Good example.** A bottom-anchored primary button on a phone, reachable by thumb, with 16 px of safe space around it.

**Anti-example.** A "Delete account" button placed directly under "Save" with the same size and 4 px gap.

**Edge cases.** On touch, accuracy is limited by finger contact area, so size matters more than distance. Motor impairments, tremor, and one-handed use all shift the effective W. Fitts's law does not model decision time; see Hick.

**Common mistakes.**
- Shrinking icon buttons to 16 px "for density".
- Applying edge-infinity reasoning to touch screens, where there is no cursor to stop.

**Verify.** Measure tap error rate on a real device; check minimum target size with an automated audit plus manual check of icon-only controls.

---

## Hick's Law

**Definition.** Decision time grows with the number and complexity of choices. Hick–Hyman form: RT = a + b·log₂(n + 1), for n equally likely alternatives.

**Origin.** William Edmund Hick and Ray Hyman, 1952, choice-reaction-time experiments.

**Why it works.** Choosing involves binary-like elimination; each doubling of options adds a roughly constant increment.

**Apply.**
- Reduce simultaneous options at a decision point; use progressive disclosure for the rest.
- Chunk and categorise; a categorised menu of 30 can be faster than a flat list of 10 if categories are meaningful.
- Highlight a recommended default.
- Do not reduce options by hiding what the user needs; remove what they do not.

**Good example.** A settings screen with five grouped sections, each opening to its own page.

**Anti-example.** A pricing page with seven plans, three billing cycles and a feature matrix of 60 rows on one screen.

**Edge cases.** The log relationship applies to unpracticed choices among arbitrary options. For practiced experts with a stable layout (a power user in a code editor), spatial memory dominates and the law is a weak predictor. Familiar, ordered options (alphabetical lists) can be scanned rather than deliberated over.

**Common mistakes.**
- Interpreting it as "fewer is always better", which produces hidden, hard-to-find features.
- Using it to justify a wizard when a single page with sensible defaults is faster.

**Verify.** Time-to-first-selection and error rate with the full vs reduced set, tested with representative users.

---

## Miller's Law

**Definition.** Short-term (working) memory holds a limited number of chunks. Popularised as "seven, plus or minus two".

**Origin.** George A. Miller, 1956, "The Magical Number Seven, Plus or Minus Two". Later work (Cowan, 2001) argues the capacity for unrelated chunks is closer to four.

**Why it works.** Working memory is a bottleneck. Grouping items into meaningful chunks increases how much a person can hold.

**Apply.**
- Chunk long identifiers: phone numbers, card numbers, codes (4-4-4-4).
- Do not make users remember information across screens; show it where it is needed.
- Use recognition over recall: show options, recents, and autofill.

**Good example.** A card-number field that auto-groups digits and shows the card brand.

**Anti-example.** A multi-step form that asks the user to recall an order number printed on a previous email.

**Edge cases.** The number is *not* a limit on navigation items or list lengths. A menu of twelve scannable items is fine; scanning is recognition, not recall. The "7±2" figure is often misapplied for that reason.

**Common mistakes.** Capping every list at seven. Citing the 1956 paper without noting the later revision.

**Verify.** Check each step for information the user must carry; if present, bring it into view.

---

## Postel's Law

**Definition.** Be conservative in what you send and liberal in what you accept.

**Origin.** Jon Postel, in early TCP specifications (RFC 761, 1980); the "robustness principle".

**Why it works.** Independent systems evolve at different times; tolerating imprecise input keeps them interoperating. In interfaces, tolerant input reduces friction.

**Apply.**
- Accept phone numbers and dates in many formats and normalise them; show the normalised value back.
- Trim whitespace, ignore case where it does not matter, accept pasted values with separators.
- Emit strict, well-formed output (APIs, files, emails).
- Give input affordances (correct `type`, `inputmode`, `autocomplete`) so tolerance is rarely needed.

**Good example.** A search field that tolerates typos and returns "Did you mean…".

**Anti-example.** A form rejecting "+1 (555) 010-0100" because the developer expected digits only.

**Edge cases.** In security-sensitive parsing, liberal acceptance causes vulnerabilities (request smuggling, ambiguous parsers). Modern protocol guidance (e.g. IETF discussion on the "harmful" robustness principle) argues for strictness at security boundaries. Be liberal in *format*, strict in *validity and authorization*.

**Common mistakes.** Silently coercing input into a different meaning (e.g. treating "03/04" as March or April without confirming locale). Accepting hostile input as "liberal".

**Verify.** Test with paste, autofill, IME input, and locale variants; confirm server-side validation is strict.

---

## Tesler's Law

**Definition.** Every system has an irreducible amount of complexity; it can only be moved, not removed. (Law of Conservation of Complexity.)

**Origin.** Larry Tesler, Xerox PARC, mid-1980s.

**Why it works.** A task has intrinsic steps and decisions. Hiding them in one place exposes them in another.

**Apply.**
- Decide who should absorb complexity: usually the system or the team, not the user, when users are many and the team is few.
- Use defaults, detection, and inference to take decisions off the user.
- Keep an override for expert cases.

**Good example.** An address form that autocompletes from a postal database, absorbing the complexity of formats worldwide.

**Anti-example.** Asking users to choose a "tax jurisdiction code" because the backend could not infer it.

**Edge cases.** Sometimes the user must hold the complexity (a pilot's checklist) because automation hides state that the user needs to supervise. Over-automation produces "automation surprise".

**Common mistakes.** Hiding complexity behind magic that fails opaquely. Moving complexity to documentation and calling it solved.

**Verify.** List the decisions a task requires; for each, record who makes it and whether the system could.

---

## Doherty Threshold

**Definition.** Productivity soars when computer and user interact at a pace (under about 400 ms) so that neither waits on the other.

**Origin.** Walter J. Doherty and Ahrvind J. Thadani, IBM Systems Journal, 1982 ("The economic value of rapid response time").

**Why it works.** Below the threshold the user stays in flow; above it, attention drifts and error rates rise.

**Apply.**
- Aim for response to input within ~100 ms to feel instant, under ~400 ms to preserve flow.
- Beyond 1 s show progress; beyond ~10 s show determinate progress and allow cancel.
- Use optimistic updates, skeletons that match layout, and prefetching.
- Animation can *mask* latency but must not add to it.

**Good example.** Toggling a favourite updates the icon immediately and reconciles with the server in the background, with rollback on failure.

**Anti-example.** A spinner overlay for a 200 ms request, which makes the interaction feel slower than a blank wait.

**Edge cases.** The 1982 study used mainframe terminals; the exact number is less important than the principle. Perceived performance can matter more than measured performance. Very fast responses to consequential actions can feel untrustworthy (a payment that completes with no feedback).

**Common mistakes.** Optimising the average while ignoring p95 on slow networks. Using spinners where a skeleton would preserve layout.

**Verify.** Measure Interaction to Next Paint (INP) and time to feedback on throttled networks and low-end devices.

---

## Law of Proximity

**Definition.** Objects near each other are perceived as a group.

**Origin.** Max Wertheimer and the Gestalt school, 1923.

**Why it works.** The visual system parses spatial clusters before reading content.

**Apply.**
- Space inside a group smaller than space between groups, by a clear ratio (roughly 1:2 or more).
- Place labels closer to their field than to the preceding field.
- Group related actions; separate destructive ones.

**Good example.** A form where each label sits 4 px above its input and 24 px below the previous input.

**Anti-example.** Equal 16 px spacing everywhere: labels float between fields and are misattributed.

**Edge cases.** Proximity can be overridden by stronger cues such as common region (a box) or connectedness (a line). In dense tables, row separation by tint substitutes for whitespace.

**Common mistakes.** Using borders to fix a spacing problem. Inconsistent spacing scales.

**Verify.** Blur or squint at the screen: are groups visible without reading?

---

## Law of Similarity

**Definition.** Elements that look alike are perceived as related.

**Origin.** Gestalt psychology (Wertheimer).

**Why it works.** Shared colour, shape, size, or texture suggests shared function or category.

**Apply.**
- Style all links alike and distinguish them from body text; style all primary buttons alike.
- Do not style non-interactive elements to look interactive.
- Use differences deliberately to signal different roles.

**Good example.** One consistent style for destructive actions (outlined red), used everywhere.

**Anti-example.** A heading styled like a button, a button styled like text; users hunt for what is clickable.

**Edge cases.** Colour similarity fails for colour-blind users; back it with shape, text, or icon.

**Common mistakes.** Using the accent colour for decoration, diluting its meaning as "action".

**Verify.** Grayscale screenshot test: can roles still be distinguished?

---

## Law of Common Region

**Definition.** Elements within the same bounded area are perceived as a group.

**Origin.** Stephen Palmer, 1992, extending Gestalt grouping principles.

**Why it works.** An enclosing boundary is a strong, immediate grouping cue.

**Apply.**
- Use cards, panels, or background tints to group related content when whitespace alone is not enough.
- Prefer one level of enclosure; nested boxes become noise.

**Good example.** A settings panel with a tinted surface for each section.

**Anti-example.** Cards inside cards inside cards, each with a border and shadow.

**Edge cases.** In dense UIs, a hairline or tint step is lighter than a box. A boundary implies belonging, so do not enclose unrelated items for visual symmetry.

**Common mistakes.** Boxing everything. Using boxes where spacing would do.

**Verify.** Remove the borders: does the grouping survive via spacing? If yes, the borders may be redundant.

---

## Law of Prägnanz

**Definition.** People interpret ambiguous or complex images in the simplest form possible. Also "law of good figure" or "simplicity".

**Origin.** Gestalt psychology; Kurt Koffka and colleagues.

**Why it works.** The perceptual system favours the interpretation requiring least cognitive effort.

**Apply.**
- Prefer simple, regular shapes and clear structure for icons and logos.
- Remove marks that do not carry information.
- Align to a grid so structure is read at once.

**Good example.** A pictogram reducing a calendar to a rectangle, a bar, and a grid of dots.

**Anti-example.** An illustration where overlapping translucent shapes can be read as three different objects.

**Edge cases.** Simplicity is judged by the viewer's expectations; what is simple for a domain expert may not be for a novice.

**Common mistakes.** Mistaking minimalism (fewer elements) for simplicity (easier interpretation).

**Verify.** Five-second test: what did participants say the screen is?

---

## Von Restorff Effect

**Definition.** When several similar objects are present, the one that differs is most likely to be remembered.

**Origin.** Hedwig von Restorff, 1933 (isolation effect).

**Why it works.** Distinctiveness captures attention and strengthens encoding.

**Apply.**
- Reserve a distinct treatment for the one thing that matters (primary action, current plan, critical alert).
- Keep everything else visually quiet.

**Good example.** A single filled button among outlined ones.

**Anti-example.** Five badges, three coloured banners, and a pulsing icon on the same screen.

**Edge cases.** Overuse destroys the effect. Distinctiveness without relevance attracts attention to the wrong thing (banner-like elements get ignored; see Selective Attention).

**Common mistakes.** Using colour alone, which fails for colour-blind users. Making "promoted" elements so loud they look like ads.

**Verify.** Eye-tracking or a first-click test: is the first click on the intended element?

---

## Serial Position Effect

**Definition.** People best remember the first and last items in a series.

**Origin.** Hermann Ebbinghaus's memory work; Murdock (1962) described primacy and recency in free recall.

**Why it works.** Early items get more rehearsal (primacy); late items are still in working memory (recency).

**Apply.**
- Place the most important navigation items at the beginning and end of a list or bar.
- Put key information at the start and end of content; put the least important in the middle.
- On a mobile tab bar, put the primary destination at an end, not the centre of five.

**Good example.** A tab bar with Home first and Account last, and lower-use items in between.

**Anti-example.** Hiding the "Save" action mid-way through a row of ten icons.

**Edge cases.** In scanning tasks (as opposed to recall), position effects differ: the top of a list gets more attention than the bottom. The effect applies mainly to remembering.

**Common mistakes.** Treating it as proof that the first and last items of any menu are always clicked most.

**Verify.** Compare click distribution across positions in analytics for the same items.

---

## Peak-End Rule

**Definition.** People judge an experience largely by its most intense moment (peak) and its end, not by the average.

**Origin.** Daniel Kahneman and Barbara Fredrickson, 1993; Redelmeier and Kahneman, 1996 (clinical procedures).

**Why it works.** Memory compresses episodes into salient moments; duration is under-weighted ("duration neglect").

**Apply.**
- Make the end of a flow rewarding and clear: confirmation, next steps, receipts.
- Find the worst moment (a failed payment, a long wait) and fix it first.
- Provide a good recovery from errors; the recovery is part of the peak.

**Good example.** A clear order confirmation with delivery date, a tracking link, and an easy way to change the order.

**Anti-example.** An onboarding that ends with an unexplained blank dashboard.

**Edge cases.** Ethically, do not engineer a pleasant ending to mask harm (hiding fees until the end). Peak-end describes recollection, not experience in the moment.

**Common mistakes.** Adding celebratory animation to an ending that has real problems.

**Verify.** Post-task interviews: what do users remember? Map their answer to the journey.

---

## Zeigarnik Effect

**Definition.** People remember uncompleted or interrupted tasks better than completed ones.

**Origin.** Bluma Zeigarnik, 1927. Replication of the memory effect is mixed; the practical use is as a prompt for progress indication.

**Why it works.** An open task keeps a cognitive "tension" or at least stays accessible.

**Apply.**
- Show progress and what remains (profile completeness, checklists, drafts).
- Save state so people can resume.
- Use sparingly for engagement; do not manufacture open loops.

**Good example.** A draft indicator and "Continue where you left off".

**Anti-example.** Persistent red notification badges for items the user cannot act on.

**Edge cases.** Lab results on the memory effect have not replicated reliably; do not cite the law as proof that users *will* return. Open loops can cause anxiety.

**Common mistakes.** Using it as a dark-pattern engine. Over-claiming the evidence.

**Verify.** Resume rates for interrupted flows with and without progress cues.

---

## Aesthetic-Usability Effect

**Definition.** Users often perceive aesthetically pleasing design as more usable.

**Origin.** Masaaki Kurosu and Kaori Kashimura, 1995 (ATM interface study, Hitachi); Tractinsky later replicated in different cultures.

**Why it works.** Positive affect increases tolerance and perceived quality.

**Apply.**
- Invest in visual polish; it buys patience with minor problems.
- Do not rely on it: a beautiful interface can still fail tasks, and the tolerance can hide usability problems from testing.

**Good example.** A refined, consistent interface whose usability tests show high success.

**Anti-example.** A stylish interface that testers say "looks great" but cannot complete checkout in.

**Edge cases.** Aesthetic effects can mask problems in user research; always measure task success, not preference.

**Common mistakes.** Using the effect to argue for decoration over function.

**Verify.** Measure success and time on task, not satisfaction alone.

---

## Pareto Principle

**Definition.** For many outcomes, roughly 80% of the effects come from 20% of the causes.

**Origin.** Vilfredo Pareto's observations on land ownership; Joseph Juran generalised it as the "vital few".

**Why it works.** Distributions in usage and defects are often heavy-tailed.

**Apply.**
- Design the primary path for the features that carry most usage; use analytics to find them.
- Fix the small set of defects causing most crashes first.
- Put infrequent options behind progressive disclosure.

**Good example.** A toolbar of the five most-used actions with an overflow menu for the rest.

**Anti-example.** Treating all 40 features as equal in the navigation.

**Edge cases.** The 80/20 split is a rough pattern, not a constant; it can be 90/10 or 60/40. The long tail can be strategically important (accessibility, enterprise features).

**Common mistakes.** Removing low-frequency but critical functions (account recovery, export). Using the ratio as a precise forecast.

**Verify.** Plot a usage distribution from real data before deciding.

---

## Parkinson's Law

**Definition.** Work expands to fill the time available.

**Origin.** C. Northcote Parkinson, *The Economist*, 1955.

**Why it works.** Without a boundary, tasks absorb slack.

**Apply.**
- Shorten forms and flows by setting time expectations ("about 2 minutes").
- Autofill and defaults let tasks finish earlier than the allowance.
- In process terms, timebox discovery and reviews.

**Good example.** A checkout that pre-fills from saved details so it takes under a minute.

**Anti-example.** A 12-step onboarding that gives no sense of length.

**Edge cases.** Applies to human pacing rather than to system performance. Deadlines that are too tight raise errors.

**Common mistakes.** Using false urgency (countdown timers) to exploit it.

**Verify.** Compare completion time and abandonment with and without time cues.

---

## Goal-Gradient Effect

**Definition.** The tendency to approach a goal increases with proximity to it.

**Origin.** Clark Hull, 1932 (rats approaching food); Kivetz, Urminsky and Zheng, 2006 (loyalty cards).

**Why it works.** Perceived progress raises motivation; the remaining effort feels smaller.

**Apply.**
- Show progress bars and steps remaining in multi-step tasks.
- Give a head start ("2 of 5 done" on first view) when real.
- Make early steps easy.

**Good example.** A profile-completion meter showing real, meaningful steps.

**Anti-example.** A fake progress bar that stalls at 99%.

**Edge cases.** Misleading progress erodes trust. Progress through a task of unknown length should not be shown as a percentage.

**Common mistakes.** Artificial "endowed progress" that the user has not earned.

**Verify.** Drop-off per step with and without progress display.

---

## Cognitive Load

**Definition.** The amount of mental effort used in working memory. Sweller distinguishes intrinsic (task difficulty), extraneous (poor presentation) and germane (schema-building) load.

**Origin.** John Sweller, 1988, Cognitive Load Theory (educational psychology).

**Why it works.** Working memory is limited; extraneous load competes with the task.

**Apply.**
- Remove extraneous load: decoration, unnecessary choices, inconsistent patterns.
- Break intrinsically complex tasks into manageable steps.
- Use familiar patterns, plain language, and visual hierarchy.
- Offload memory to the interface: show state, recents, previews.

**Good example.** A form that shows only the fields relevant to the selected option.

**Anti-example.** A dashboard with 30 widgets, each in its own colour scheme.

**Edge cases.** For experts, extra information at a glance can lower load by removing navigation. Load differs by user, context (stress, interruptions), and device.

**Common mistakes.** Equating "less on screen" with "less load" when it forces more navigation.

**Verify.** Think-aloud sessions; NASA-TLX or a single-item effort rating after tasks.

---

## Occam's Razor

**Definition.** Among competing explanations or solutions that fit equally well, prefer the one with the fewest assumptions.

**Origin.** Attributed to William of Ockham (14th century).

**Why it works.** Each added component adds failure modes and cost.

**Apply.**
- Choose the simplest design that satisfies the requirements.
- Question every element: what breaks if it is removed?
- In debugging, test the simplest hypothesis first, but still test.

**Good example.** Replacing a custom multi-select with a native `<select multiple>` plus checkboxes for the use case.

**Anti-example.** Building a configurable rules engine for a one-condition requirement.

**Edge cases.** The razor guides selection among *equally adequate* options; it does not license under-solving. Systems with real complexity need it.

**Common mistakes.** Using it to dismiss legitimate requirements. Mistaking familiarity for simplicity.

**Verify.** Ablation: remove an element; measure whether task success changes.

---

## Choice Overload

**Definition.** Too many options can reduce motivation to choose or satisfaction with the choice.

**Origin.** Sheena Iyengar and Mark Lepper, 2000 (jam study). A 2010 meta-analysis by Scheibehenne, Greifeneder and Todd found a mean effect near zero with large variation, so the effect depends on context.

**Why it works (when it does).** Comparison costs rise; regret and uncertainty increase, especially when options are similar and the user has no clear preference.

**Apply.**
- Offer filters, sorting, and recommendations for large sets.
- Provide a sensible default and "most popular" cues where honest.
- Reduce near-duplicate options.

**Good example.** A catalogue with faceted filters and a visible "recommended for you" row.

**Anti-example.** A wall of 60 identical plans with no way to compare.

**Edge cases.** Expertise and a clear goal reduce the effect; large assortments can *increase* satisfaction for people who know what they want.

**Common mistakes.** Quoting the jam study as settled. Cutting options that customers value.

**Verify.** A/B test assortment size with decision time and conversion.

---

## Mental Model

**Definition.** A user's compressed internal representation of how a system works.

**Origin.** Kenneth Craik, 1943; applied to design by Don Norman (*The Design of Everyday Things*), who separates the designer's conceptual model, the system image, and the user's model.

**Why it works.** People predict outcomes using their model. A mismatch causes errors.

**Apply.**
- Research the user's model with interviews and card sorts before choosing names and structure.
- Make the system image (labels, feedback, affordances) match the conceptual model.
- Use metaphors that fit and drop them where they mislead.

**Good example.** A "trash" with restore, matching how people treat discarding.

**Anti-example.** A "Save" that publishes to the world, because the team's model of drafts differs from the user's.

**Edge cases.** Models differ across user groups, and experts can hold wrong models with confidence. Skeuomorphic metaphors can limit modern capabilities.

**Common mistakes.** Designing around the implementation's structure (database tables) instead of the user's task.

**Verify.** Ask users to explain what will happen before they click; compare to actual behaviour.

---

## Selective Attention

**Definition.** People focus on stimuli relevant to their goals and filter out the rest.

**Origin.** Cognitive psychology; "inattentional blindness" demonstrated by Simons and Chabris (1999, the "invisible gorilla"); banner blindness reported by Benway and Lane (1998).

**Why it works.** Attention is scarce; goal-directed filtering is efficient.

**Apply.**
- Place important information where the task directs attention, in the content area, not in ad-like regions.
- Avoid styling real content like advertising.
- For critical alerts, use placement, timing, and interruption design (a modal, a live region) suited to severity.

**Good example.** An inline error beside the failed field and in a summary at the top, announced to screen readers.

**Anti-example.** An important notice in a thin coloured banner at the top, ignored as "ad chrome".

**Edge cases.** Salient changes (motion, sudden appearance) can capture attention regardless of goals, which is both useful and abusive.

**Common mistakes.** Assuming that "visible" means "seen".

**Verify.** Task-based tests where the key information is needed to succeed; check whether participants find it.

---

## Conflicts between laws

| Tension | Resolution |
|---|---|
| Jakob (conform) vs differentiation | Conform on structure and controls; differentiate on content, voice, and one signature element. |
| Hick (fewer choices) vs Fitts (bigger targets) | Fewer options allow larger targets; if both cannot be met, prefer fewer options on small screens. |
| Tesler (absorb complexity) vs Postel (be liberal) | Tolerate format, validate meaning; absorb ambiguity only when the system can resolve it correctly. |
| Von Restorff (one distinct thing) vs consistency | A single, well-defined exception to the system is the point of the effect; define it as a documented token (e.g. `--accent`). |
| Zeigarnik / Goal-Gradient vs ethics | Use progress cues for the user's goals; avoid manufactured urgency. |
| Aesthetic-usability vs evidence | Polish does not replace measured task success. |

## Law-to-checklist map

| Review question | Law |
|---|---|
| Does it behave like other products users know? | Jakob |
| Are frequent targets big and near? | Fitts |
| Is the decision set small or structured? | Hick, Choice Overload |
| Is anything the user must remember shown instead? | Miller, Cognitive Load |
| Does input tolerate real-world formats while validation stays strict? | Postel |
| Who absorbs the complexity? | Tesler |
| Is feedback within about 100 ms and flow preserved within about 400 ms? | Doherty |
| Do spacing, similarity, and regions express the real grouping? | Proximity, Similarity, Common Region |
| Is the one important thing distinct? | Von Restorff |
| Are key items at the start and end? | Serial Position |
| Is the worst moment fixed and the ending clear? | Peak-End |
| Is progress shown honestly? | Zeigarnik, Goal-Gradient |
| Has beauty been separated from measured usability? | Aesthetic-Usability |
| Are the vital few features prioritised? | Pareto |
| Does the user's mental model match the system image? | Mental Model |
| Will the user actually see the critical information? | Selective Attention |

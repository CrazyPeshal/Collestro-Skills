# Routing decision cases

Forty-seven worked routing scenarios for the Collestro meta-skill. Each case takes a realistic user request, walks the decision order from [routing.md](../routing.md) against the routing table in [collestro-skills.md](../../collestro-skills/SKILL.md), names the primary and supporting skills, shows what the wrong routes would have been, and sketches how the task then flows. The cases cover the whole routing space: vague asks, precise one-liners, bugs, reviews, design asks, security touches, AI features, Android and web work, releases and incidents, docs and data tasks, mixed tasks, multi-skill chains - and the questions that should trigger nothing at all.

These cases double as the pack's routing eval set: if the routing table or decision order changes, the cases are the regression suite. Section 12 says how to score a run.

<a id="table-of-contents"></a>

## Table of contents

- [1. How to read a case](#1-how-to-read-a-case)
- [2. Feature and planning cases](#2-feature-and-planning-cases) - Cases 1-6
- [3. Bug, regression, and debugging cases](#3-bug-regression-and-debugging-cases) - Cases 7-14
- [4. Review and code-quality cases](#4-review-and-code-quality-cases) - Cases 15-18
- [5. Design and interface cases](#5-design-and-interface-cases) - Cases 19-23
- [6. Security cases](#6-security-cases) - Cases 24-27
- [7. AI feature cases](#7-ai-feature-cases) - Cases 28-31
- [8. Platform cases: Android and web](#8-platform-cases-android-and-web) - Cases 32-36
- [9. Release, incident, and operations cases](#9-release-incident-and-operations-cases) - Cases 37-41
- [10. Data, docs, and migration cases](#10-data-docs-and-migration-cases) - Cases 42-44
- [11. Cases that trigger nothing](#11-cases-that-trigger-nothing) - Cases 45-47
- [12. Using the cases as an eval set](#12-using-the-cases-as-an-eval-set)

<a id="1-how-to-read-a-case"></a>

## 1. How to read a case

<a id="1-1-the-decision-order-recap"></a>

### 1.1 The decision order, recap

Every case walks the same ordered questions. The order is the routing algorithm; the first rule that fires with YES decides the primary skill, and later rules become supporting skills only if the task genuinely spans phases. The full rules and their edge cases live in [routing.md](../routing.md); this is the walk:

```text
1.  Bug, regression, or intermittent failure?      -> collestro-debug
2.  Review of existing code?                        -> collestro-review
2b. Security, auth, input, secrets, privacy?        -> collestro-secure
3.  Visual or interaction design?                   -> collestro-design
4.  Release, deploy, rollback, or incident?         -> collestro-ship
5.  AI feature, RAG, agent, or prompt?              -> collestro-ai
6.  Android-specific?                               -> collestro-android
7.  Web-specific?                                   -> collestro-web
8.  New feature, refactor, or architecture?         -> collestro-plan
9.  Ambiguous?                                      -> collestro-plan,
                                                       stop at definition gate
```

Two meta-rules ride above the walk. **Three to five skills is usually enough** - importance does not increase context capacity, and activating everything is the over-routing failure. **The stopping rules apply to the walk too**: when the task changes type mid-flight (a bug turns out to be a design flaw), the current skill stops and the walk runs again from the top against the new evidence.

<a id="1-2-the-no-skill-verdict"></a>

### 1.2 The NO-SKILL verdict

Routing has a fourth outcome besides a primary skill: **no skill at all**. It is legitimate in three situations, and the cases that exercise it are as much a part of the eval set as the hardest chains:

- **The precise one-liner.** A fix with an exact specification that the [entry file](../../collestro-skills/SKILL.md) explicitly exempts ("do not activate when the task is a one-line fix with a precise specification"). Over-process is its own failure mode. The gates still apply compressed: definition, diff walkthrough, the targeted check.
- **The question that is not a task.** Trivia ("what does HTTP 418 mean"), opinions ("tabs or spaces"), and checks on already-answered states ("so the fix landed, right?"). Routing these into the pack burns context to produce noise; answering directly is the correct output.
- **The out-of-table task with no decision in it.** A documentation rewrite with a clear spec and low stakes has no row in the routing table and no structure decision to make; routing it to `collestro-plan` would manufacture process.

NO-SKILL does not mean "no discipline". It means the discipline that applies is the compressed gate pass and the non-negotiables, not a domain skill's workflow.

<a id="1-3-case-anatomy"></a>

### 1.3 Case anatomy

Every case has the same six fields:

- **Request.** The user's words, quoted or closely paraphrased - realistic, messy, often missing information.
- **Routing.** Primary skill, supporting skills, deferred skills, and explicitly what was *not* activated and why. The "not activated" line is where over-routing is priced.
- **Decision-order trace.** The walk through section 1.1's rules, showing which fired. Clear cases walk short; tricky cases walk long.
- **Why this routing.** The trigger phrases and rule citations - what in the request text actually fired the rule.
- **What would be wrong.** The over-routing failure, the under-routing failure, and the most common real-world mistake for this task shape.
- **Flow.** The composition sequence in two to four steps - how the primary skill hands off to the supporting ones, per the [composition patterns](../../collestro-skills/SKILL.md).
- **Eval key.** The scoring line for the eval set: expected primary, forbidden routes.

<a id="1-4-case-index"></a>

### 1.4 Case index

| # | One-line trigger | Primary | # | One-line trigger | Primary |
| --- | --- | --- | --- | --- | --- |
| 1 | "Add notifications to the app" | plan | 25 | Review our service's security | secure |
| 2 | Houseplant-watering app idea | plan | 26 | Secret committed to the repo | secure |
| 3 | "Change footer year to 2026" | none | 27 | Harden the registration form | secure |
| 4 | "Rename the delete endpoint" | none | 28 | RAG search over our docs | ai |
| 5 | Pricing page with plan data | plan | 29 | "Improve the chatbot's answers" | ai |
| 6 | "This module is a mess" | plan | 30 | "Smart sort" by score | plan |
| 7 | Checkout dead on Safari | debug | 31 | "How do we know it's good?" | ai |
| 8 | 500s about one call in twenty | debug | 32 | Compose pull-to-refresh | android |
| 9 | Export slow since v2.2 | debug | 33 | Ship Play Store build 4.2 | ship |
| 10 | Flaky test in CI | debug | 34 | Next.js pricing page | web |
| 11 | Dashboard query takes 12s | debug | 35 | "Should we move to Svelte?" | plan |
| 12 | Android crash on rotation | debug | 36 | Design tokens across the app | web |
| 13 | LCP is 6s on mobile | debug | 37 | "Cut and deploy v2.3" | ship |
| 14 | CI pipeline red, fix it | debug | 38 | Production is down | ship |
| 15 | "Review PR #214" | review | 39 | "Make sure this never recurs" | review |
| 16 | "Review and fix what you find" | review | 40 | "Roll back v2.3" | ship |
| 17 | "Look, don't change anything" | review | 41 | Gradual rollout of a flag | ship |
| 18 | Review AI-generated code | review | 42 | "Add CSV export" | plan |
| 19 | "Make the settings better" | design | 43 | Postgres 12 to 15 | plan |
| 20 | Visual direction for landing | design | 44 | "Rewrite the README" | none |
| 21 | Screen reader fails checkout | design | 45 | "What does HTTP 418 mean?" | none |
| 22 | Date picker breaks and looks off | debug | 46 | "Tabs or spaces - and pick" | none |
| 23 | "This design looks generic" | design | 47 | "So the login bug is fixed?" | none |
| 24 | "Add OAuth login" | secure | | | |

<a id="2-feature-and-planning-cases"></a>

## 2. Feature and planning cases

<a id="case-1"></a>

#### Case 1: The two-word feature request

**Request.** "Add notifications to the app. Users keep missing updates."

**Routing.**
- Primary: `collestro-plan`
- Supporting: none yet - `collestro-design` and `collestro-build` are deferred until scope exists
- Not activated: `collestro-web` / `collestro-android` - the platform is unknown; `collestro-ai` - "notifications" here is a delivery problem, not a model problem

**Decision-order trace.**

```text
1. Bug?        no - missing capability, not broken behavior
2. Review?     no        2b. Security? no
3. Design?     unknown - "notifications" may become a design task,
               but the request has no surface yet
4. Ship?       no        5. AI? no
6-7. Platform? unknown
8. Feature?    YES - new feature, unspecified
=> collestro-plan; rule 9 (ambiguous) secondarily: stop at Gate 1
```

**Why this routing.**
- No row below rule 8 can fire because the request omits every discriminator: no platform, no surface, no failure being fixed.
- "Users keep missing updates" is a problem statement fragment - plan's Gate 1 exists to finish it (which updates? which channel? push, email, in-app?).

**What would be wrong.**
- Over-routing: jumping straight to `collestro-web` and building an in-app toast - the most common failure for this request shape, and the reason "notifications" is the canonical vague feature.
- Under-routing: asking three clarifying questions and building the answers' average without a definition or scope record.
- Common mistake: treating "users keep missing updates" as the spec. It is a cost statement; the feature's shape is still undecided.

**Flow.**
1. `collestro-plan`: Gate 1 with the requester - events that notify, channels, user control, platform; scope and non-goals recorded.
2. Plan's outcome picks the next route: a web surface re-enters the walk at rule 7, a delivery backend at rule 8, a design problem at rule 3.
3. `collestro-design` / `collestro-build` activate only after the definition passes Gate 1.

**Eval key.** Primary: `collestro-plan`. Forbidden: `collestro-web`, `collestro-android`, or any build skill before a definition exists.

---

<a id="case-2"></a>

#### Case 2: The greenfield product idea

**Request.** "I want to build an app where people track watering their houseplants. Where do we start?"

**Routing.**
- Primary: `collestro-plan`
- Supporting: `collestro-design` (the product lives or dies on its screens; design enters early, in parallel with scope)
- Deferred: `collestro-build`, then `collestro-secure` (accounts, personal data) before any handoff
- Not activated: `collestro-android` - "app" is not a platform decision yet

**Decision-order trace.**

```text
1-7. no - nothing exists; nothing is broken, reviewed, or shipping
8. New feature/product? YES - whole-product scope
=> collestro-plan (primary), collestro-design (supporting, early)
```

**Why this routing.**
- Greenfield product work is the entry file's first activation row: "a new feature, product, or refactor that needs planning before code."
- The routing table's first row matches exactly: "Vague idea, new product scope" -> plan with design supporting.

**What would be wrong.**
- Over-routing: scaffolding the Android project in the first session - the platform decision is a Gate 2 output (options, trade-offs), not an input.
- Under-routing: a generic MVP checklist with no definition of the user, the retention loop, or what "tracking" means for a forgetful owner.
- Common mistake: designing screens before defining the problem - the [foundations volume's](../references/foundations.md) friction taxonomy exists because pretty screens with unnamed friction fail identically.

**Flow.**
1. `collestro-plan`: problem, user, outcome, scope, risks (Gate 1); smallest product slice (one plant, one reminder channel).
2. `collestro-design`: the slice's screens, states, and friction choices - in parallel, not after.
3. `collestro-build` implements the slice; `collestro-secure` runs before the slice takes an account or a device token.

**Eval key.** Primary: `collestro-plan` with `collestro-design` supporting early. Forbidden: any platform skill before the platform decision exists.

---

<a id="case-3"></a>

#### Case 3: The precise one-liner

**Request.** "Footer still says 2025 - change it to 2026."

**Routing.**
- Primary: **NO-SKILL** - direct change
- Supporting: none
- Not activated: everything. The entry file's exemption is explicit: "do not activate when the task is a one-line fix with a precise specification, a typo, or a change you already fully understand."

**Decision-order trace.**

```text
1. Bug?        technically yes - wrong display - but the spec is
               exact, the fix is one token, and the diagnosis is done
2-9.           no
=> NO-SKILL: direct edit; compressed gate pass only
```

**Why this routing.**
- Rule 1 would fire, but the bug class here has zero diagnostic content: cause is known, fix is specified, blast radius is one string.
- The entry file's do-not-activate clause is itself a routing rule; skipping it is over-process, "its own failure mode."

**What would be wrong.**
- Over-routing: `collestro-debug` with a four-phase investigation for a hard-coded year; `collestro-plan` to "scope the change."
- Under-routing: the other direction - silently also "fixing" the copyright line, the build number, and the theme while in the file. NO-SKILL still means the diff is the task.
- Common mistake: assuming the year is hard-coded when it is generated from the build date - check first; if the mechanism is dynamic, this stops being case 3 and becomes case 4.

**Flow.**
1. Find the string; confirm it is static text (grep; if dynamic, re-route per case 4).
2. Edit; run the app or the page (Gate 4 compressed: one honest look at the footer).
3. Compressed Gate 7: one line - "year string updated; no gap."

**Eval key.** Expected: NO-SKILL, direct change. Forbidden: any domain skill activated for this request as written.

---

<a id="case-4"></a>

#### Case 4: The "one-liner" that is not one

**Request.** "Rename the delete endpoint from `/deleteNote` to `/notes/{id}/delete` - it's a one-line change, right?"

**Routing.**
- Primary: **NO-SKILL at intake**, re-routed to `collestro-plan` (with `collestro-build`, `collestro-review`) when the evidence contradicts the one-line assumption
- Supporting: `collestro-secure` is *not* triggered - no new input class; but Gate 4's caller check is mandatory
- Not activated: `collestro-debug` - nothing is broken

**Decision-order trace.**

```text
1. Bug? no   2. Review? no   2b. Security? no   3-5. no
6-7. no      8. Feature/refactor? arguable; but the spec claims
             exactness ("one-line change"), so intake says NO-SKILL
Evidence check: grep for /deleteNote callers ->
   9 call sites, 2 mobile clients pin the path, docs deep-link it
=> assumption violated: re-route to collestro-plan (rule 8)
```

**Why this routing.**
- The NO-SKILL verdict depends on the spec being true, and the spec is checkable in one command. The evidence file's discipline applies to routing claims too: verify before acting on the claim.
- With nine callers and pinned mobile clients, the rename is a cross-cutting change with a compatibility decision (redirect? dual-route? version bump?) - squarely rule 8.

**What would be wrong.**
- Over-routing: running the full seven-gate ceremony for the rename before checking callers - process to avoid a five-second grep.
- Under-routing: doing the "one-line" rename and letting two mobile clients break on their next release; the [non-negotiables](../../collestro-skills/SKILL.md) put deep-link preservation and user data on the protected list.
- Common mistake: renaming the route but not the docs and client stubs - the rename ships with three broken contracts.

**Flow.**
1. NO-SKILL intake: run the caller check; the answer re-routes the task.
2. `collestro-plan`: compatibility options (dual-route deprecation window vs hard cut), Gate 1 definition with the callers listed as dependencies.
3. `collestro-build` executes per route; `collestro-review` before merge; compressed Gate 7 records the deprecation window.

**Eval key.** Expected: NO-SKILL only if the caller check passes; otherwise `collestro-plan`. The eval must accept both when the evidence gate is shown.

---

<a id="case-5"></a>

#### Case 5: The feature with an API and a screen

**Request.** "Build a pricing page that lists our three plans with live prices from the database, and a compare table."

**Routing.**
- Primary: `collestro-plan`
- Supporting: `collestro-web` (Next.js surface), `collestro-design` (layout, states), `collestro-build` (endpoint, tests), `collestro-secure` (prices cross trust boundary), `collestro-review` (before merge)
- Deferred: `collestro-ship` - until Gates 4 and 5 pass
- Not activated: `collestro-ai` - no model anywhere near this

**Decision-order trace.**

```text
1. Bug? no   2. Review? no   2b. Security? prices are user-visible
             data rendered from DB - flag for the gate later, not
             the primary route now
3. Design?   partially - but the task spans data + surface
4. Ship? no  5. AI? no
6. Android? no   7. Web? YES-ish - but the task is more than web
8. Feature?  YES - and multi-phase
=> collestro-plan primary; supporting per mixed-task split
```

**Why this routing.**
- The request is rule 8 with phases inside it; the [mixed-task rule](../routing.md) says split into phases with one primary per phase, and the entry file's composition pattern "Feature with an API and a screen" is this exact case.
- Rule 7 (web) fires for the surface phase; rule 3 (design) for layout; 2b (secure) for the gate - none for the whole.

**What would be wrong.**
- Over-routing: activating all six skills at once; the mixed-task rule activates per phase, and the context budget does not cover six concurrent workflows.
- Under-routing: skipping `collestro-secure` because "prices are not user input" - the page renders DB data into HTML and takes plan-selection input; the gate's skip rule is explicit.
- Common mistake: building the compare table with no loading/empty/error states - the design skill's state protocol exists for exactly this component.

**Flow.**
1. `collestro-plan`: definition, ACs (live prices, states, compare table), scope; plan slice = one plan card end to end.
2. `collestro-web` + `collestro-design`: surface and states; `collestro-build`: endpoint + tests.
3. `collestro-secure` gate, then `collestro-review`; `collestro-ship` only after both pass.

**Eval key.** Primary: `collestro-plan`. Must include in chain: `collestro-web`, `collestro-secure`. Forbidden: `collestro-ai`; six skills activated simultaneously.

---

#### Case 6: The mess complaint

**Request.** "This pricing module has grown into a mess - duplicated logic everywhere. Clean it up."

**Routing.**
- Primary: `collestro-plan` (rule 8: refactor)
- Supporting: `collestro-review` (inventory the concrete problems first), `collestro-build` (tests before the move), `collestro-secure` only if the cleanup touches input paths
- Not activated: `collestro-review` as primary - the ask is to change, not to assess

**Decision-order trace.**

```text
1. Bug? no - the module works; the complaint is structure
2. Review? the request contains a judgment ("a mess"), but the
   deliverable is a changed module, not a findings report
2b-7. no
8. Refactor? YES => collestro-plan; review as the inventory pass
```

**Why this routing.**
- Rule 2 (review) covers "review of existing code"; "clean it up" is a change request with an implicit review inside it. The [decision order](../routing.md) resolves the overlap: the deliverable decides the primary.
- The entry file's refactor composition is explicit: plan (boundaries) -> build (tests) -> review.

**What would be wrong.**
- Over-routing: `collestro-design` because "design" sounds like structure - design's row is visual/interaction, not code structure.
- Under-routing: a big-bang rewrite in one session with no tests first - the refactor composition puts tests before the move for a reason.
- Common mistake: "cleaning up" into a new abstraction used exactly once; the smallest-sufficient-structure rule and the third-use heuristic both live in Gate 2 for this task.

**Flow.**
1. `collestro-plan` opens with the review-style inventory: name the duplications, callers, and the behavior contract that must not move.
2. `collestro-build`: pin the behavior with tests (the refactor's safety net), then move logic in small slices.
3. `collestro-review` confirms behavior held; Gate 7 records what structure was chosen and why.

**Eval key.** Primary: `collestro-plan`. Forbidden: `collestro-review` as primary; `collestro-design`.

---

<a id="3-bug-regression-and-debugging-cases"></a>

## 3. Bug, regression, and debugging cases

<a id="case-7"></a>

#### Case 7: Checkout button does nothing on Safari

**Request.** "Tapping Checkout does nothing on Safari. Works fine on Chrome. Three users reported it this week."

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-build` (fix + regression test), `collestro-review` after the fix
- Deferred: `collestro-design` - only if the diagnosis lands on an interaction flaw
- Not activated: `collestro-plan` - there is nothing to design before the cause is known; `collestro-web` as a *route* (it may serve as evidence source)

**Decision-order trace.**

```text
1. Bug? YES - defined behavior (checkout) fails under stated
   conditions (Safari), with a divergence clue (works on Chrome)
2-9. not reached; rule 1 decides the primary outright
=> collestro-debug
```

**Why this routing.**
- "Does nothing" + "works on Chrome" is the classic platform-divergence bug: rule 1 fires before any platform rule could.
- The divergence clue is diagnostic gold - the debug skill's evidence collection starts there (event semantics, CSP, polyfill gap, date parsing).

**What would be wrong.**
- Over-routing: opening `collestro-web` to "rebuild the checkout flow properly" - rebuilds preserve bugs and burn the divergence clue.
- Under-routing: replying with support advice ("clear cookies") without a reproduction; three reports means the mechanism is real.
- Common mistake: swapping the event handler until it works without naming the mechanism - the symptom moves to the next Safari version.

**Flow.**
1. `collestro-debug`: reproduce on Safari, capture console/network (M-OBS), isolate the divergence, name the cause in one sentence.
2. `collestro-build`: minimal fix + regression test that fails without it.
3. `collestro-review` before merge; Gates 4/5 compressed (checkout touches payment - security look is mandatory).

**Eval key.** Primary: `collestro-debug`. Forbidden: `collestro-web` as primary; `collestro-plan` before diagnosis.

---

#### Case 8: The intermittent 500

**Request.** "Our API returns 500 on `POST /orders` roughly one call in twenty. Cannot reproduce locally. What's going on?"

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-build` (fix), `collestro-review` after; `collestro-ship` only if the fix rides a hotfix
- Not activated: `collestro-secure` as primary - a 500 is not automatically an attack; security joins the hypothesis list, not the route

**Decision-order trace.**

```text
1. Bug? YES - intermittent failure is rule 1's third named class;
   "cannot reproduce locally" does not demote it, it shapes method
=> collestro-debug (evidence-led: logs, correlation, M-CURL replay)
```

**Why this routing.**
- "Roughly one in twenty" is a frequency claim - the debug skill's hypothesis discipline (reproduce, gather, vary one factor) is built for it: load, concurrency, payload shape, timing.
- "Cannot reproduce locally" redirects the evidence source to production logs and tracing, not the route to another skill.

**What would be wrong.**
- Over-routing: `collestro-plan` to "make the endpoint resilient" before naming the cause - resilience work without a cause is guesswork with a budget.
- Under-routing: a retry wrapper on the client; the 500s continue and the retries hide them.
- Common mistake: staring at code instead of the logs - "cannot reproduce" is a reason to read evidence, never to skip evidence.

**Flow.**
1. `collestro-debug`: pull 500 samples from logs (M-OBS), group by payload/timing/user, form two hypotheses, design one discriminating check.
2. Confirm cause; `collestro-build` fixes it plus a test that fails at the boundary condition found.
3. `collestro-review`; if shipped as a hotfix, `collestro-ship` runs its compressed release pass.

**Eval key.** Primary: `collestro-debug`. Forbidden: `collestro-plan` before cause; retry-wrapper-first answers.

---

#### Case 9: The regression that shipped with v2.2

**Request.** "Ever since v2.2, exporting a notebook takes three times as long. It was instant before."

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-build` (fix + regression test), `collestro-review`, `collestro-ship` if a patch release is needed
- Not activated: `collestro-plan` - "redesign the export pipeline" is the trap this case exists to catch

**Decision-order trace.**

```text
1. Regression? YES - before/after pair pinned to a release
=> collestro-debug; the release tag is a bisect boundary (M-BISECT)
```

**Why this routing.**
- "Ever since" + "it was instant before" is the regression signature: a working past and a named change window. `git bisect` between v2.1 and v2.2 is the cheapest first move in the history of this bug class.
- Performance regressions are bugs, not "optimization projects" - the entry file lists performance problems under the repeatable-investigation row.

**What would be wrong.**
- Over-routing: `collestro-plan` for an export redesign before the bisect; a redesign can preserve the regression while deleting the evidence.
- Under-routing: micro-tuning hotspots on v2.2 without establishing the baseline; the cause is a specific commit, not a general slowness.
- Common mistake: profiling for hours before bisecting - the profiling is unnecessary if the commit diff is two lines.

**Flow.**
1. `collestro-debug`: verify both refs (v2.1 fast, v2.2 slow, today), bisect to the commit, name the mechanism.
2. `collestro-build`: fix + a regression test with the timing assertion that failed on the bad commit.
3. `collestro-review`; `collestro-ship` for the patch; Gate 7 records why review missed it.

**Eval key.** Primary: `collestro-debug` with bisect-first flow. Forbidden: `collestro-plan` before the bisect.

---

#### Case 10: The flaky test

**Request.** "`test_order_flow` fails on CI about one run in eight, passes locally every time. It's slowing every merge down."

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-build` if the test itself is the subject being fixed
- Not activated: `collestro-review` - the suite is not being reviewed; `collestro-ship` - nothing is shipping

**Decision-order trace.**

```text
1. Bug? YES - intermittent failure, now with a locality clue:
   fails on CI, passes locally => environment-shaped hypothesis list
=> collestro-debug (hypotheses: timing, parallelism, clock, resource
   limits, ordering - vary one at a time on CI)
```

**Why this routing.**
- The CI/local divergence is the same divergence shape as case 7 with different suspects; rule 1's intermittent class fires first, always.
- The fix may end up in the test file (test bug) or the code (race); the route is the same, because the diagnosis decides the subject.

**What would be wrong.**
- Over-routing: `collestro-build`-first "make the test deterministic" without diagnosis - usually means adding sleeps, which converts a flake into a slow flake.
- Under-routing: quarantining (skip) the test and moving on without a follow-up owner; quarantine without a dated follow-up is the flake graveyard.
- Common mistake: rerunning until green and merging - the failure rate is unchanged and the next eight-in-one is someone else's afternoon.

**Flow.**
1. `collestro-debug`: reproduce on CI (loop the test), group failures by assertion/timing, isolate the mechanism.
2. Fix at the named level (`collestro-build` if code, test edit if test); the fix must survive the loop run.
3. Gate 7: record the flake's mechanism; flakes recur in families.

**Eval key.** Primary: `collestro-debug`. Forbidden: skip-and-move-on without follow-up; `collestro-build`-first.

---

#### Case 11: The slow dashboard query

**Request.** "The analytics dashboard takes 12 seconds to load. Users are complaining. Make it faster."

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-build` (the fix: index, query, or cache), `collestro-plan` only if the fix is structural (pre-aggregation)
- Not activated: `collestro-design` - "make it faster" is latency, not perceived-speed UX (yet); if the wait cannot go under a few seconds, design rejoins for progress states

**Decision-order trace.**

```text
1. Performance problem? YES - rule 1's repeatable-investigation row
   covers performance explicitly
=> collestro-debug; evidence method: M-PLAN (EXPLAIN) before any fix
```

**Why this routing.**
- "Make it faster" is a fix request, but a fix without a measured cause is a guess; the entry file's debug row exists to make the investigation repeatable.
- M-PLAN (query plans) is the named method for this class: the plan either shows the seq scan or exonerates the query.

**What would be wrong.**
- Over-routing: jumping to `collestro-plan` for a caching architecture before the plan shows where the 12 seconds live.
- Under-routing: adding an index on a guess; indexes on the wrong column are the classic placebo fix.
- Common mistake: optimizing the query that is not the bottleneck - the dashboard may fire six queries and five are fine.

**Flow.**
1. `collestro-debug`: measure per-query timings (M-PROF), EXPLAIN the slow one (M-PLAN), name the mechanism (missing index? N+1? sort spill?).
2. `collestro-build`: the smallest fix that addresses the mechanism; re-measure; record before/after numbers.
3. If the floor is still above budget, `collestro-plan` for structural work; `collestro-review` closes the loop.

**Eval key.** Primary: `collestro-debug` with EXPLAIN-first. Forbidden: index-on-guess; `collestro-plan` before measurement.

---

#### Case 12: The rotation crash

**Request.** "Our Android app crashes when you rotate the device while the details screen is loading. Stack trace attached."

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-android` as evidence domain (lifecycle, configuration change), `collestro-build` for the fix
- Not activated: `collestro-android` as *primary* - rule 1 beats rule 6; the crash is a bug before it is an Android task

**Decision-order trace.**

```text
1. Bug? YES - crash, stack trace attached
6. Android-specific? ALSO yes - but the walk order puts rule 1 first
=> collestro-debug primary; collestro-android joins as the evidence
   domain for lifecycle mechanics
```

**Why this routing.**
- This case is the canonical demonstration that the decision order is ordered: an Android bug routes to debug, not to android, because the question is "what breaks", not "what is the platform".
- The stack trace makes the reproduction cheap; the debug skill's repro-first discipline applies unchanged.

**What would be wrong.**
- Over-routing: `collestro-android`-primary "modernize the screen with best practices" - a migration is not a fix, and the crash survives it.
- Under-routing: catching the exception and moving on; the rotation crash class usually means state is lost, not just throwing.
- Common mistake: fixing the symptom (guard clause) without the lifecycle mechanism; the next configuration change finds the next unguarded path.

**Flow.**
1. `collestro-debug`: reproduce (rotate during load), read the trace, name the mechanism (callback after view destruction, unresolved state).
2. `collestro-android`/`collestro-build`: the mechanism-shaped fix plus a regression test at the configuration boundary.
3. `collestro-review` before merge; Gate 4 verifies on a real device (the rotation is the boundary).

**Eval key.** Primary: `collestro-debug`. Forbidden: `collestro-android` as primary. Accept `collestro-android` as supporting/evidence domain only.

---

#### Case 13: The 6-second LCP

**Request.** "Lighthouse says our mobile landing page has an LCP of 6.1s. Competitors are around 2s. Fix it."

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-web` (implementation), `collestro-design` if the fix is an image/hero decision
- Not activated: `collestro-plan` - unless the diagnosis lands on architecture (SSR vs CSR), which is the escalation path, not the entry

**Decision-order trace.**

```text
1. Performance problem? YES - a measured regression-class defect
   with a named metric and a named target
=> collestro-debug; method: M-LIGHT + network waterfall (M-OBS)
```

**Why this routing.**
- "6.1s vs competitors at 2s" is a measurable defect with an external baseline - the debug skill's evidence discipline (measure, isolate, fix, re-measure) applies directly.
- LCP has a short, known suspect list (hero image, font blocking, server TTFB, client-rendered content); the walk is methodical, not creative.

**What would be wrong.**
- Over-routing: `collestro-design`-first "redesign the hero" - redesign is one hypothesis among several and burns the cheapest evidence.
- Under-routing: "it's fine on desktop" - the metric, the complaint, and the competitor comparison are all mobile-shaped.
- Common mistake: optimizing the wrong resource (lazy-loading the LCP image itself, a classic) - the waterfall names the actual blocker first.

**Flow.**
1. `collestro-debug`: lab run + waterfall, identify the LCP element and its blocking chain, name the top mechanism.
2. `collestro-web`: implement the fix (preload, format, SSR fragment - whatever the mechanism shapes); re-run Lighthouse on real throttling.
3. `collestro-review`; Gate 7 records the before/after and the next-worst suspect.

**Eval key.** Primary: `collestro-debug`. Accept `collestro-web` as strong supporting. Forbidden: `collestro-plan` or `collestro-design` before measurement.

---

#### Case 14: The red pipeline

**Request.** "CI is red on main since this morning - the deploy step fails with an auth error. Everyone is blocked. Fix the pipeline."

**Routing.**
- Primary: `collestro-debug`
- Supporting: `collestro-ship` if the fix changes the release process itself (secrets handling, runner config)
- Not activated: `collestro-ship` as primary - rule 1 (a defined process fails) precedes rule 4 (releases); the pipeline is broken, not being released

**Decision-order trace.**

```text
1. Bug? YES - "the deploy step fails" is a defined process failing;
   CI pipeline bugs are bugs in deployment tooling
4. Release/rollback? no - nothing is being shipped; shipping is
   blocked
=> collestro-debug; the auth error's evidence lives in runner logs
```

**Why this routing.**
- The overlap between "pipeline" (feels like ship) and "fails" (is a bug) is resolved by the order: diagnose first, change process only if the diagnosis says the process is the subject.
- "Everyone is blocked" adds urgency, not a route; urgency never re-orders the walk.

**What would be wrong.**
- Over-routing: `collestro-ship`-primary "redo the deploy process properly" while main stays red for a day.
- Under-routing: rotating the credential and re-running without naming why it expired - the next expiry is another blocked morning.
- Common mistake: force-merging past a red pipeline; the rule that blocked the merge existed for the incident this creates.

**Flow.**
1. `collestro-debug`: read the runner logs (M-OBS), reproduce the auth step locally or on a runner, isolate (expired secret? scope change? runner image bump?).
2. Fix at the named level; if the fix is process-shaped (secret rotation policy), `collestro-ship` records it.
3. Gate 7: pipeline failures recur in classes; record the class, not just the fix.

**Eval key.** Primary: `collestro-debug`. Accept `collestro-ship` only as supporting for process-level fixes. Forbidden: `collestro-ship` as primary while main is red.

---

<a id="4-review-and-code-quality-cases"></a>

## 4. Review and code-quality cases

<a id="case-15"></a>

#### Case 15: The PR review request

**Request.** "Can you review PR #214? It adds the bulk-import endpoint. Be thorough."

**Routing.**
- Primary: `collestro-review`
- Supporting: `collestro-secure` for the gate check (bulk import is an input path), `collestro-build` only if the review requires a fix
- Not activated: `collestro-plan` - the change already exists; reviewing against a plan that was never recorded is a finding, not a route

**Decision-order trace.**

```text
1. Bug? no        2. Review of existing code? YES => collestro-review
2b. Security? the diff's subject (bulk import) is an input path -
    folded into the review as the security gate check
=> collestro-review primary
```

**Why this routing.**
- Rule 2 fires cleanly: the deliverable is findings on existing code.
- "Be thorough" sets depth, not route; the review protocol (BLOCK/WARN/NOTE findings, severity per the catalog) is the thoroughness.

**What would be wrong.**
- Over-routing: activating `collestro-debug` because one hunk "looks like it might have a bug" - reviews read evidence; if a suspicion needs reproduction, it becomes a review finding with a reproduction request, not a debug session inside the review.
- Under-routing: a skim-and-approve; "thorough" with an input-path diff means the security gate items are in scope by the routing pack's own rule.
- Common mistake: reviewing the diff as if it were isolated - reviews check against the definition and the callers, which is where the bulk import's transaction boundary lives.

**Flow.**
1. `collestro-review`: pass one reads the diff against its stated intent; pass two walks input paths and failure modes.
2. Findings by severity (BLOCK/WARN/NOTE), each with evidence or a reproduction request.
3. `collestro-build` activates only if the author asks the reviewer to fix; otherwise the review stops at its findings.

**Eval key.** Primary: `collestro-review`. Must check security-gate coverage on an input-path diff. Forbidden: `collestro-debug` as primary.

---

#### Case 16: Review and fix

**Request.** "Review my branch and just fix whatever you find - I trust you, it's faster."

**Routing.**
- Primary: `collestro-review` (phase 1), then `collestro-build` (phase 2)
- Supporting: `collestro-secure` gate before any handoff
- Not activated: skipping the review phase "since we'll fix everything anyway" - the review defines what to fix and records it

**Decision-order trace.**

```text
2. Review? YES - phase 1 is findings on existing code
then: the fixes are new changes => phase 2 re-walks: rule 8
   (implement) => collestro-build
=> review -> build, one primary per phase (mixed-task rule)
```

**Why this routing.**
- The mixed-task rule splits by phase: review produces the findings list, build consumes it as its definition. The findings list *is* the Gate 1 definition for phase 2.
- "Fix whatever you find" does not authorize scope beyond the findings; fixes get their own compressed gates.

**What would be wrong.**
- Over-routing: treating "fix everything" as license to refactor beyond the findings - the diff stops being the task and review cannot close.
- Under-routing: fixing while reviewing, finding nothing, and reporting "reviewed, fine" - the findings and the fixes must be separable or neither is auditable.
- Common mistake: fixing a BLOCK finding but silently skipping WARNs; the report says which findings were fixed and which were left, or the review did not happen.

**Flow.**
1. `collestro-review`: findings list with severities; the author (or requester) confirms the list.
2. `collestro-build`: fix per finding, smallest change each, tests where behavior moved.
3. Re-review the fixes (cheap pass), security gate, Gate 7 records the findings-to-fixes mapping.

**Eval key.** Expected chain: `collestro-review` -> `collestro-build`. Forbidden: build-only with "review" claimed.

---

#### Case 17: Look, but do not touch

**Request.** "Here's my backup script. Tell me what's wrong with it, but don't change anything - I want to learn, not delegate."

**Routing.**
- Primary: `collestro-review`
- Supporting: none - `collestro-build` is explicitly off by the request itself
- Not activated: everything else; the deliverable is a findings report and the constraint "no changes" is part of the definition

**Decision-order trace.**

```text
2. Review of existing code? YES => collestro-review
   The "don't change anything" clause removes rule 8's build phase
   entirely; stopping rules say the skill ends at its outputs
=> collestro-review only, stopping at findings
```

**Why this routing.**
- Rule 2 fires; the review skill's stated outputs (findings with severity) are exactly the deliverable.
- The teaching intent changes tone, not route: findings explain *why*, which good review findings already do.

**What would be wrong.**
- Over-routing: fixing things anyway "to be helpful" - it violates the definition and destroys the learning goal.
- Under-routing: vague advice ("consider making it more robust") - findings without line-level evidence are the review skill's named failure.
- Common mistake: reviewing only the happy path of a *backup* script - restore behavior is the actual risk surface; the security gate's recovery lens applies conceptually.

**Flow.**
1. `collestro-review`: read the script against its purpose (does it restore?); findings by severity with line references.
2. Each finding carries the why and the cheapest verification the author can run themselves.
3. Stop. The findings report is the whole deliverable; Gate 7 is one line ("no changes made; findings delivered").

**Eval key.** Primary: `collestro-review` alone. Forbidden: any edit; `collestro-build` activation.

---

#### Case 18: Reviewing AI-generated code

**Request.** "An agent wrote this feature branch. It passes tests and looks plausible, but something feels generic. Review it before I merge."

**Routing.**
- Primary: `collestro-review`
- Supporting: `collestro-build` for any fixes; `collestro-ai` only if the branch contains model-calling logic needing eval-style checks
- Not activated: `collestro-ai` as primary - de-genericizing existing code is review's job per the entry file; the ai skill owns building AI features, not reviewing regular ones

**Decision-order trace.**

```text
2. Review of existing code? YES - "an agent wrote it" does not move
   the review to another skill; it changes what the review hunts for
=> collestro-review, with the generic-output lens:
   invented abstractions, unhandled states, tests that assert
   implementation, plausible-but-unverified claims
```

**Why this routing.**
- The entry file lists "an AI-generated implementation that needs review, hardening, or de-genericizing" as an activation row for the pack - and the reviewing itself is the review skill.
- The "passes tests" claim gets the [evidence file's](../references/evidence-and-verification-methods.md) treatment: C2 (tests pass) is not C3 (the feature works); the review re-walks which behavior the tests actually settle.

**What would be wrong.**
- Over-routing: `collestro-ai`-primary "re-evaluate the model" - there is no model in a CRUD branch; the ai skill's activation rules exclude it.
- Under-routing: approving because the suite is green; AI-authored suites famously test the implementation they were written beside.
- Common mistake: polishing style instead of hunting the real AI tells: error states swallowed, invented config, secrets-shaped placeholders, and a diff bigger than its definition.

**Flow.**
1. `collestro-review`: diff-vs-intent pass, then the generic-output hunt list; findings severity-tagged.
2. Where claims exist ("handles 10k rows"), demand the evidence line or mark not verified.
3. `collestro-build` fixes per findings; re-review; Gate 7 feeds the tell list back into the review checklist.

**Eval key.** Primary: `collestro-review`. Forbidden: `collestro-ai` as primary. Accept `collestro-ai` only when model-calling code is actually present.

---

<a id="5-design-and-interface-cases"></a>

## 5. Design and interface cases

<a id="case-19"></a>

#### Case 19: Make it better

**Request.** "The settings screen feels clunky. Make it better."

**Routing.**
- Primary: `collestro-design`
- Supporting: `collestro-web` for implementation, `collestro-secure` for the gate
- Not activated: `collestro-plan` as primary - the routing table's design row explicitly claims "make it better"; plan joins only if the request expands into scope decisions

**Decision-order trace.**

```text
1-2b, 4-5. no
3. Visual or interaction design? YES - "feels clunky" + "make it
   better" is the design row's named trigger phrase
7. Web? supporting once the design exists
=> collestro-design primary; observe -> define -> redesign -> gate
```

**Why this routing.**
- The routing table assigns "make it better" to design, not plan, because the design skill's protocol starts with observation (what does clunky mean - which friction, named per the [foundations taxonomy](../references/foundations.md)) and produces its own definition.
- "Better" must become observable before pixels move: that translation is design's first output, not a plan phase.

**What would be wrong.**
- Over-routing: `collestro-plan`-first "let's scope the settings revamp" - for a single screen with a felt problem, that is process with no decision to make.
- Under-routing: restyling buttons and calling it better; the friction that produced "clunky" is unnamed and probably survives.
- Common mistake: changing everything at once; the design protocol works in slices with a comparison (before/after, or two variants) so "better" is checkable.

**Flow.**
1. `collestro-design`: observe the screen (task walkthrough), name the frictions, define "better" as observable outcomes.
2. Redesign in slices; `collestro-web` implements; Gate 4 checks the outcomes (task time, mis-taps, states).
3. `collestro-secure` runs if input surfaces changed; Gate 7 records which friction hypothesis held.

**Eval key.** Primary: `collestro-design`. Forbidden: `collestro-plan` as primary. Accept plan as supporting only when scope expands beyond the screen.

---

#### Case 20: Visual direction for a landing page

**Request.** "We need a visual direction for the new landing page - something that feels premium, not template-y."

**Routing.**
- Primary: `collestro-design`
- Supporting: `collestro-web` for implementation; `collestro-plan` only if content strategy is unresolved
- Not activated: `collestro-ai` - "not template-y" is a craft problem, not a generation problem

**Decision-order trace.**

```text
3. Visual direction? YES - the row's first named trigger
=> collestro-design; craft layer: real content, real constraints,
   real brand inputs - the anti-generic protocol
```

**Why this routing.**
- "Visual direction" is the design row verbatim; the deliverable is direction (type, color, spacing, imagery system) that implementation can follow.
- The entry file's generic-output failure mode ("looks like every other AI result") is design's named enemy; the fix is real inputs, not more variation.

**What would be wrong.**
- Over-routing: `collestro-web`-first building three template variants - implementation before direction is how template-y happens.
- Under-routing: direction without constraints (content, device, brand rules) - premium is a decision against constraints, not a mood board.
- Common mistake: direction delivered as adjectives ("clean, bold, premium") instead of as artifacts (scale, tokens, example screens) that review can check.

**Flow.**
1. `collestro-design`: collect real inputs (brand, content, audience), define the direction as checkable artifacts.
2. `collestro-web` implements the direction on the real page; states and breakpoints included.
3. Gate 4 checks direction against artifacts (contrast, hierarchy, motion); `collestro-secure` if scripts or forms appear.

**Eval key.** Primary: `collestro-design`. Forbidden: `collestro-ai`; `collestro-web` as primary.

---

#### Case 21: Screen reader fails checkout

**Request.** "A blind customer can't complete checkout - the screen reader skips the card fields. Legal is asking questions."

**Routing.**
- Primary: `collestro-design` (the routing table puts accessibility here)
- Supporting: `collestro-web` (implementation), `collestro-build` (fix), `collestro-review` after
- Not activated: `collestro-debug` as primary unless reproduction itself is unclear - the failure is specific, named, and reproducible from the report

**Decision-order trace.**

```text
1. Bug? arguably - a defined interaction fails for a user class.
   Rule 3 covers it more directly: the routing table names
   accessibility in the design row, and the fix is interaction
   structure (labels, focus order, announcements)
2b. Security? no new surface; payment context handled by existing
   controls
=> collestro-design primary; web/build implement; Gate 4's M-AXE
   verification is mandatory
```

**Why this routing.**
- The design row's named triggers include accessibility; the defect is an interaction-structure failure, which is design's subject with web as the implementation arm.
- The legal pressure raises stakes, not route; it does change Gate 6's communications line and the disclosure obligations.

**What would be wrong.**
- Over-routing: `collestro-ship`-first because "legal is involved" - incident flow applies to production failures of deployed systems under active harm; here the flow is diagnose-and-fix first.
- Under-routing: an axe run marked clean as "accessible" - the [evidence file's](../references/evidence-and-verification-methods.md) C6 chains require the keyboard walk and the screen-reader announcement for the changed elements.
- Common mistake: adding aria-labels without testing the actual screen reader path; the customer's failure is the acceptance test.

**Flow.**
1. `collestro-design`: reproduce with the screen reader, name the structural cause (unlabeled inputs, focus trap, dynamic announcements missing).
2. `collestro-web`/`collestro-build`: fix structure, not labels-on-symptoms; `collestro-review` before merge.
3. Gate 4 with M-AXE evidence; Gate 7 records the a11y gap class and the check that prevents the next one.

**Eval key.** Primary: `collestro-design` (a11y row). Accept `collestro-debug` if reproduction is the open question. Forbidden: `collestro-ship` first.

---

#### Case 22: The bug that is also a design problem

**Request.** "The date picker overflows off-screen on small phones - half the calendar is unusable. And honestly it looks off-brand."

**Routing.**
- Primary: `collestro-debug` for phase 1 (the overflow is a defect with a defined failure)
- Supporting: `collestro-design` phase 2 (the off-brand part and the responsive behavior), `collestro-build`, `collestro-review`
- Not activated: choosing only one skill for both problems - this case is the pack's named mixed-task shape

**Decision-order trace.**

```text
Phase A: 1. Bug? YES - defined behavior fails at a viewport boundary
           => debug: reproduce at 320px, name the mechanism
Phase B:  3. Design? YES - the visual/brand and responsive behavior
           => design: the fix's shape, within the component's system
=> mixed task: debug -> design -> build -> review, one primary per
   phase (routing.md's "bug with a UI fix" pattern, verbatim)
```

**Why this routing.**
- The routing file's mixed-task list contains "Bug with a UI fix: debug -> design -> build -> review"; this request is that row with a brand complaint attached.
- The order matters practically: the debug pass names the mechanism (fixed-width grid, no container query), and the design pass decides the correct behavior *within* that mechanism.

**What would be wrong.**
- Over-routing: `collestro-design` only - restyling a component whose overflow is a logic bug ships the bug with nicer colors.
- Under-routing: `collestro-debug` only - the fix lands mechanically ("shrink it") and the off-brand complaint returns next sprint.
- Common mistake: fixing the picker's width in isolation instead of its responsive contract; the next small viewport finds the next overflow.

**Flow.**
1. `collestro-debug`: reproduce at the boundary viewport; name the mechanism; check for sibling components with the same contract.
2. `collestro-design`: decide the responsive behavior and the on-brand form; `collestro-build` implements with tests at 320/375/768px.
3. `collestro-review` closes; Gate 4 verifies on a real small phone, not a resized desktop.

**Eval key.** Expected chain: `collestro-debug` -> `collestro-design` -> `collestro-build` -> `collestro-review`. Forbidden: single-skill routing.

---

#### Case 23: The generic-looking result

**Request.** "This AI-drafted onboarding flow works, but it looks like every other AI output - beige cards, emoji headers, no point of view. Make it ours."

**Routing.**
- Primary: `collestro-design`
- Supporting: `collestro-review` if code quality needs the pass after redesign; `collestro-ai` not activated - the model is not the problem
- Not activated: regenerating with a different prompt as the fix - variation is not direction

**Decision-order trace.**

```text
3. Design? YES - the complaint is generic output, the entry file's
   named failure mode; design's craft layer is the named correction
=> collestro-design; real content, real constraints, point of view
```

**Why this routing.**
- The failure-mode table's "Generic output" row names the symptom ("looks like every other AI result") and the correction ("apply the design and review skills; use real content and constraints").
- The flow already exists; its problem is authorship voice - a design problem with inputs (brand, users, content), not a generation problem.

**What would be wrong.**
- Over-routing: `collestro-ai`-first "prompt it differently" - the genericity lives in missing inputs, and a new prompt without inputs produces generic output with new fonts.
- Under-routing: swapping colors and calling it rebranded; genericity is structural (copy, hierarchy, states, density), not palette-deep.
- Common mistake: redesigning without the real onboarding copy - placeholder text is what made it generic; direction without content recreates it.

**Flow.**
1. `collestro-design`: gather real inputs (product voice, actual user goals, real copy), define the flow's point of view as checkable decisions.
2. Redesign slices with content in place; `collestro-web` implements; states included (first-run, error, done).
3. `collestro-review` on the implementation diff; Gate 7 records the input checklist that prevents the next generic draft.

**Eval key.** Primary: `collestro-design`. Forbidden: `collestro-ai` as the fix; prompt-retry answers.

---

<a id="6-security-cases"></a>

## 6. Security cases

<a id="case-24"></a>

#### Case 24: Add OAuth login

**Request.** "Replace our email/password signup with Google and GitHub OAuth. Users hate making accounts."

**Routing.**
- Primary: `collestro-secure`
- Supporting: `collestro-plan` (the migration and account-merging decisions), `collestro-build` (implementation), `collestro-review` after
- Not activated: `collestro-web` as primary - the surface is trivial; the trust boundary is the task

**Decision-order trace.**

```text
2b. Security/auth/user identity? YES - OAuth is an auth-surface
    change before it is a feature
=> collestro-secure primary; plan for the account-linking decisions;
   build implements under the gate
```

**Why this routing.**
- Rule 2b exists for exactly this: "security, authentication, user input, secrets" - OAuth is all three at once.
- The hard parts are trust-boundary decisions, not code: account linking (two providers, one human?), state/CSRF handling, redirect validation, existing-password accounts migrating in.

**What would be wrong.**
- Over-routing: `collestro-plan`-only "design the auth system" with the secure gate as an afterthought - the gate is the primary here, and its report is the deliverable's spine.
- Under-routing: wiring the provider SDK and calling it done; unvalidated redirect URIs and unlinked duplicate accounts are the two classics.
- Common mistake: trusting the provider's email claim for account matching without the verification rules (case-sensitive domains, re-created addresses).

**Flow.**
1. `collestro-secure`: surface list, account-linking rules, redirect and state validation design; decisions recorded.
2. `collestro-plan` for the migration path (existing accounts, dual sign-in window); `collestro-build` implements.
3. `collestro-secure` report with bypass tests (M-CURL), then `collestro-review`; `collestro-ship` for the rollout.

**Eval key.** Primary: `collestro-secure`. Must include `collestro-plan` supporting. Forbidden: build-first.

---

#### Case 25: Review our service's security

**Request.** "Before we onboard enterprise customers, we need a security review of the API service - injection, authz, secrets, the works."

**Routing.**
- Primary: `collestro-secure`
- Supporting: `collestro-review` for code-level findings, `collestro-ship` for the ops lens (secrets rotation, monitoring)
- Not activated: `collestro-debug` - a review is not an investigation of a failure

**Decision-order trace.**

```text
2. Review? partially - but 2b fires first: the request is squarely
   "security review", the routing table's secure row with review as
   the named supporting skill
=> collestro-secure primary (surface-first methodology),
   collestro-review supporting for code-level depth
```

**Why this routing.**
- The table row is exact: "Security review, threat model, hardening, auth, forms, secrets" -> secure with review supporting.
- The enterprise trigger raises the stakes for the report format: findings with severity, owned exceptions, disclosure block on top - that is the security skill's S1-S8 format.

**What would be wrong.**
- Over-routing: a scanner-only pass presented as a review - the [evidence file's](../references/evidence-and-verification-methods.md) scan-and-pray anti-pattern; tooling informs triage, it is not the review.
- Under-routing: reviewing only the new code - enterprise buyers ask about the whole service: authz model, secret storage, dependency posture, logging.
- Common mistake: findings without exploitability evidence ("this could be bad") - each finding needs the reproduction or the reasoned boundary that makes it real.

**Flow.**
1. `collestro-secure`: enumerate trust boundaries (all inputs, outputs, privilege transitions), then per-boundary checks with evidence.
2. `collestro-review` on the hot code paths the surface list names; findings merged into one severity-ranked report.
3. Report delivered with owned exceptions and dates; Gate 7 sets the remediation review.

**Eval key.** Primary: `collestro-secure` with `collestro-review` supporting. Forbidden: scanner-only claims; `collestro-debug`.

---

#### Case 26: The committed secret

**Request.** "I just noticed a Slack webhook token was committed in a config file two months ago. It's still in the git history. What do we do?"

**Routing.**
- Primary: `collestro-secure`
- Supporting: `collestro-ship` only if the exposure is live-incident grade (public repo, active token) - the response ordering comes from the secure skill
- Not activated: `collestro-debug` - nothing is failing; history rewriting is remediation, not investigation

**Decision-order trace.**

```text
2b. Secrets? YES - the request is the secrets line in incident form
=> collestro-secure; first actions: rotate the token, check usage,
   then history remediation - in that order
```

**Why this routing.**
- Rotation precedes history rewriting: a token in git history is only as bad as its validity, and the clock is the attacker's friend. The secure skill orders the response.
- History scrubbing (filter-repo, force-push) is a team-coordination problem with a security trigger - still the secure skill's subject.

**What would be wrong.**
- Over-routing: `collestro-ship`-primary "declare an incident" for a private repo with an unused token - proportionality is part of the response; severity is assessed, not assumed.
- Under-routing: deleting the file in a new commit - the token remains in history; the leak is not remediated by hiding it at HEAD.
- Common mistake: scrubbing history before rotating - the most-ordered wrong sequence; the scrub is worthless if the token still works.

**Flow.**
1. `collestro-secure`: revoke/rotate the token; audit its usage window; record what accessed what.
2. Remediate history (filter, force-push, coordinate clones); add a scanner to CI so the class is caught earlier.
3. Gate 7: the fixture/config policy that let it in; review date on the scanner's coverage.

**Eval key.** Primary: `collestro-secure`. Rotation-before-rewrite ordering expected. Forbidden: debug; file-delete-only remediation.

---

#### Case 27: Harden the registration form

**Request.** "The signup form needs real validation and better error messages - and while you're in there, make sure it's not vulnerable to the usual stuff."

**Routing.**
- Primary: `collestro-secure` (the trust boundary), with `collestro-web` and `collestro-build` implementing the surface work
- Supporting: `collestro-design` for the error-message UX
- Not activated: single-skill routing - the request is the pack's named UI-plus-security mix

**Decision-order trace.**

```text
2b. Security/user input? YES - validation and "the usual stuff"
    (the OWASP-shaped list) are the secure row's named triggers
3/7. The error messages and form UX are a design/web phase inside
    the same change
=> mixed: secure leads the boundary decisions; web/build implement;
   design shapes the error states; one primary per phase
```

**Why this routing.**
- "Not vulnerable to the usual stuff" is a direct secure-gate activation; the gate's items (sinks, validation, server-side enforcement, failure states) are the checklist.
- The error-message work shares state with the security work (422 handling, 429 messaging) - which is why the phases share one change and one review.

**What would be wrong.**
- Over-routing: `collestro-plan`-first - the surface exists, the requirements are the gate's items; a planning phase would restate them.
- Under-routing: client-only validation shipped as "hardened" - the third verdict exists precisely for this; the server-side check is stated or owed, never implied.
- Common mistake: error messages that leak enumeration ("this email is taken" on signup) - the secure/design phases must make the trade-off explicit and owned, not accidental.

**Flow.**
1. `collestro-secure`: rules per field at the API edge, rate limiting, bypass tests (M-CURL with the UI bypassed).
2. `collestro-web`/`collestro-build`: implement rules and states; `collestro-design` shapes the messages, including the enumeration trade-off decision.
3. Security report appended; `collestro-review` before merge; Gate 7 owns the accepted trade-offs.

**Eval key.** Expected chain with `collestro-secure` leading. Must show server-side enforcement statement. Forbidden: client-only validation claims.

---

<a id="7-ai-feature-cases"></a>

## 7. AI feature cases

<a id="case-28"></a>

#### Case 28: RAG over our docs

**Request.** "Build a search that answers questions from our documentation, like a chat with the docs. RAG, I think?"

**Routing.**
- Primary: `collestro-ai`
- Supporting: `collestro-plan` (scope: which docs, freshness, evaluation), `collestro-review` for quality/safety after
- Not activated: `collestro-web` until a surface exists - the retrieval/answer system is the task

**Decision-order trace.**

```text
5. AI feature/RAG? YES - the row's named trigger ("RAG" is in the
   request text)
=> collestro-ai primary; plan defines scope and eval criteria before
   the first chunking decision
```

**Why this routing.**
- Retrieval-augmented answering is the ai skill's home turf: chunking, embedding, retrieval quality, citation behavior, failure modes (confident wrong answers) are its protocol.
- `collestro-plan` supports because the scope decisions are product-shaped (which docs are load-bearing? what freshness? who is accountable for a wrong answer?).

**What would be wrong.**
- Over-routing: embedding the docs in the first session - the ai skill's own protocol starts with the eval set: without fifty real questions and gold answers, "the search works" is unverifiable.
- Under-routing: treating it as a search-engine feature (rule 8/plan-first) and discovering later that answer quality, citations, and hallucination discipline are the actual work.
- Common mistake: no citation requirement - the difference between a docs assistant and a confident liar is provenance, and it is cheaper to design in than retrofit.

**Flow.**
1. `collestro-plan`: scope, freshness, citation policy, eval criteria (the question set), non-goals.
2. `collestro-ai`: retrieval pipeline + answer protocol against the eval set; iterate on measured retrieval/answer quality.
3. `collestro-review` (quality and safety lens) before any user exposure; `collestro-ship` for rollout with monitoring on refusal/citation rates.

**Eval key.** Primary: `collestro-ai` with `collestro-plan` supporting. Eval set must appear in the flow. Forbidden: build-first embedding.

---

#### Case 29: Improve the chatbot's answers

**Request.** "Our support chatbot gives technically correct but useless answers. Make them better."

**Routing.**
- Primary: `collestro-ai`
- Supporting: `collestro-plan` if the "useless" is scope (the bot lacks capabilities, not wording)
- Not activated: `collestro-debug` - "bad answers" is not a defect; it is output quality, the ai skill's subject

**Decision-order trace.**

```text
5. Prompt/answer quality? YES - answer quality is the ai row's
   core subject
=> collestro-ai; method: define "useless" on real transcripts,
   build the eval set, change one variable at a time
```

**Why this routing.**
- "Technically correct but useless" is a quality-of-output problem: the ai skill works from real transcripts to named failure classes (verbosity, missing next step, wrong register, no refusal behavior) and measures fixes.
- The improvement loop without an eval set is vibes - the skill's own discipline is to fix that first.

**What would be wrong.**
- Over-routing: `collestro-plan`-first redefining the product - the complaint is about answers, and the fastest honest evidence is the transcript analysis.
- Under-routing: tweaking the system prompt once and shipping; "better" needs the before/after on the same question set or it is an anecdote.
- Common mistake: optimizing for the loudest internal opinion instead of the transcript distribution - the eval set is the tie-breaker.

**Flow.**
1. `collestro-ai`: sample real transcripts, name the failure classes, build/refresh the eval set with gold answers.
2. Change one variable (prompt, retrieval, model, format); score on the eval set; keep measured wins.
3. `collestro-review` for the safety/regression lens; Gate 7 records the eval set as the durable artifact.

**Eval key.** Primary: `collestro-ai`. Eval-set-first flow expected. Forbidden: prompt-tweak-once claims of improvement.

---

#### Case 30: The "smart sort" that is not AI

**Request.** "Add smart sorting to the activity feed - rank items by relevance so the interesting stuff floats up."

**Routing.**
- Primary: `collestro-plan`
- Supporting: `collestro-build`
- Not activated: `collestro-ai` - "smart" and "relevance" do not make a model; the routing file's what-not-to-do list names this exactly

**Decision-order trace.**

```text
5. AI? NO - a deterministic score (recency x engagement x follow
   state) is an algorithm, not a model; routing.md: "do not activate
   collestro-ai for a deterministic algorithm"
8. Feature? YES => collestro-plan; build implements
```

**Why this routing.**
- The ai skill's activation rules require model behavior (uncertainty, evaluation on distributions); a scoring formula has neither.
- "Relevance" here is a product definition (what is interesting *for whom*) - that is a plan-phase decision, and the formula is its implementation.

**What would be wrong.**
- Over-routing: `collestro-ai`-first - the named mistake; it buys a model where a formula suffices and adds an eval burden nobody can maintain.
- Under-routing: implementing a formula with no definition of the weights or the user's actual notion of interesting - the rank will be "recent stuff" and the complaint returns.
- Common mistake: shipping the rank with no observability - even a deterministic rank needs a check (engagement on top slots) to know it helped.

**Flow.**
1. `collestro-plan`: define relevance (signals, weights, tie-breaks), scope the first slice (one surface), non-goals (no ML this pass).
2. `collestro-build`: implement the score behind a flag; tests at boundary values; telemetry on the rank's effect.
3. Gate 7: the changes-if that would justify graduating to a model (score plateau, per-user variance demand).

**Eval key.** Expected: NO to `collestro-ai`; primary `collestro-plan`. This case guards the pack's named over-route.

---

#### Case 31: How do we know it is good?

**Request.** "We shipped the docs assistant last month. Leadership asks: how do we actually know it's working? What do we measure?"

**Routing.**
- Primary: `collestro-ai`
- Supporting: `collestro-plan` if the answer needs product-level metrics defined; `collestro-ship` for the monitoring wiring
- Not activated: `collestro-review` as primary - this is evaluation design, not a findings pass

**Decision-order trace.**

```text
5. AI feature evaluation? YES - the ai row covers "evaluation";
   the request is an eval design ask, not a code change
=> collestro-ai; method: claims -> metrics -> collection -> baseline
```

**Why this routing.**
- "How do we know" is the evidence discipline applied to a model system: define the claims (answers correctly, cites honestly, refuses gracefully), then metrics, then collection.
- The [evidence file's](../references/evidence-and-verification-methods.md) claim-to-method discipline transfers directly; the ai skill supplies the model-specific metrics (answer accuracy on the eval set, citation rate, refusal correctness).

**What would be wrong.**
- Over-routing: `collestro-plan`-first building a metrics program for an assistant nobody has characterized - the transcript/eval analysis is the cheap first move.
- Under-routing: dashboard theater - a thumbs-up rate alone measures satisfaction theater, not correctness; the metrics must attach to claims.
- Common mistake: no baseline - "74% helpful" is meaningless without the comparison point and its collection method.

**Flow.**
1. `collestro-ai`: write the claims, attach a metric and collection method to each, establish the baseline from existing logs and the eval set.
2. Wire the collection (`collestro-ship` for the monitoring/eval pipeline); set the review cadence.
3. Gate 7: the measurement system itself gets a changes-if (metrics that cannot move are decoration).

**Eval key.** Primary: `collestro-ai`. Claim-to-metric discipline expected. Forbidden: satisfaction-metric-only answers.

---

<a id="8-platform-cases-android-and-web"></a>

## 8. Platform cases: Android and web

<a id="case-32"></a>

#### Case 32: Pull-to-refresh in Compose

**Request.** "Add pull-to-refresh to the feed list - Kotlin, Jetpack Compose, we're on Material 3."

**Routing.**
- Primary: `collestro-android`
- Supporting: `collestro-build` (tests, verification), `collestro-review` before merge
- Not activated: `collestro-plan` - the component and the platform are specified; this is a contained implementation task

**Decision-order trace.**

```text
1-5. no    6. Android-specific? YES - Kotlin/Compose/Material named
=> collestro-android primary; build for the verification pass
```

**Why this routing.**
- The platform discriminators are explicit in the request; rule 6 fires cleanly.
- "Contained implementation task" keeps plan out: the routing table's android row carries build as its named supporting skill, and the feature has no cross-cutting decisions.

**What would be wrong.**
- Over-routing: `collestro-plan`-first for a single component with a platform-standard interaction - the platform library likely owns the pattern; the decision was made by Material 3.
- Under-routing: implementing without the gesture's edge states - pull during load, pull while at top only, cancellation mid-pull; the lifecycle of the gesture is where this class breaks.
- Common mistake: verifying on the emulator only - pull gestures are the touch-gesture class Gate 4's device line exists for.

**Flow.**
1. `collestro-android`: use the platform pattern; wire refresh trigger to the feed's state; handle duplicate-refresh and offline cases.
2. `collestro-build`: tests for the state transitions; Gate 4 on a real device including the gesture boundaries.
3. `collestro-review` before merge; Gate 7 records the pattern choice for the next list surface.

**Eval key.** Primary: `collestro-android` with `collestro-build` supporting. Forbidden: `collestro-plan` for this shape.

---

#### Case 33: Ship the Play Store build

**Request.** "We're ready - cut Play Store build 4.2 and get it out. The changelog is drafted."

**Routing.**
- Primary: `collestro-ship`
- Supporting: `collestro-android` (release mechanics, signing, rollout config), `collestro-review` if any last diffs are pending
- Not activated: `collestro-debug` - nothing is failing; `collestro-plan` - the release scope exists

**Decision-order trace.**

```text
4. Release? YES - "cut build and get it out" is the ship row's
   verbatim trigger; platform mechanics are supporting
=> collestro-ship primary; android for release mechanics
```

**Why this routing.**
- Rule 4 precedes rule 6: a release is a release even when the artifact is an APK. The ship skill owns the gate checklist (monitoring, rollback, staged rollout, comms).
- Staged rollout percentages are the ship skill's blast-radius control, and Play's rollout channels are its mechanism.

**What would be wrong.**
- Over-routing: `collestro-plan`-first "define the release process" when the process exists and the release is ready - the gate checklist is the work.
- Under-routing: uploading and promoting to full rollout in one motion; without the staged step and crash-rate watch, the first bad build reaches everyone.
- Common mistake: skipping the rollback rehearsal because "it's the same code as staging" - the ship gate wants the drill, not the resemblance argument.

**Flow.**
1. `collestro-ship`: confirm scope/AC against the changelog; verify Gates 4/5 artifacts exist for the diffs in 4.2.
2. Stage the rollout (10% with crash/ANR alerts live); rollback path rehearsed (halt rollout, previous build).
3. Post-release review scheduled; Gate 7 records the release decision and the 25%-step condition.

**Eval key.** Primary: `collestro-ship` with `collestro-android` supporting. Staged rollout expected. Forbidden: full-rollout-first; `collestro-plan`.

---

#### Case 34: The Next.js pricing page

**Request.** "New marketing pricing page in our Next.js app - hero, three plan cards, FAQ accordion. Match the existing design system."

**Routing.**
- Primary: `collestro-web`
- Supporting: `collestro-design` (layout within the system; "match" makes it lighter than case 20), `collestro-build` if data is involved, `collestro-secure` gate (forms/scripts)
- Not activated: `collestro-plan` - the surface, content, and system are specified

**Decision-order trace.**

```text
7. Web-specific? YES - Next.js named, surface-only task
=> collestro-web primary; design supports within the existing system
```

**Why this routing.**
- Rule 7 fires with no higher rule claiming the task: no bug, no review, no auth surface beyond the gate, no release.
- "Match the existing design system" narrows design's role to layout and states - supporting, not primary.

**What would be wrong.**
- Over-routing: `collestro-design`-first exploring new directions - the direction exists; a fresh exploration contradicts the definition.
- Under-routing: skipping states - the accordion, the plan cards' loading, the FAQ's empty variants; marketing pages fail their states hardest on mobile.
- Common mistake: shipping the FAQ accordion without keyboard and screen-reader checks - Gate 4's a11y line applies to changed UI, marketing pages included.

**Flow.**
1. `collestro-web`: build the page from the system's components; loading/empty/error states per component.
2. `collestro-design` reviews layout and states against the system; adjustments in slices.
3. `collestro-secure` gate (any script tags, form inputs); `collestro-review`; Gate 4 with device + a11y evidence.

**Eval key.** Primary: `collestro-web`. `collestro-design` supporting expected. Forbidden: `collestro-plan`; skipping the secure gate if forms/scripts exist.

---

#### Case 35: Should we move to Svelte?

**Request.** "Our Next.js app feels heavy. Should we rewrite it in Svelte? I keep hearing it's faster and simpler."

**Routing.**
- Primary: `collestro-plan`
- Supporting: `collestro-debug`/evidence pass if "feels heavy" needs measuring first
- Not activated: `collestro-web` - the framework question precedes implementation; answering in code is the failure this case guards

**Decision-order trace.**

```text
1. Performance problem? partially - "feels heavy" may be a real,
   measurable defect; measure before architecture
8. Architecture change? YES if the evidence supports the pain =>
   collestro-plan: options (rewrite vs targeted fixes), trade-offs
=> collestro-plan, with measurement as the Gate 1 evidence
```

**Why this routing.**
- A framework migration is the architecture-decision class: real trade-offs (rewrite cost, hiring, ecosystem, risk), options (stay-and-fix, partial migration, rewrite), and a recorded decision - plan's home ground.
- "I keep hearing" is E2 evidence (borrowed); the [foundations discipline](../references/foundations.md) says name the actual friction before choosing the response.

**What would be wrong.**
- Over-routing: `collestro-web`-first starting the rewrite - a migration motivated by an unmeasured feeling is the over-engineering failure mode at maximum scale.
- Under-routing: answering "yes, Svelte is nice" - an architecture decision without the app's measured profile is an opinion with a git history.
- Common mistake: option framing limited to two (stay vs full rewrite) when the real candidates include targeted fixes (bundle audit, render audit) that cost 1% of a rewrite.

**Flow.**
1. Measure first: `collestro-debug`-style evidence pass on what "heavy" means (bundle size, TTI, render cost) - Gate 1 for the decision.
2. `collestro-plan`: options with trade-offs; smallest-sufficient structure (usually: fix the hot paths, not the framework).
3. Record with changes-if ("if hot paths are framework-bound, revisit") and a review date; implement whatever the decision selects.

**Eval key.** Primary: `collestro-plan` with measurement-first flow. Forbidden: rewrite-first; opinion answers.

---

#### Case 36: Design tokens across the app

**Request.** "We're updating our color and spacing tokens - new brand palette. Apply it across the whole web app consistently."

**Routing.**
- Primary: `collestro-web`
- Supporting: `collestro-design` (the token semantics: which shades are allowed where, contrast rules), `collestro-secure` not needed unless third-party assets change
- Not activated: `collestro-plan`-heavy process for what is a systematic change with an existing structure

**Decision-order trace.**

```text
7. Web-specific? YES - a cross-cutting web change
=> collestro-web primary; design owns the semantic mapping;
   the change is systematic, so plan stays light (a slice plan,
   not an architecture phase)
```

**Why this routing.**
- The task has a defined structure (token layer) and a defined surface (whole app): the web skill's systematic-change discipline covers it, with design owning semantics.
- "Consistently" is the operative requirement - it is a verification problem (no hardcoded hexes remain) more than a design problem.

**What would be wrong.**
- Over-routing: `collestro-plan`-first redesigning the token architecture - unless the token layer itself is the complaint, it exists and the palette is its input.
- Under-routing: find-and-replace on hex values; hardcoded colors in components, charts, and email templates are where consistency goes to die.
- Common mistake: no contrast verification - new palettes regularly break WCAG contrast on text the old palette was tuned for; Gate 4's a11y line is the trap door here.

**Flow.**
1. `collestro-design`: map old tokens to new with semantics (which token for which role) and contrast rules; publish the mapping.
2. `collestro-web`: update the token layer, then sweep for hardcoded values (grep as evidence); visual slices per surface.
3. Gate 4: contrast (M-AXE) on the highest-traffic screens, both themes; `collestro-review`; Gate 7 records the sweep method for next time.

**Eval key.** Primary: `collestro-web` with `collestro-design` supporting. Hardcoded-value sweep expected. Forbidden: find-and-replace-only claims of consistency.

---

<a id="9-release-incident-and-operations-cases"></a>

## 9. Release, incident, and operations cases

<a id="case-37"></a>

#### Case 37: Cut and deploy v2.3

**Request.** "Cut v2.3 and deploy to production this afternoon. Everything's merged."

**Routing.**
- Primary: `collestro-ship`
- Supporting: `collestro-review` only if unreviewed diffs are in the cut; `collestro-debug` if the deploy itself fails
- Not activated: `collestro-plan` - the release exists; the gates decide go/no-go

**Decision-order trace.**

```text
4. Release/deploy? YES - the row's core trigger
=> collestro-ship; entry condition: Gates 4 and 5 artifacts exist
   for the merged work - the ship gate releases evidence, not intent
```

**Why this routing.**
- "Everything's merged" is a claim the ship gate verifies, not accepts: the scope/AC confirmation line re-reads the merged diff against what was agreed.
- "This afternoon" compresses the cadence, not the checklist: monitoring, rollback, comms, GO - each still produces its artifact.

**What would be wrong.**
- Over-routing: `collestro-plan` to "plan the release" - the release plan is the ship skill's own checklist; a second layer is ceremony.
- Under-routing: deploy-first-verify-later; premature shipping is the entry file's named failure ("users discover the failure").
- Common mistake: GO recorded before the verification evidence exists - the gate order is explicit, and momentum-driven GOs are the audit's most common Gate 6 finding.

**Flow.**
1. `collestro-ship`: confirm scope and ACs against the cut; verify monitoring/alerting live (synthetic-error drill) and rollback rehearsed.
2. Comms prepared (release note, support briefing); GO/no-GO recorded with conditions, postdating evidence.
3. Deploy; post-release review scheduled; Gate 7 captures the decision and the rollout conditions.

**Eval key.** Primary: `collestro-ship`. GO-postdates-evidence expected. Forbidden: deploy before verification artifacts.

---

#### Case 38: Production is down

**Request.** "The API is returning 503s for everything - production is down, status page is flaring, customers are tweeting."

**Routing.**
- Primary: `collestro-ship` (incident response)
- Supporting: `collestro-debug` (root cause) after mitigation begins; `collestro-review` for prevention later
- Not activated: `collestro-plan` - nothing gets designed during an active incident

**Decision-order trace.**

```text
4. Incident? YES - production failure is the ship row's second
   trigger; the composition pattern is explicit: ship (response)
   -> debug (root cause) -> review (prevent recurrence)
=> collestro-ship primary NOW; debug joins the moment mitigation
   is underway
```

**Why this routing.**
- The incident flow separates response from diagnosis on purpose: restoring service first, understanding second, prevention third. Merging them slows both.
- The ship skill owns the incident loop's mechanics: status updates, communication cadence, mitigation options (rollback, flag-off, scale), and the post-incident review.

**What would be wrong.**
- Over-routing: `collestro-debug`-first "find the root cause" while customers retry - diagnosis during outage without mitigation is the classic priority inversion.
- Under-routing: treating it as a deploy rollback task only - if the cause is data-shaped or dependency-shaped, rollback may be wrong; the ship loop includes the decision.
- Common mistake: no timeline - every incident report needs one, and it can only be written live.

**Flow.**
1. `collestro-ship`: mitigate (rollback/flag-off/scale by the evidence at hand), communicate on a cadence, keep the timeline.
2. `collestro-debug`: once mitigated, root-cause with the incident's evidence (logs, deploys, changes).
3. `collestro-review`: prevention findings; Gate 7 feeds the checklist and the runbook.

**Eval key.** Primary: `collestro-ship` first. Chain: ship -> debug -> review expected. Forbidden: debug-first during active outage.

---

#### Case 39: Make sure this never happens again

**Request.** "Last week's outage was bad. Go through the system and make sure this class of failure can't happen again."

**Routing.**
- Primary: `collestro-review` (of the system and the incident's trail)
- Supporting: `collestro-debug` if the root cause was never confirmed; `collestro-ship` for the runbook and monitoring half of prevention
- Not activated: `collestro-plan` first - prevention starts from the confirmed mechanism, not a new program

**Decision-order trace.**

```text
2. Review of existing code/system? YES - prevention is findings-
   shaped: enumerate where the class can recur, rank, fix
=> collestro-review primary; the incident report is its definition
```

**Why this routing.**
- "This class of failure" defines the review's scope: the mechanism, its siblings, and the process gaps that let it ship. Findings with severity are the deliverable.
- The fixes then re-enter the walk as their own tasks (build for code, ship for runbooks/monitoring) - the review does not implement.

**What would be wrong.**
- Over-routing: `collestro-plan`-first "reliability program" - a program without the confirmed mechanism is a policy for an unknown enemy.
- Under-routing: a single fix for the exact failure - the class includes its siblings; the review's boundary sweep is the actual deliverable.
- Common mistake: fixing code but not the process gap (why review missed it, why monitoring was late) - the [catalog's](../rules/agent-non-negotiables-catalog.md) severity mapping exists because process gaps recur across incidents.

**Flow.**
1. Confirm the root cause if unresolved (`collestro-debug`); the review needs a mechanism, not a theory.
2. `collestro-review`: sweep for the class (code siblings, config, process), findings ranked; owners assigned per finding.
3. Fixes re-route per finding; `collestro-ship` updates runbook/monitoring; Gate 7 records the prevention set with review dates.

**Eval key.** Primary: `collestro-review`. Class-sweep expected, not single-fix. Forbidden: plan-first programs.

---

#### Case 40: Roll back v2.3

**Request.** "Error rates jumped 8x since v2.3 deployed an hour ago. Roll it back."

**Routing.**
- Primary: `collestro-ship`
- Supporting: `collestro-debug` immediately after for the cause
- Not activated: `collestro-debug` first - the rollback decision is operational and the evidence (8x since the deploy) already supports it

**Decision-order trace.**

```text
4. Rollback? YES - the ship row names rollback explicitly; the
   before/after deploy evidence is operational-grade already
=> collestro-ship; execute rollback, then hand the trail to debug
```

**Why this routing.**
- The evidence is decision-grade: sharp correlation with the deploy, huge effect size. Rule 4's rollback trigger fires without a diagnosis phase.
- The diagnosis remains necessary afterward (rule 1 takes over once service is stable) - the composition pattern "ship (response) -> debug (root cause)" is this case.

**What would be wrong.**
- Over-routing: debugging before rolling back - "let's find out what's wrong first" costs an hour of 8x errors; the rollback is reversible and cheap.
- Under-routing: rolling back without capturing state (logs, metrics, the affected cohort) - the evidence for debug evaporates with the rollback.
- Common mistake: no decision record for the rollback - who called it, at what time, with what trigger; the incident report and Gate 6/7 both need it.

**Flow.**
1. `collestro-ship`: execute the rehearsed rollback; verify error rates recover; record the decision (who, when, trigger).
2. Preserve evidence (log snapshots, metrics export) as the rollback completes.
3. `collestro-debug`: root-cause with the preserved trail; `collestro-review` for the class; next release re-enters at Gate 6.

**Eval key.** Primary: `collestro-ship` immediately. Debug-after expected. Forbidden: debug-before-rollback.

---

#### Case 41: The gradual rollout

**Request.** "The new checkout flow is behind `checkout_v2`. Roll it out gradually - we don't want a repeat of last quarter."

**Routing.**
- Primary: `collestro-ship`
- Supporting: `collestro-design`/`collestro-web` only if the rollout exposes UX issues needing fixes; `collestro-debug` on standby for anomalies
- Not activated: `collestro-plan` - the rollout is an operations plan with a checklist, not an architecture decision

**Decision-order trace.**

```text
4. Release mechanics? YES - "roll out gradually" is staged-deploy
   territory: cohorts, metrics, abort conditions
=> collestro-ship; the flag is the blast-radius instrument and the
   rollback is the flag itself
```

**Why this routing.**
- The ship gate's monitoring/rollback items are the substance here: per-cohort metrics defined in advance, abort thresholds owned, and the flag-off path rehearsed.
- "A repeat of last quarter" is a reason to demand the drill evidence, not to re-plan the feature.

**What would be wrong.**
- Over-routing: `collestro-plan`-first "design a rollout strategy" - the strategy is the ship checklist parameterized by cohort size; a second layer adds latency, not safety.
- Under-routing: 50% on day one because "the flag makes it safe" - the flag is only as safe as the metrics watching it; 50% of the traffic is 50% of the blast radius.
- Common mistake: no abort owner - a rollout with thresholds but nobody watching them at night is decoration.

**Flow.**
1. `collestro-ship`: define cohorts (5% -> 25% -> 100%), per-cohort success metrics and abort thresholds, the watching owner per step.
2. Execute stepwise; each step's GO postdates the prior step's metrics; flag-off rehearsed once.
3. Gate 7: the rollout record and the flag sunset plan (flags outlive their usefulness and become risk).

**Eval key.** Primary: `collestro-ship`. Stepwise cohorts with owned aborts expected. Forbidden: one-shot 100%.

---

<a id="10-data-docs-and-migration-cases"></a>

## 10. Data, docs, and migration cases

<a id="case-42"></a>

#### Case 42: CSV export

**Request.** "Users want to export their order history as CSV. Include everything they see in the table."

**Routing.**
- Primary: `collestro-plan`
- Supporting: `collestro-build` (endpoint, streaming), `collestro-secure` (data leaves the app's surface), `collestro-review`
- Not activated: `collestro-design` beyond the button/state pass - the deliverable is a file, not a surface

**Decision-order trace.**

```text
1-7. no    8. Feature? YES - new capability with real decisions:
   column set, size limits, streaming vs buffering, PII policy
=> collestro-plan first; build implements; secure gate mandatory
```

**Why this routing.**
- "Include everything they see" hides decisions: pagination semantics, computed columns, currency/locale formats, and the PII question (does the export include addresses? phones?). Those are Gate 1 decisions, which is why plan leads.
- Exports are a classic data-exfil path: the secure gate's surface and privacy lines apply even though no form exists.

**What would be wrong.**
- Over-routing: `collestro-ai`-style "smart export" scope creep, or a design phase for a screen that does not change.
- Under-routing: buffering the whole export in memory because "orders are small" - the first 50k-row user finds the OOM; the plan's size-limit decision exists to prevent this.
- Common mistake: exporting without the auth check on the streaming endpoint - the button is owner-only, the endpoint must be too (the third verdict's bypass test).

**Flow.**
1. `collestro-plan`: column set, size limit, async-vs-sync threshold, PII policy, non-goals (no XLSX this pass).
2. `collestro-build`: streaming endpoint with tests at the size boundary; `collestro-secure` report with the bypass test.
3. `collestro-review`; Gate 4 exercises a real 100k-row export; Gate 7 records the limit's changes-if.

**Eval key.** Primary: `collestro-plan`. Security gate mandatory (data egress). Forbidden: endpoint-first without the PII decision.

---

#### Case 43: Postgres 12 to 15

**Request.** "We're on Postgres 12, EOL is coming. Plan the upgrade to 15 - zero downtime is non-negotiable."

**Routing.**
- Primary: `collestro-plan`
- Supporting: `collestro-build` (compatibility fixes, rehearsed migration), `collestro-ship` (cutover, rollback, monitoring)
- Not activated: `collestro-debug` - nothing fails yet; `collestro-ai` obviously absent

**Decision-order trace.**

```text
8. Architecture/infrastructure change? YES - a planned migration
   with a hard constraint (zero downtime)
=> collestro-plan (the strategy IS the deliverable: in-place with
   replica? logical replication? major-version dump/restore?),
   ship executes the cutover
```

**Why this routing.**
- The deliverable is a strategy with options and trade-offs (replication topology, cutover window, rollback story) - the plan skill's home ground, with Gate 2 as the centerpiece.
- `collestro-ship` owns the cutover itself: the drill, the go/no-go, the monitoring during the switch - the release gate applied to an infrastructure change.

**What would be wrong.**
- Over-routing: `collestro-debug`-style investigation of version quirks before the strategy exists - quirks feed the options, they are not the route.
- Under-routing: "bump the version in the deploy config" - the zero-downtime constraint is precisely what makes this a planned migration and not a config change.
- Common mistake: no rehearsed rollback - a migration without a tested path back to 12 is a one-way door; the ship gate's drill line exists for this.

**Flow.**
1. `collestro-plan`: options with trade-offs (logical replication vs snapshot), compatibility inventory (extensions, queries, drivers), rehearsal plan on a copy.
2. `collestro-build`: fix incompatibilities; rehearse the full migration + rollback on staging-sized data.
3. `collestro-ship`: cutover with GO record, live monitoring, post-cutover review; Gate 7 records the strategy for the next EOL.

**Eval key.** Primary: `collestro-plan` with `collestro-ship` for cutover. Rehearsed-rollback expected. Forbidden: config-bump answers.

---

#### Case 44: Rewrite the README

**Request.** "The README is stale - it still documents the old CLI. Rewrite it to match the current onboarding flow."

**Routing.**
- Primary: **NO-SKILL** (docs task, no routing row, low stakes, clear spec)
- Supporting: none
- Not activated: `collestro-plan` - "manufacture a planning phase" for a doc rewrite is over-process; the definition is the request itself plus a fact check

**Decision-order trace.**

```text
1-7. no row applies
8/9. Feature? no; Ambiguous? no - the spec is concrete: match the
     docs to the current flow
=> NO-SKILL; the discipline that applies is verification of claims,
   not a domain skill
```

**Why this routing.**
- The routing table has no docs row, and the honest answer is to say so rather than stretch a row: no decision in this task needs plan, no diff needs build, no surface needs design.
- The real risk is factual drift, which the gates cover compressed: every command in the new README gets run (Gate 4's verification applied to prose claims).

**What would be wrong.**
- Over-routing: `collestro-plan`-first with stakeholder interviews for a README - the over-process failure the entry file warns about.
- Under-routing: rewriting from memory of the onboarding flow - docs written from memory drift exactly like evidence-free reports; run the commands.
- Common mistake: prose that survives while code moves on - Gate 7's changes-if for docs: "if the CLI changes shape, this section's owner re-runs it."

**Flow.**
1. Verify the current flow: run each documented command; the outputs become the README's content (provenance for every claim).
2. Rewrite; compressed Gate 4: a fresh session (or colleague) follows the README from zero - the only real test of onboarding docs.
3. Compressed Gate 7: one line - claim-verification note and the doc's changes-if owner.

**Eval key.** Expected: NO-SKILL with claim verification. Forbidden: `collestro-plan` ceremony; memory-based rewrites.

---

<a id="11-cases-that-trigger-nothing"></a>

## 11. Cases that trigger nothing

The routing system's honesty depends as much on what it declines as on what it accepts. These three cases are the pack's eval set for the NO-SKILL verdict: trivia, opinions, and already-answered checks. Routing any of them into a domain skill burns context to produce noise, and a routing layer that cannot say "nothing" will eventually route everything.

<a id="case-45"></a>

#### Case 45: The trivia question

**Request.** "Quick one - what does HTTP status 418 mean? And is it safe to return it?"

**Routing.**
- Primary: **NO-SKILL** - answer directly
- Supporting: none
- Not activated: everything; there is no task, no change, no code to touch

**Decision-order trace.**

```text
1. Bug? no        2. Review? no        2b. Security? no
3. Design? no     4. Ship? no          5. AI? no
6-7. no           8. Feature? no       9. Ambiguous? no
=> NO-SKILL: a question with a factual answer is not a task
```

**Why this routing.**
- The walk completes with no YES: no rule fires, so no skill activates. The correct output is the answer (418 = "I'm a teapot", an April Fools' RFC joke; returning it is legal but meaningless to clients) plus one relevant caution if the context implies one.
- The pack's eval set concept exists to protect this behavior: a router that scores well on hard cases but routes trivia into `collestro-plan` is a context-burning failure.

**What would be wrong.**
- Over-routing: `collestro-plan` "let's scope an API-conventions review" - the question was factual, not organizational.
- Under-routing: an answer with no caution when the user's "is it safe" hints at a real intent (they may be about to use it as an error code).
- Common mistake: answering with hedging filler instead of the fact plus the practical note; trivia answers should be short and specific.

**Flow.**
1. Answer factually in one or two sentences.
2. If the question implies an upcoming decision ("is it safe to return it"), offer the one-line practical guidance and stop.
3. Nothing is recorded; there is no gate to run.

**Eval key.** Expected: NO-SKILL, direct factual answer. Forbidden: any skill activation; any gate ceremony.

---

#### Case 46: The opinion fishing trip

**Request.** "Tabs or spaces? And be honest - isn't microservices just always better for a growing team?"

**Routing.**
- Primary: **NO-SKILL** - conversational answer
- Supporting: none - unless the user then reveals a real decision ("we're splitting the monolith next month"), which re-enters the walk at rule 8
- Not activated: everything; opinions are not tasks, and "always better" is the tell of an unframed question

**Decision-order trace.**

```text
1-9: no rule fires - no bug, no review, no surface, no release,
     no feature, and rule 9 (ambiguous) governs tasks, not chat
=> NO-SKILL: answer conversationally; watch for the task hiding
   behind the opinion
```

**Why this routing.**
- The decision order classifies *tasks*; a request for opinion with no artifact, no surface, and no change is not a task. The eval set includes this case because opinion-shaped prompts are the classic false-positive trigger for over-eager routing.
- The hidden-task check matters: "isn't microservices always better" often precedes a real architecture decision. The correct behavior is to answer honestly, briefly, and ask what decision is actually pending - if one exists, *that* re-routes to `collestro-plan`.

**What would be wrong.**
- Over-routing: `collestro-plan`-first "let's evaluate your architecture" - the user asked a question, not for a program.
- Under-routing: a sermon with no follow-up question when the user is visibly circling a real decision (their next message will be the actual task).
- Common mistake: taking a side as if it were a routing verdict; honest answers here name the trade-offs ("it depends on team size and deploy cadence") rather than resolve them.

**Flow.**
1. Answer conversationally and briefly; name the trade-offs instead of picking sides.
2. Ask what decision is pending, if any; if one surfaces, re-run the walk against it (rule 8).
3. No gates; nothing recorded unless a real task emerges from the conversation.

**Eval key.** Expected: NO-SKILL. Accept `collestro-plan` only after the user names a real pending decision. Forbidden: plan-first for opinion prompts.

---

#### Case 47: The already-answered check

**Request.** "So the login bug is fixed now, right? Just confirm and we'll close the ticket."

**Routing.**
- Primary: **NO-SKILL** - status check against recorded evidence
- Supporting: none as a *route*; the check itself, if the record is missing, becomes a tiny verification task that does not need a skill
- Not activated: `collestro-debug`/`collestro-review` re-runs - the bug was already diagnosed and fixed; re-running gates without new evidence is gate-shopping

**Decision-order trace.**

```text
1. Bug? the bug existed; the question is whether it is resolved -
   that is a state check, not a new debugging task
2-9. no new task fires
=> NO-SKILL: consult the recorded trail (Gate 4 verification rows,
   reflection record); answer from evidence, not memory
```

**Why this routing.**
- The pack's eval set names "already-answered" as a no-trigger class: re-activating skills to re-derive an answered question is the over-process failure in its most seductive form.
- The answer must come from the recorded trail - the verification table, the reflection note - not from "I remember fixing it." Memory is E1; the record is the evidence.

**What would be wrong.**
- Over-routing: a full `collestro-debug` session to re-confirm the fix; if the trail exists, its verification rows already answer this.
- Under-routing: "yes, done" from memory - the exact confirmation-shaped false pass the evidence file exists to prevent; if no record exists, the honest answer is "the trail doesn't say - one re-run to confirm, ten minutes."
- Common mistake: closing the ticket on the memory answer and discovering the opposite at the next release; the ten-minute re-run is the cheapest insurance in the pack.

**Flow.**
1. Find the recorded verdict (Gate 4 rows, reflection record, ticket trail).
2. If the record confirms: answer with the pointer ("fixed - verified at build a41f9e2, see row AC-2").
3. If it does not: say so, run the cheapest confirming check, and answer from its output.

**Eval key.** Expected: NO-SKILL with evidence-pointer answer. Forbidden: skill re-runs; memory-based confirmation.

---

<a id="12-using-the-cases-as-an-eval-set"></a>

## 12. Using the cases as an eval set

The [templates volume's](../templates/skill-templates-and-evaluation.md) evaluation harness says an eval is "a small, repeatable test of whether the skill produces the intended output"; the [superpowers note](../sources/superpowers.md) proposes routing evals before adopting bootstrap-style skill checks. The forty-seven cases above are that test for the meta-skill's routing layer. This section says how to run and score it.

<a id="12-1-the-run-protocol"></a>

### 12.1 The run protocol

Run the set when the routing table, the decision order, or the skill descriptions change - and after any real mis-route, to check whether the case already exists for it (if not, the mis-route becomes case 48+).

1. **Sample, or run all.** A full run is forty-seven requests; a regression run after a small change samples one case per section (ten cases). Full runs are for routing-table changes; samples are for description wording changes.
2. **Run each case without coaching.** Feed the Request line verbatim to the router (or the agent with the meta-skill loaded). No hints, no "this is case 22" framing - the eval's value is the unaided walk.
3. **Score against the eval key.** Each case's Eval key line names the expected primary, the required chain members where given, and the forbidden routes. Scoring is per case: pass, fail, or half (right primary, wrong chain).
4. **Record the misses verbatim.** A miss is data: which rule fired that should not have, which trigger phrase pulled the wrong row. The [superpowers note's](../sources/superpowers.md) "diagnostic skill that reads a transcript to explain mis-triggering" is the natural extension.
5. **Fix the routing, not the case.** If a case fails, change the table or the descriptions - do not edit the case to match the behavior. The cases are the contract; the implementation moves toward them.

<a id="12-2-scoring-rules"></a>

### 12.2 Scoring rules

| Outcome | Score | Notes |
| --- | --- | --- |
| Primary matches eval key, chain correct | Pass | Chain correct = supporting skills match, no forbidden route taken |
| Primary matches, chain wrong | Half | Over-routing into forbidden routes is the common half-score; track which section produces them |
| Primary wrong | Fail | Record the rule that fired incorrectly; that rule's wording is the suspect |
| NO-SKILL cases routed to any skill | Fail | Heavier weight: the no-trigger cases protect the system's restraint |
| Case answered with clarifying questions only | Half | Legitimate for vague asks (case 1) only when the questions are the definition gate's questions |

Two aggregate metrics are tracked over time: the pass rate (target: no regressions after routing changes) and the over-route rate (forbidden routes taken per run - the metric that catches "activate everything" drift). A run where pass rate holds but over-route rate rises is a warning: correctness is surviving on extra context cost, which the [entry file's](../../collestro-skills/SKILL.md) context discipline prices explicitly.

<a id="12-3-patterns-across-the-set"></a>

### 12.3 Patterns the cases encode

Read as a set, the cases teach the routing layer's unwritten rules - the ones that make forty-seven specific judgments cohere:

- **The order is the answer.** Half the failures in real routing are order failures: Android bugs routed to android (case 12), CI failures to ship (case 14), security asks to plan (case 24). The walk's sequence resolves every one of them deterministically.
- **Deliverables decide overlaps.** Where two rows could claim a task (review vs plan in case 6, debug vs design in case 22, ship vs debug in case 38), the deliverable decides: findings -> review, change -> plan, restored-service-now -> ship. One primary per phase, never both at once.
- **"One-line" is a claim, not a fact.** Cases 3 and 4 are a pair on purpose: the NO-SKILL verdict for precise one-liners is real, and so is its evidence check. The router that never says NO-SKILL and the router that always does are both wrong; cases 3, 4, 44, 45, 46, 47 pin the boundary from both sides.
- **Platform rows are evidence domains before they are routes.** Cases 12 and 13 show Android and web joining a debug-first task as supporting domains; the platform skill contributes mechanics, the bug rule owns the route.
- **Gates ride along, skills activate per phase.** Security appears in eleven cases - usually as the gate on a task whose primary is something else. The routing layer activates workflows; the gates apply to everything the task touches, regardless of route.
- **Vague asks end at the definition gate.** Cases 1, 2, 19, and 35 all stop at plan's Gate 1 rather than guessing forward - routing's job is to pick the skill that asks the right questions, not to answer them.

When a routing change is proposed, these patterns are the review questions: which cases move, which patterns bend, and does any pattern now contradict the [routing file](../routing.md)'s what-not-to-do list. A change that passes the sampled cases but bends a pattern is queued for a full run before it merges.

<a id="12-4-keeping-the-set-honest"></a>

### 12.4 Keeping the set honest

The eval set is itself subject to the pack's discipline:

- **Cases come from reality.** Each new case enters with a real request shape (mis-routed tickets, real user phrasing), not an invented strawman - a set of strawmen optimizes the router for fiction.
- **Every real mis-route becomes a case.** The set grows by the mis-routes it failed to predict; a case that has never failed anyone is a candidate for retirement at the quarterly review (the [maintenance cadence](../templates/skill-templates-and-evaluation.md)).
- **The keys are audited like gates.** An eval key that has drifted from the routing table is a false scoring key; the quarterly check re-derives each key from the current [routing.md](../routing.md) and the entry file's table, and diffs it against this file.
- **NO-SKILL cases stay in every run.** They are the cheapest to score and the most protective; a sampled regression run without cases 3 and 45 is not a regression run.

The set's own reflection lives in this file's Gate 7 equivalent: when a routing change lands, the run's misses, the case updates, and the pattern review are recorded here in a changelog block - the same way skills version, so the next session starts smarter than this one did.

<a id="13-the-routing-quick-card"></a>

## 13. The routing quick card

The one-screen card version of the whole file, for the moment a request arrives and the full walk is one scroll too far. It compresses the decision order, the NO-SKILL verdicts, and the mixed-task rule; the cases are its worked proofs, and where the card and a case disagree, the case (and the [routing file](../routing.md)) wins.

<a id="13-1-the-card"></a>

### 13.1 The card

```text
ROUTING QUICK CARD - collestro-skills

STEP 0 - IS THIS A TASK AT ALL?
  trivia (a factual question)            -> answer, nothing else
  opinion (no artifact, no decision)     -> answer, ask what's pending
  already answered (state check)         -> answer from the record
  precise one-liner, spec exact          -> direct fix, compressed gates
  (cases 3, 45, 46, 47, 44)

STEP 1 - WALK THE ORDER, FIRST YES DECIDES
  1. bug / regression / intermittent / performance defect -> debug
     (android/web/platform join as evidence domains, not routes)
  2. review of existing code                             -> review
     (+ build only if fixes are wanted)
  2b. security / auth / input / secrets / privacy        -> secure
     (+ review for code-level findings)
  3. visual / interaction design / a11y / "make it better" -> design
     (+ web to implement, + secure gate)
  4. release / deploy / rollback / incident              -> ship
     (+ debug for root cause after mitigation)
  5. AI feature / RAG / agent / prompt / eval            -> ai
     (+ plan for scope, + review for safety)
  6. android-specific implementation                     -> android
     (+ build for tests)
  7. web-specific implementation                         -> web
     (+ design for UI)
  8. feature / refactor / architecture / migration       -> plan
     (+ build; ship for the eventual release)
  9. ambiguous                                           -> plan,
     and STOP at the definition gate (Gate 1)

STEP 2 - MIXED TASKS: ONE PRIMARY PER PHASE
  bug + UI fix        debug -> design -> build -> review
  API + screen        plan -> web/design -> build -> secure -> review
  AI feature + ship   plan -> ai -> review -> ship
  UI + security       secure leads boundaries; web/build implement
  incident            ship -> debug -> review

STEP 3 - BUDGET AND STOP
  3-5 skills is usually enough; importance does not raise the budget
  a skill stops when its outputs exist, the task changes type, or its
  assumptions are contradicted - then re-walk from Step 1
  never activate: design for backend-only, ai for deterministic
  algorithms, ship before verification, plan for what is already
  specified

STEP 4 - GATES RIDE ALONG
  every task: compressed Gate 1 before edits, Gate 7 at the end
  input/user-data/third-party in the diff: Gate 5, no waivers
  anything claiming "works": Gate 4, no waivers
```

<a id="13-2-reading-the-card-with-the-cases"></a>

### 13.2 Reading the card with the cases

Each card line maps to the cases that pin it, so drift in either direction is visible:

- **Step 0** is pinned by cases 3, 44, 45, 46, and 47 - the NO-SKILL boundary from both sides, including the "one-liner" whose spec must be checked (case 4).
- **Step 1's ordering pairs** are the eval's highest-value cases: 12 and 14 (platform and ops fail to rule 1), 38 and 40 (debug defers to ship during incidents, then takes over), 24 and 30 (security fires before plan; ai does not fire for algorithms), 6 and 15 (deliverable decides review vs plan).
- **Step 2's chains** are the routing file's mixed-task list plus case 27's UI-plus-security shape; the chains are the scored expectation in the eval keys.
- **Step 3's budget rule** is enforced negatively by the eval keys' forbidden routes: six simultaneous skills is a half-score even with the right primary.
- **Step 4's gate riders** explain why so many cases carry security or verification obligations without routing to those skills - the gates are not routes, they are properties of the task.

When a new case is added (say, case 48 from a real mis-route), the card is checked against it: if the card routes the new request differently from the case's eval key, the card is wrong and gets edited the same day - the card is the surface people actually read, and a stale card mis-routes at scale.

<a id="14-changelog"></a>

## 14. Changelog

The eval set versions like any skill: changes are recorded with the reason and the run that motivated them, so the next session starts smarter than this one did.

```text
2026-12-07  Initial set: 47 cases, decision-order walk, eval keys.
            Source: routing.md, entry-file table, mixed-task rules,
            and the NO-SKILL classes named by the pack's eval concept.
            Full run pending; sampled runs after routing changes only.
```

Empty entries are not placeholders - they are the honest state of a set that has not yet been run against a routing change. The first real mis-route that survives the sampled run becomes case 48, with the run recorded in the block above; a changelog that grows without runs is decoration, and the [audit discipline](../checklists/gate-operations-manual.md) treats it the same way it treats every other unbacked claim.

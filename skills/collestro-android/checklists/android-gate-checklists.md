# Android Gate Checklists

Collestro Android -- gates layer. Ten printable checklists that convert the laws in `../laws/android-architecture-laws.md` and the rules in `../rules/android-rule-catalog.md` into pass/fail decisions with evidence. A gate is how a workflow in `../workflows/android-feature-workflows.md` ends, how a risky PR merges, and how a release ships; each gate below is written to be printed or pasted into a PR template and marked by hand.

This file does not restate the laws or the rules: items cite them by ID, and the explanation behind every item lives one relative link away. Where an item names an annotated pair, the pair is in `../examples/annotated-kotlin-examples.md`; where a question needs a short answer, `../faq/android-faq.md` has it.

## Table of contents

- [1. How this pack marks gates](#1-how-this-pack-marks-gates)
- [2. Pre-flight checklist](#2-pre-flight-checklist)
- [3. Architecture gate](#3-architecture-gate)
- [4. Compose UI gate](#4-compose-ui-gate)
- [5. Concurrency gate](#5-concurrency-gate)
- [6. Networking gate](#6-networking-gate)
- [7. Dependency injection gate](#7-dependency-injection-gate)
- [8. Test gate](#8-test-gate)
- [9. Performance gate](#9-performance-gate)
- [10. Security gate](#10-security-gate)
- [11. Release gate](#11-release-gate)
- [12. Gate summary and cross-references](#12-gate-summary-and-cross-references)
- [13. Gate run log](#13-gate-run-log)
- [14. Cadence and ownership](#14-cadence-and-ownership)
- [15. Adapting this pack to a project](#15-adapting-this-pack-to-a-project)
- [16. The items most often argued](#16-the-items-most-often-argued)
- [17. Printing and pasting guidance](#17-printing-and-pasting-guidance)
- [18. A worked gate run](#18-a-worked-gate-run)
- [19. Gate-to-FAQ and troubleshooting map](#19-gate-to-faq-and-troubleshooting-map)
- [20. Honesty drills: scenario, mark, reasoning](#20-honesty-drills-scenario-mark-reasoning)
- [21. The quick gate for small PRs](#21-the-quick-gate-for-small-prs)
- [22. Item index by ID](#22-item-index-by-id)
- [23. Summary](#23-summary)

## 1. How this pack marks gates

### 1.1 The three marks

Every item receives exactly one mark:

- **PASS** -- the item is satisfied and the evidence named on the item exists and is attached. PASS without evidence is not PASS; it is an unverified claim.
- **FAIL** -- the item is not satisfied. Every FAIL needs either a fix in the same PR or a written exception: the law or rule ID, the reason, the compensating control, and an expiry date. A FAIL with no note blocks the gate.
- **N/A** -- the item genuinely cannot apply to this change. N/A needs a one-line reason that a reviewer can refute. N/A is not a soft PASS; it is a claim that the item's risk is structurally absent.

An item left unmarked is treated as FAIL at tally time. There is no fourth mark; "deferred" is FAIL with an expiry, "unknown" is FAIL pending evidence.

### 1.2 Evidence expected

Each item carries an "Evidence expected" line naming the artifact that proves it: a CI job, a command with its expected output, a screenshot, a trace file, or a code excerpt with the path. The evidence rule is simple: if you cannot attach it, the item is not PASS. Evidence from a debug-only environment (an emulator with `allowMainThreadQueries()`, a device with developer settings that hide jank) does not satisfy items that name release or real-device conditions.

When an item cites an annotated topic from `../examples/annotated-kotlin-examples.md`, the evidence is the code matching that shape plus whatever test or CI artifact the item names. A topic match alone is shape evidence, never behavioral evidence.

### 1.3 N/A honesty

The rule for N/A, stated bluntly: **an N/A without a refutable reason is a FAIL.** Three honesty checks for every N/A:

1. Is the reason structural ("no network layer exists in this module") rather than behavioral ("we think it is fine")?
2. Would the item apply after the next two planned features? If yes, it is not N/A, it is deferred, which is FAIL with an expiry.
3. Does the reason survive being read by someone who did not write the PR? N/A reasons are written for the reviewer, not the author.

MUST-rule items (severity table in `../rules/android-rule-catalog.md`, section 2) cannot take N/A at all -- only a recorded exception in the PR can excuse them. SHOULD-rule items may take N/A with a reason, and the tally counts them separately.

### 1.4 Who marks, when, and what blocks

- The **author** marks every item with evidence attached before requesting review; an unmarked gate handed to a reviewer is returned unread.
- The **reviewer** challenges marks, not opinions: the conversation is about evidence, and the fastest way to end a debate is to run the named command.
- A gate **blocks** while any item is FAIL without a written exception. A gate **passes** when PASS and justified N/A cover every item and the tally card is filled.
- Gates run at the cadence named in section 12; the pre-flight gate runs before work starts, the others before merge or before release, per their "when to run" lines.

### 1.5 The tally card

Copy this card to the end of each completed gate:

```text
GATE: ____________ (pre-flight / architecture / compose / concurrency /
networking / DI / test / performance / security / release)
Date: ______   PR or build: ______   Marker: ______

Items total: ____   PASS: ____   FAIL: ____   N/A: ____

FAIL notes (rule ID + one line each):
  1. ______________________________________________________________
  2. ______________________________________________________________

N/A reasons (item ID + one line each):
  1. ______________________________________________________________
  2. ______________________________________________________________

Exceptions recorded (law/rule ID, compensating control, expiry):
  1. ______________________________________________________________

Result: BLOCKED until all FAILs are fixed or excepted / GATE PASSED
Signature: ____________________
```

### 1.6 Marking edge cases, worked

- **Item passes today, CI red yesterday.** Evidence is current: re-run the job, then mark PASS. Stale evidence is how gates decay.
- **Two markers disagree on one item.** The tie-breaker is the rule's verification method (`../rules/android-rule-catalog.md`), not seniority; if the method itself is ambiguous, that is a rule bug to file.
- **An item is partially satisfied.** It is FAIL. PASS is binary; partial satisfaction is a fix list, and the fix list goes in the PR description.
- **The evidence is a promise** ("we will add the test next sprint"). FAIL with an expiry if the exception is granted; otherwise the item blocks.
- **A whole gate seems irrelevant** (the networking gate for a pure UI tweak). Run it anyway with N/A per item and structural reasons; the act of marking is what catches the surprise (the "UI tweak" that touches a data class the network layer serializes).

## 2. Pre-flight checklist

**Purpose.** Run before feature work starts, not after: the pre-flight list catches environment, dependency, and decision gaps that would otherwise surface mid-implementation as rework. It is the checklist form of the pre-flight questionnaires in `../workflows/android-feature-workflows.md` section 13 -- the questionnaire asks the questions, this list records the answers as marks.

**When to run.** Once per feature branch, before the first commit; re-run on re-planning.

**Scope.** Project-level facts and decisions; nothing here inspects code yet.

- [ ] **PF-01** (workflow preconditions) The feature's entry point is decided: which route or deep link opens it.
  Evidence expected: one line in the ticket naming the route and the screen that navigates to it.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-02** (LAW-03, workflow 1 precondition) The data owner exists: the repository or use case that will supply the screen's data is identified, or its creation is an explicit step in the plan.
  Evidence expected: the plan names the repository class and its source of truth.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-03** (R-AND-13) The state machine is derivable: loading, empty, error (retryable and not), and ready are listable for this screen today, even if design is rough.
  Evidence expected: the four variants written in the ticket or a linked note.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-04** (LAW-04) Process-death behavior is decided: what this screen must restore after the process is killed.
  Evidence expected: one line naming what goes through SavedStateHandle or rememberSaveable.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-05** (R-AND-24, R-AND-47) Dispatcher and clock injection points exist in the modules this feature touches.
  Evidence expected: the qualifier or provider class path; new features do not introduce new hard-coded dispatchers.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-06** (R-AND-48) The DI graph compiles (Hilt) or verifies (Koin `verify()` / `checkModules`) on the current main branch.
  Evidence expected: green CI job or a local build log from `main`.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-07** (R-AND-28) If the feature adds network calls: timeouts, retry bounds, and error mapping are planned per topic 7 of `../examples/annotated-kotlin-examples.md`.
  Evidence expected: the plan names the repository method and its result type.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-08** (R-AND-38) If the feature adds persistence: schema change plan exists (new table or column, migration version, exported schema committed).
  Evidence expected: the planned schema delta written in the ticket.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-09** (LAW-14) Compatibility surface checked: routes, deep links, and serialized models this feature adds or changes are listed for the release notes.
  Evidence expected: the compatibility list in the ticket.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-10** (R-AND-59) A target device class is named for performance measurement (the low-end reference device and its OS version).
  Evidence expected: the device or emulator profile recorded in the ticket.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-11** (R-AND-49) Test plan sketched per layer: which JVM tests, which instrumented tests, which Compose tests this feature needs.
  Evidence expected: the test plan list in the ticket.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-12** (security workflow) If the feature handles credentials, tokens, or PII: the storage and redaction plan is written before implementation.
  Evidence expected: the plan names the storage mechanism and the log-redaction points.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-13** (R-AND-44) No new DI framework, no second networking stack, no second persistence stack is being introduced by this feature.
  Evidence expected: the dependency list of the branch's build files, diffed against main.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **PF-14** (workflows section 15) Sequencing decided: which workflow (1-9) this feature follows and which workflows it composes with.
  Evidence expected: the workflow IDs named in the ticket.
  Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** PF-02 and PF-03 failing together ("we will figure out the data while we build the UI") predicts a screen that grows booleans and direct network calls; PF-06 failing predicts a broken graph discovered at first launch; PF-10 missing predicts "it felt fine on my flagship".

**Exit criteria.** All items PASS or structurally N/A. A FAIL here is a planning gap, not a code defect: fix the plan, not the gate.
## 3. Architecture gate

**Purpose.** Proves the layer and module structure holds for this change: dependencies point inward, the domain stays pure, screens own one state, and nothing new leaks framework types downward. It is the gate form of LAW-01, LAW-03, and LAW-13.

**When to run.** On every PR that adds or moves a class across layers, adds a module, or changes a public model.

**In scope.** Package and module boundaries, state ownership, event flow direction, model placement. **Out of scope.** UI internals (compose gate), concurrency details (concurrency gate).

- [ ] **A-01** (LAW-13, R-AND-01) Layer dependencies point inward: UI may depend on domain; domain depends on nothing Android; data may depend on domain.
      Check: no `android.*` or `androidx.*` imports under `:core:domain`; no data-to-UI or domain-to-UI imports.
      Verify: architecture test job (Konsist-style import rules) in CI.
      Evidence expected: green architecture-test job on the PR; module graph excerpt if a module was added.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-02** (R-AND-03) The domain layer stays pure: entities, value types, and use cases only.
      Check: no coroutines `Flow` collectors with side effects, no Context, no logging frameworks below `:core:domain`.
      Verify: grep for `android` and `Context` in the domain source set; read the diff.
      Evidence expected: grep output attached or the CI rule that enforces it.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-03** (R-AND-02) One UI state per screen, exposed as a read-only `StateFlow` of a sealed type.
      Check: the ViewModel exposes `StateFlow<ScreenUiState>` via `asStateFlow()`; no parallel booleans beside it.
      Verify: read the ViewModel diff against topic 1 in `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the ViewModel file path plus a ViewModel test asserting the state sequence.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-04** (R-AND-37) DTOs and serialization annotations stay in the data layer.
      Check: no `@Serializable`/`@Json`/Moshi annotations on domain or UI models; no Retrofit types above the repository.
      Verify: grep the UI and domain source sets for the serialization imports.
      Evidence expected: grep output or the architecture test that forbids it.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-05** (R-AND-05) No framework `Context` below the UI layer.
      Check: repositories, use cases, and ViewModels take no `Context` parameters; resources resolve in the UI.
      Verify: signature review of the touched constructors.
      Evidence expected: constructor list excerpt in the PR showing injected boundaries only.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-06** (R-AND-06) Features never depend on features.
      Check: `:feature:*` build files list no other `:feature:*` dependency; shared code lives in `:core:*`.
      Verify: `./gradlew :app:dependencies` or the module-graph check in CI.
      Evidence expected: dependency output excerpt for the touched features.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-07** (LAW-03, R-AND-07) Local storage is the source of truth for read paths; the network writes into it.
      Check: screens observe the DAO or cache stream; no screen reads the API directly for list content.
      Verify: read the repository and ViewModel against topic 8 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the repository path plus the offline-first test (stale fallback) green.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-08** (R-AND-08) Business logic lives in the domain or ViewModel, not in composables.
      Check: no pricing, validation, or transformation rules inside `@Composable` functions beyond trivial display mapping.
      Verify: review composable bodies for conditionals over business state.
      Evidence expected: the screen file path; the rule lives in the ViewModel or use case named in the diff.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-09** (R-AND-09) Navigation-derived state goes through `SavedStateHandle`, not Bundles held by hand.
      Check: ViewModels read route data via `SavedStateHandle.toRoute` or typed keys; no Activity passes a Bundle into a ViewModel.
      Verify: read against topic 10 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the ViewModel path plus a process-death test or manual step recorded.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-10** (R-AND-10) No global mutable state: no mutable singletons outside the graph, no shared `var` objects.
      Check: mutable module-level properties; `object` declarations with `var` members used cross-screen.
      Verify: grep for `object .* \{` plus `var` in shared modules; review hits.
      Evidence expected: grep output with each hit explained or removed.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-11** (R-AND-04) One-shot events have one-shot delivery and are not state.
      Check: snackbars, navigation triggers, and toasts ride a channel or `SharedFlow` with replay 0; consuming marks them handled.
      Verify: read against the event pattern in topic 5 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the event stream path plus a test proving an event survives no re-delivery after re-collection.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-12** (LAW-13) Modularization thresholds respected: no new module without a build-time or ownership reason.
      Check: the change did not split a module for fashion; module count growth is justified in the PR text.
      Verify: read the PR description against workflow 8's thresholds in `../workflows/android-feature-workflows.md`.
      Evidence expected: the justification paragraph in the PR, or no new modules.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-13** (LAW-14, R-AND-22) The compatibility surface is intact: routes, deep links, and serialized models changed only with a migration plan.
      Check: changed route shapes have migration handling; renamed serialized fields have @SerialName continuity or a version bump.
      Verify: diff review against the compatibility list from PF-09.
      Evidence expected: the compatibility note in the PR with before/after shapes.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-14** (rules section 13) Architecture tests run in CI, and this PR did not disable or skip them.
      Check: the architecture job is green; no `@Ignore` or condition added to arch tests.
      Verify: CI job list on the PR.
      Evidence expected: the green job link.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-15** (anti-pattern table) No god classes: activities and fragments are hosts; ViewModels do not accumulate every screen's logic.
      Check: the touched Activity/Fragment contains no business logic; a ViewModel over ~400 lines triggers a split discussion.
      Verify: line count and responsibility read of the touched classes.
      Evidence expected: the class list with responsibilities, one line each.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **A-16** (LAW-01) The data flow direction is single: state down, events up, one writer per state field.
      Check: no composable writes into the ViewModel's state; no repository writes into another repository's cache without a boundary.
      Verify: trace one state field from writer to reader in the diff.
      Evidence expected: the traced field path written in the PR comment.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** A "shared" module that quietly imports a feature (A-06); a DTO with a serializer annotation reused as a UI model (A-04); a ViewModel holding two state streams because combining felt heavy (A-03); a new module whose only content is one class (A-12).

**Retest protocol.** After fixes, re-run the architecture job and the named greps; evidence refreshes, marks update, the tally card is re-issued.

**Gate tally.**

```text
Architecture gate  A-01..A-16
PASS: ____ / 16   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 4. Compose UI gate

**Purpose.** Proves the screen's states are modeled and renderable, the tree is hoisted and stable, semantics serve accessibility and tests, and previews exist for every state. It is the gate form of LAW-02, LAW-10, LAW-11, LAW-12, and LAW-15, and the reference for full state coverage is `../references/android-compose-ui-states.md`.

**When to run.** On every PR that adds or changes a composable, a ViewModel exposed to a screen, or a screen's state type.

**In scope.** State modeling, hoisting, recomposition cost, semantics, previews, text and theme handling. **Out of scope.** Effects and coroutines (concurrency gate), frame measurements (performance gate).

- [ ] **U-01** (R-AND-13) All UI states are modeled: Loading, Empty, Error(retryable and not), and Ready exist as variants before any composable reads them.
      Check: the sealed type lists every variant with a one-line "when this occurs" comment.
      Verify: read the state file against the catalog in `../references/android-compose-ui-states.md`.
      Evidence expected: the state type path; missing variants listed as work, not assumptions.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-02** (R-AND-02) The screen collects one state flow, lifecycle-aware.
      Check: `collectAsStateWithLifecycle()` at the top of the slot; no `collectAsState()` on state that could stop upstream work.
      Verify: grep the screen files for `collectAsState(`.
      Evidence expected: the slot file path; each hit explained if intentional.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-03** (R-AND-19) Previews cover every modeled state, with dark and 200% font where meaningful.
      Check: one `@Preview` per state variant; `PreviewParameterProvider` feeds the Ready variants.
      Verify: open the preview file; count previews against the state variants.
      Evidence expected: the preview file path; preview compile job green in CI.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-04** (R-AND-11, R-AND-14) Screens are stateless shims and leaves take values plus callbacks.
      Check: no `viewModel()` call below the slot; leaf composables expose no mutable holders.
      Verify: read the screen against topic 2 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the composable tree paths; the slot named explicitly.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-05** (R-AND-15) Parameters at component boundaries are stable: state classes are immutable data classes; lambdas are remembered or method references.
      Check: no `MutableList`, no lambda allocated in the call site of a hot path without `remember`.
      Verify: compiler metrics or stability config review for the touched components.
      Evidence expected: the component list with parameter types, or the metrics output.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-06** (R-AND-16) Lazy lists use stable keys and content types.
      Check: `items(..., key = { it.id })`; `contentType` set when heterogeneous rows share a list.
      Verify: grep for `items(` and `itemsIndexed(`; check the key lambda.
      Evidence expected: each list site and its key expression.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-07** (R-AND-57) List items stay lean: no per-item work beyond display mapping; heavy derivations are hoisted.
      Check: item composables do not sort, filter, or sum; no `remember` without keys inside items.
      Verify: read item bodies against topic 3 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the item composable path and the hoisted computation location.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-08** (R-AND-17) Effects are keyed and lifecycle-scoped: `LaunchedEffect` keys are stable and meaningful; `DisposableEffect` unregisters.
      Check: no `LaunchedEffect(Unit)` wrapping work that depends on changing values; every listener registration has teardown.
      Verify: read against topic 4 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the effect sites with their keys named.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-09** (R-AND-18) Every interactive element has semantics: content descriptions on icons, state descriptions on toggles, roles implicit and correct.
      Check: no bare `Icon` inside a click target without a description; switches and checkboxes expose state.
      Verify: open the screen with TalkBack or read the semantics modifiers.
      Evidence expected: the interactive-element list with each description, or the a11y scan output.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-10** (R-AND-18) Touch targets meet the 48dp minimum; text scales to 200% without clipping.
      Check: buttons and row actions are at least 48dp; sp-based sizing everywhere.
      Verify: run at font scale 2.0 in the emulator; screenshot the worst screen.
      Evidence expected: the 200% screenshot attached.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-11** (LAW-12) Previews compile in CI; the preview job is part of the build, not a local habit.
      Check: the preview compile task runs on the PR; no preview file is excluded.
      Verify: CI task list on the PR.
      Evidence expected: the green preview task link.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-12** (R-AND-51) Compose tests exist for the screen's states and use semantics, never sleeps.
      Check: one test per state variant; no `Thread.sleep`; `mainClock` drives animations.
      Verify: read the test class against topic 11 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the test file path; the green run on CI.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-13** (LAW-04) Transient UI state survives configuration change and process death where the user expects it.
      Check: scroll position, field drafts, and selections use `rememberSaveable` or `SavedStateHandle`.
      Verify: kill the process mid-flow on the emulator; observe restoration.
      Evidence expected: the restore steps and result recorded in the PR.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-14** (R-AND-21) Back interception is intentional and reversible.
      Check: `BackHandler` usages are scoped to the state that needs them; predictive back is not broken.
      Verify: enable predictive back in developer options; exercise the screen.
      Evidence expected: the back behavior note per screen touched.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-15** (state catalog) Per-state composition matches the catalog: skeletons match loaded geometry, empty states carry the primary action, errors are actionable, offline shows a banner over cached data.
      Check: each modeled state renders per the catalog's pattern, not as a bare spinner.
      Verify: compare each state against `../references/android-compose-ui-states.md`.
      Evidence expected: preview screenshots per state, or the preview file paths.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-16** (R-AND-41) No raw exception text, no PII, and no tokens render in any UI state.
      Check: error strings come from mapped reasons (topic 7), not `e.message`.
      Verify: grep composables for `message` and `localizedMessage` usage.
      Evidence expected: grep output with each hit resolved.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-17** (LAW-11) The screen does not recompose whole-tree on single-field changes; split state where a small change invalidates a large surface.
      Check: recomposition counts from the layout inspector or recomposition highlighter are proportional.
      Verify: run the recomposition count tool on the target screen; record peak counts.
      Evidence expected: the counts or screenshot attached.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **U-18** (R-AND-20) New screens are Compose; an XML screen changed only for this feature was considered for migration with a cost note.
      Check: no new Fragment/XML layout files were added; migration deferral is recorded if a legacy screen was touched.
      Verify: diff review for new layout resources.
      Evidence expected: the note in the PR, or no new XML files.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** Previews exist for Ready only (U-03); a list without keys that survives review because it "looks fine" (U-06); an `IconButton` whose only label is a picture (U-09); state tests that pass because they assert on copy that will change (U-12).

**Exit criteria.** Every modeled state has a preview and a test; semantics exist on every interactive element; no composable below the slot knows the ViewModel.

**Gate tally.**

```text
Compose UI gate  U-01..U-18
PASS: ____ / 18   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 5. Concurrency gate

**Purpose.** Proves every coroutine runs in an owned scope, dispatchers are chosen and injected, cancellation is honored, and streams have the right sharing policy. It is the gate form of LAW-07, LAW-08, and LAW-09.

**When to run.** On every PR that adds a coroutine, a `Flow`, a scope, or changes a dispatcher or sharing policy.

**In scope.** Scopes, dispatchers, cancellation, flow operators, sharing. **Out of scope.** Network-specific behavior (networking gate), UI effects keyed to composition (compose gate U-08).

- [ ] **C-01** (R-AND-23) No unowned scopes: no `GlobalScope`, no scope created and dropped inside a function.
      Check: grep the diff for `GlobalScope`; any app-level scope is injected from the graph with a named owner.
      Verify: `rg "GlobalScope" --type kotlin` over the changed files.
      Evidence expected: grep output; each hit is the injected app scope with its owner named.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-02** (R-AND-24) Dispatchers are injected and chosen deliberately: IO for blocking I/O, Default for CPU, Main only in UI.
      Check: no hard-coded `Dispatchers.*` in classes that tests must control; call sites declare which they need.
      Verify: grep for `Dispatchers.` outside DI modules; read against R-AND-24.
      Evidence expected: grep output; DI-module hits named as the only allowed ones.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-03** (LAW-09) The main thread never blocks: no `runBlocking`, no `.get()`, no synchronous I/O on Main.
      Check: StrictMode findings from the debug run are triaged to zero for the touched flows.
      Verify: run the screen with StrictMode on; read the logcat.
      Evidence expected: the StrictMode excerpt showing no violations for the new paths.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-04** (R-AND-27) `CancellationException` is never swallowed: every broad catch rethrows it.
      Check: no `catch (e: Exception)` without a cancellation rethrow; `runCatching` uses are audited.
      Verify: grep for `catch (e: Exception)` and `runCatching` in the diff.
      Evidence expected: each hit shown with its rethrow line or its justification.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-05** (R-AND-25) StateFlow for state, SharedFlow (or channel) for events; conflated state never carries events.
      Check: no event fields inside `StateFlow` payloads; replay is 0 for events unless a restore case is documented.
      Verify: read against topic 6 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the event path and its buffer/replay configuration.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-06** (R-AND-26) Collection is lifecycle-aware everywhere.
      Check: `collectAsStateWithLifecycle` in UI; `repeatOnLifecycle(STARTED)` in View code; no bare `collect` in `onCreate`-scoped launches.
      Verify: grep for `collectAsState(` and `repeatOnLifecycle(`.
      Evidence expected: grep output with hits resolved.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-07** (R-AND-31) UI streams end in `stateIn` with `WhileSubscribed(5_000)` and a real initial value.
      Check: no `WhileSubscribed()` without a grace period; initial values are modeled states, not nulls.
      Verify: grep for `WhileSubscribed(`; read each configuration.
      Evidence expected: the `stateIn` sites with their policies.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-08** (R-AND-30) High-frequency streams are debounced, conflated, or sampled before they reach expensive work.
      Check: search input, scroll, and sensor streams are debounced or derived before triggering work.
      Verify: read the stream pipelines for the touched features.
      Evidence expected: the pipeline paths with their throttling operator named.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-09** (LAW-08) Cancellation is cooperative: long loops check `isActive`, suspending calls are used over blocking ones.
      Check: no infinite `while` without suspension; `delay`, `suspendCancellableCoroutine`, or channel reads between iterations.
      Verify: read the loops in the diff; confirm each yields.
      Evidence expected: the loop sites and their suspension points.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-10** (R-AND-42) Retries are bounded and idempotent: backoff caps, no blind retry loops, retries only on idempotent operations.
      Check: retry helpers take a max attempts and backoff; POST retried only with an idempotency key or server contract.
      Verify: read the retry call sites.
      Evidence expected: the retry configuration per call site.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-11** (R-AND-50) ViewModel tests use virtual time and Turbine-style collectors; they prove the states and the cancellation.
      Check: tests run under `StandardTestDispatcher`/`TestScope`; no `runBlocking` sleeps; cancellation is asserted, not assumed.
      Verify: read the test files for the touched ViewModels.
      Evidence expected: the green test run listing the concurrency tests.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-12** (LAW-07) Work that must outlive a screen runs in a scope that outlives it deliberately (app scope, WorkManager), never accidentally.
      Check: analytics flush, upload, and sync jobs name their owner; no job "hopes" to finish before clear().
      Verify: read the owners of long-lived jobs touched by the diff.
      Evidence expected: the owner class per long-lived job.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-13** (topic 5) Parallel independent work uses `supervisorScope`; dependent work is sequential.
      Check: `async` pairs whose failure independence matters run under `supervisorScope`; await results are outcome types.
      Verify: read against topic 5 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the parallel sites and their outcome handling.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **C-14** (R-AND-23) The app scope (if any) is a single named bean: `SupervisorJob` plus an injected dispatcher, created once.
      Check: one provider, one scope; ad hoc `CoroutineScope(...)` constructions exist only in tests.
      Verify: grep for `CoroutineScope(` outside DI and tests.
      Evidence expected: grep output with the provider named.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** A `GlobalScope` "just for a log flush" (C-01); `Dispatchers.IO` sprinkled at call sites so tests cannot control scheduling (C-02); a `catch (Exception)` that turns "user left the screen" into an error toast (C-04); a retry loop with no cap (C-10).

**Exit criteria.** Zero unowned scopes, zero swallowed cancellations, and every stream's sharing policy is a written decision.

**Worked marking example.**

```text
C-04 (R-AND-27) CancellationException is never swallowed.
  Mark: PASS
  Evidence: grep found two `catch (e: Exception)` in the diff -- both in
  ApiErrorParser, each preceded by a CancellationException rethrow (see
  examples topic 7). Third hit was removed in commit 2f31a. Grep output
  attached to the PR.
```

**Gate tally.**

```text
Concurrency gate  C-01..C-14
PASS: ____ / 14   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 6. Networking gate

**Purpose.** Proves every request has a deadline, errors become domain results at one boundary, authentication refreshes without races, and nothing sensitive rides the logs. It is the gate form of R-AND-28, R-AND-33 to R-AND-37, R-AND-41, and R-AND-42.

**When to run.** On every PR that adds or changes an endpoint, a client configuration, an interceptor, or an error mapping.

**In scope.** Clients, interceptors, error mapping, auth, caching headers, logging. **Out of scope.** Persistence below the repository (architecture gate A-07), UI error rendering (compose gate U-16).

- [ ] **N-01** (R-AND-28) Every network call has a deadline: connect, read, and write timeouts are explicit on the client.
      Check: no default timeouts (zero means wait forever); per-call overrides where the endpoint needs them.
      Verify: read the client builder; confirm all three values are set.
      Evidence expected: the builder excerpt with the timeout lines.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-02** (R-AND-33) One OkHttp client per configuration, not per request.
      Check: no `OkHttpClient()` constructed at call sites; shared clients come from the graph.
      Verify: grep for `OkHttpClient.Builder(` outside DI modules.
      Evidence expected: grep output naming the DI module as the only construction site.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-03** (variant config) Debug and release point at the right environments through build config, never an `if (BuildConfig.DEBUG)` inside a provider.
      Check: base URLs and keys come from `buildConfigField` per variant; no hardcoded host strings.
      Verify: grep for `https://` in Kotlin sources outside build files.
      Evidence expected: grep output; hits limited to build configuration files.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-04** (R-AND-34) Transport errors become domain results at the repository, exactly once.
      Check: no `HttpException` above the repository; the ViewModel never catches transport types.
      Verify: read against topic 7 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the mapping site and the result type; a ViewModel test for each reason.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-05** (R-AND-27) The error mapping rethrows `CancellationException` before any other catch.
      Check: the repository's try/catch order starts with cancellation.
      Verify: read the catch chain; confirm the first branch rethrows.
      Evidence expected: the catch chain excerpt.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-06** (R-AND-35) Auth refresh is centralized and single-flight: one refresher, one in-flight refresh, queued replays.
      Check: 401 handling routes through the refresher; no per-call refresh logic.
      Verify: read the authenticator or interceptor; simulate two parallel 401s in a test.
      Evidence expected: the single-flight test green; the refresher path named.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-07** (R-AND-36) TLS only; pinning configured per the security workflow where the threat model requires it.
      Check: no cleartext permits beyond the debug needs; pin set matches the workflow's plan.
      Verify: read `network_security_config.xml`; run the cleartext scan on the release manifest.
      Evidence expected: the config file path and its contents summary.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-08** (R-AND-39) Reads are offline-first: the screen observes the cache; the network refreshes it.
      Check: no screen waits on a network call to render list content that the cache can serve.
      Verify: read against topic 8 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the repository read path; the stale-fallback test green.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-09** (R-AND-42) Retries are idempotent and bounded; backoff caps and applies only to safe requests.
      Check: GET/PUT retry with capped backoff; POST retries carry an idempotency key or are excluded.
      Verify: read the retry helper and its call sites.
      Evidence expected: the retry policy per endpoint class.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-10** (R-AND-41) Logging redacts by default and disappears in release.
      Check: the logging interceptor redacts auth headers and body fields by default; release strips `Log.*`.
      Verify: run the release variant with a proxy or read the R8 strip rules.
      Evidence expected: the redaction rule excerpt; the release log capture showing none.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-11** (R-AND-38, persistence handoff) Endpoints that write into Room name the transaction and the invalidation path.
      Check: multi-table writes run in one transaction; the DAO Flow emits once per batch.
      Verify: read the write path for `withTransaction`.
      Evidence expected: the transaction site in the repository.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-12** (R-AND-52) Serialization is contract-tested: recorded response fixtures decode; error bodies decode too.
      Check: MockWebServer tests for the happy path and each mapped error code; fixtures live in test resources.
      Verify: run the contract test suite.
      Evidence expected: the green contract tests with fixture paths.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-13** (R-AND-40) No secrets in the client: no API keys that are meant to be secret, no tokens in build config.
      Check: `BuildConfig` fields contain no credentials; keys that must exist are public-by-design and documented as such.
      Verify: read the build files against `../workflows/android-security-and-build-hardening.md` layer 1.
      Evidence expected: the build config diff annotated per field.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-14** (cancellation) In-flight requests cancel with the screen: repositories suspend; no fire-and-forget requests from composables.
      Check: no request launched outside a scope that the screen owns or that outlives it deliberately.
      Verify: trace the launch site of each new request.
      Evidence expected: the scope owner per request.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-15** (progress) Long transfers report progress or are explicitly fine to be opaque; cancellable mid-flight.
      Check: uploads and downloads over a few seconds expose progress into UI state.
      Verify: read the transfer path for progress emission.
      Evidence expected: the progress state field or the documented exception.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-16** (caching) Server caching headers are respected or deliberately overridden; no double caching layers fighting.
      Check: if an HTTP cache exists, the repository TTL and the cache headers agree.
      Verify: read the cache configuration on the client and the repository policy.
      Evidence expected: the two TTL values and their agreement note.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-17** (versioning) API version pinning is explicit: the app tolerates known response shapes and rejects unknown major versions at the boundary.
      Check: the client sends its API version; the error path handles "too old" gracefully.
      Verify: read the version header and the rejection path.
      Evidence expected: the header line and the modeled rejection state.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **N-18** (timeouts in tests) At least one test proves a timeout surfaces as the Timeout reason, not a hang.
      Check: a MockWebServer test delays past the read timeout and asserts the mapped reason.
      Verify: run that test.
      Evidence expected: the green timeout test path.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** Default timeouts discovered by a stalled campus Wi-Fi (N-01); a refresh race that logs users out under two parallel 401s (N-06); a release build that logs full request bodies through a "debug-only" interceptor left enabled (N-10); a POST retried by an eager helper into a double order (N-09).

**Exit criteria.** Every request has a deadline, a bounded retry policy, a mapped error path, and a contract test; auth refresh has one implementation and a race test.

**Worked marking example.**

```text
N-06 (R-AND-35) Auth refresh is centralized and single-flight.
  Mark: PASS
  Evidence: TokenAuthenticator is the only 401 handler; test
  `twoParallel401s_produceOneRefresh` green in CI (run 2187). The legacy
  per-screen refresh in ProfileRepository was deleted in this PR -- see the
  diff on the repository file.
```

**Gate tally.**

```text
Networking gate  N-01..N-18
PASS: ____ / 18   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 7. Dependency injection gate

**Purpose.** Proves the graph is constructor-injected, scoped to real lifetimes, split into thin modules, and verified by a build or CI step rather than by first launch. It is the gate form of R-AND-43 to R-AND-48 and the demonstration lives in topic 9 of `../examples/annotated-kotlin-examples.md`.

**When to run.** On every PR that adds a binding, a scope, a module, or changes how a long-lived dependency is constructed.

**In scope.** Graph structure, scopes, qualifiers, verification. **Out of scope.** Which dispatcher a call site needs (concurrency gate C-02).

- [ ] **D-01** (R-AND-43) Constructor injection everywhere: no field injection outside framework entry points.
      Check: `@Inject lateinit var` appears only in `@AndroidEntryPoint` hosts; everything else takes constructor parameters.
      Verify: grep for `lateinit var` in non-Activity classes.
      Evidence expected: grep output with hits resolved.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-02** (R-AND-44) One DI framework for the whole app.
      Check: no Koin module coexists with a Hilt module in the dependency graph.
      Verify: read the build files and the startKoin/`@HiltAndroidApp` setup.
      Evidence expected: the framework declaration path, one of the two.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-03** (R-AND-45) Scopes match lifetimes: singletons are app-lifetime, view-model-scoped dependencies live exactly as long as the ViewModel.
      Check: no screen-scoped data hiding in a `@Singleton`; no app data rebuilt per screen.
      Verify: read the scope annotation on each new binding.
      Evidence expected: the binding list with its scope, one line each.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-04** (R-AND-46) Modules are thin and per-layer: bindings grouped by network, data, domain, UI; no mega-module.
      Check: new bindings landed in the matching module; no module mixes layers.
      Verify: read the module diff against topic 9's structure.
      Evidence expected: the module names touched and their layer.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-05** (R-AND-46) Interface-to-implementation bindings use `@Binds` (or a Koin `factory`), not `@Provides` bodies with construction logic.
      Check: no `@Provides` that news up a default implementation with branches.
      Verify: grep for `@Provides` and read the bodies.
      Evidence expected: each `@Provides` body justified or converted.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-06** (R-AND-48) The graph is verified: Hilt compiles the full graph at build time; Koin runs a `verify()`/`checkModules` test in CI.
      Check: the verification job exists and is green on the PR.
      Verify: CI job list.
      Evidence expected: the green verification job link.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-07** (R-AND-47) Dispatchers, clocks, and IDs are injectable: no `System.currentTimeMillis()` or hard-coded dispatchers inside logic classes.
      Check: time comes from an injected `Clock`; dispatchers come from qualifiers.
      Verify: grep for `System.currentTimeMillis` and `Dispatchers.` in the diff.
      Evidence expected: grep output with hits resolved to injections.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-08** (qualifiers) Primitives are wrapped or qualified: two `String` or two `Int` bindings never coexist unqualified.
      Check: base URL, API version, and feature flags bind behind value classes or qualifiers.
      Verify: read the bindings for ambiguous types.
      Evidence expected: the typed bindings list.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-09** (test doubles) Tests override bindings through the framework's mechanism, not through nullability or setters.
      Check: no production constructor takes a nullable dependency "for tests".
      Verify: read the touched constructors and the test modules.
      Evidence expected: the override site per test that needs a double.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-10** (no service locator) No `ServiceLocator`, no application-cast containers, no companion-object graphs.
      Check: grep for `ServiceLocator` and `(application as` casts.
      Verify: run the grep on the changed files.
      Evidence expected: empty grep output or removals in this PR.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-11** (registries) Plugin-style dependencies (interceptors, analytics sinks) use multibindings, not hand-maintained lists.
      Check: no `listOf(SinkA(), SinkB())` assembled in an object that every new sink must edit.
      Verify: read the registry assembly path.
      Evidence expected: the multibinding declaration or the justified list.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **D-12** (churn control) The graph shape is stable: this PR did not reshuffle bindings across modules without a reason recorded in the PR text.
      Check: binding moves are explained (layering fix, scope fix), not accidental.
      Verify: read the module diff summary.
      Evidence expected: the explanation paragraph in the PR.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** A new `@Singleton` cache that is really screen state (D-03); two `String` bindings where one silently wins (D-08); the "temporary" service locator from an old spike still serving one screen (D-10); a Koin app without a verify test where the first launch is the graph check (D-06).

**Exit criteria.** The graph compiles or verifies in CI, every binding's scope is a decision on record, and nothing below the entry points reaches for the graph by hand.

**Worked marking example.**

```text
D-07 (R-AND-47) Dispatchers, clocks, and IDs are injectable.
  Mark: PASS
  Evidence: grep found `Dispatchers.IO` once -- in DispatchersModule (allowed).
  ArticleRepository now takes a Clock; the TTL test drives virtual time via
  TestClock. Grep output and the test run attached to PR #482.
```

**Gate tally.**

```text
Dependency injection gate  D-01..D-12
PASS: ____ / 12   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 8. Test gate

**Purpose.** Proves every layer has the cheapest sufficient test: JVM tests first, instrumented where the framework demands it, Compose tests for semantics, contract tests for serialization, and a policy that keeps flakiness out. It is the gate form of R-AND-49 to R-AND-54.

**When to run.** On every PR that adds or changes logic, screens, or persistence. Sub-checks are grouped per layer; mark each group.

**In scope.** Test presence, determinism, and speed per layer. **Out of scope.** What the tests assert about performance (performance gate), security posture (security gate).

### Domain layer

- [ ] **T-01** (R-AND-49) Domain and repository logic runs on the JVM first: no emulator needed for the tests that exist here.
      Check: the domain module's tests run in the plain unit test task; no Robolectric unless justified.
      Verify: `./gradlew :core:domain:test`.
      Evidence expected: the green unit task and the test count.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-02** (R-AND-50) ViewModel tests use virtual time and Turbine-style collectors; the state sequence is asserted, including Loading.
      Check: no `runBlocking` with sleeps; `TestScope`/`StandardTestDispatcher` drive the coroutine timing.
      Verify: read the ViewModel test files.
      Evidence expected: the green run with the state-sequence assertions visible.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-03** (error coverage) Every `ErrorReason` the new code can produce has a test that reaches it.
      Check: the mapping table from reason to UI state is covered branch by branch.
      Verify: read the repository and ViewModel tests against the sealed reasons.
      Evidence expected: the reason-to-test mapping list, one line per reason.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

### Data layer

- [ ] **T-04** (R-AND-52) Serialization is contract-tested: recorded fixtures for responses and error bodies decode against the DTOs.
      Check: fixtures live in test resources; a schema change breaks a test, not production.
      Verify: run the contract test task.
      Evidence expected: the fixture paths and the green run.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-05** (cache invariants) Repository tests prove single-flight refresh and stale fallback.
      Check: two concurrent `refresh()` calls produce one network call; a network failure with rows on disk returns stale data.
      Verify: read the repository test class against topic 8 of `../examples/annotated-kotlin-examples.md`.
      Evidence expected: the two tests by name, green.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-06** (migrations) Every schema bump ships a `MigrationTestHelper` test that validates the migrated schema and asserts data survival.
      Check: the test covers the backfill or reshape this migration performs.
      Verify: run the migration test task (instrumented).
      Evidence expected: the migration test name, green.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-07** (instrumented smoke) Database and network integration have one instrumented smoke path per feature.
      Check: a test opens the real database against the schema and a MockWebServer-backed client end to end.
      Verify: run the androidTest task.
      Evidence expected: the smoke test name and device/emulator image.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

### UI layer

- [ ] **T-08** (R-AND-51) Compose tests use semantics and synchronize with the test clock; no sleeps anywhere.
      Check: `grep -r "Thread.sleep" src/androidTest` returns nothing; `mainClock` drives animations.
      Verify: run the grep and the connected check task.
      Evidence expected: empty grep output plus the green UI test run.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-09** (state coverage) One UI test per modeled state variant; new variants fail the "states have tests" review, not the user.
      Check: the test class enumerates the same variants as the sealed state.
      Verify: compare the variant list with the test methods.
      Evidence expected: the variant-to-test list.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-10** (R-AND-53) Critical components are screenshot-tested (Paparazzi or Robolectric-based) where visual regressions cost real money.
      Check: the component list marked critical has baseline images and a diff job.
      Verify: run the screenshot task.
      Evidence expected: the job link and the baseline path.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-11** (lifecycle) Rotation and process-death behavior is exercised by at least one test or a recorded manual step for the touched screens.
      Check: `SavedStateHandle` restore is asserted; scroll restoration is checked.
      Verify: run the restore test or record the manual steps.
      Evidence expected: the test name or the manual step log in the PR.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

### Suite health

- [ ] **T-12** (R-AND-54) Flaky tests are fixed or deleted within the sprint; quarantine is a holding pen with a date, not a dumping ground.
      Check: the quarantine list has dates and owners; nothing older than two sprints.
      Verify: read the CI dashboard's quarantine entries.
      Evidence expected: the quarantine list state at PR time.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-13** (isolation) Tests share no mutable state; each test sets up its own fixtures and passes in any order.
      Check: no static mutable state, no shared `object` counters; `@TestInstance` choices deliberate.
      Verify: run the suite with random ordering once.
      Evidence expected: the randomized run log, green.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-14** (determinism) Time, randomness, and locale are injected or pinned in tests.
      Check: no test depends on "today"; formatters under test receive a fixed locale.
      Verify: read the touched tests for clock and locale handling.
      Evidence expected: the injected clocks/locales per affected test.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-15** (runtime budget) The unit task and the UI task each fit their CI budget; a new test that doubles a stage needs justification.
      Check: the CI stage durations stayed within budget on this PR.
      Verify: read the CI timings.
      Evidence expected: the before/after durations.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **T-16** (structure) Tests read as behavior: one behavior per test, names state the expectation, given/when/then visible in the body.
      Check: no "testEverything" methods; no assertion-free smoke tests.
      Verify: read the new test names.
      Evidence expected: the test list, one line each.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** A ViewModel test that passes only because `runTest` swallows a delay it should have advanced (T-02); UI tests that sleep through an animation and pass on fast machines (T-08); a migration merged without its helper test and discovered by a user's crashed update (T-06); a quarantine folder older than the features it guards (T-12).

**Exit criteria.** Every layer has its cheapest sufficient tests green in CI, the suite is deterministic, and no flake is being "managed" instead of fixed.

**Worked marking example.**

```text
T-05 (cache invariants) Single-flight refresh and stale fallback proven.
  Mark: PASS
  Evidence: ArticlesRepositoryTest.singleFlight_twoCallersOneFetch and
  .staleFallback_networkFailureServesCache, both green in run 2187. The
  second test was added in this PR; the first already existed and was
  extended for the force flag.
```

**Gate tally.**

```text
Test gate  T-01..T-16 (mark per layer group)
Domain: ____ / 3 PASS   Data: ____ / 4 PASS   UI: ____ / 4 PASS   Health: ____ / 5 PASS
FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 9. Performance gate

**Purpose.** Proves the numbers, not the vibes: startup, frame health, and memory were measured with the named methods on the named device class, and the budgets were met or consciously re-negotiated. It is the gate form of R-AND-55 to R-AND-59.

**When to run.** Before merge for changes that touch startup, lists, images, or allocation-heavy paths; always before release (release gate pulls M-02 and M-04 evidence forward).

**In scope.** Measured budgets and their methods. **Out of scope.** Debug-only tooling hygiene (StrictMode has its own item), visual correctness (compose gate).

### Measurement methods (the evidence sources this gate accepts)

**Startup.** Cold start is measured with `adb shell am start -W -n <package>/<activity>` (report `TotalTime` across at least 10 runs after a `adb shell am force-stop`), and where macrobenchmark is set up, with `StartupBenchmark` on the device class named in PF-10. A Perfetto trace (`adb shell perfetto -o /data/misc/perfetto-traces/startup.pftrace -t 15s sched freq idle am wm gfx view`) with the startup slice is the evidence for "where the time goes". Fully drawn time (`reportFullyDrawn()`) is the user-perceived number when first-frame is misleading.

**Jank.** Frame health comes from `adb shell dumpsys gfxinfo <package> framestats` while performing the scripted user path (the same taps, the same list, the same order, every run), or from the Jank stats / Perfetto frame tracks for deeper attribution. Recomposition counts come from the layout inspector or the recomposition highlighter; they explain *why* frames miss, while gfxinfo reports *that* frames missed. Both belong in the evidence for a jank claim.

**Memory.** Allocation behavior comes from the Android Studio Memory Profiler (capture on the scripted path, then force GC and read the retained set), `adb shell dumpsys meminfo <package>` for the totals (note `Graphics`, `Java`, `Native` separately), and LeakCanary for the leak shortlist. A PSS growth of more than a few MB across ten repetitions of the same path is a leak investigation, not a rounding error.

- [ ] **M-01** (R-AND-56) A startup budget exists and is written down (for example, cold start to first frame under 2s on the reference device).
      Check: the budget is in the repo docs; the current number is recorded.
      Verify: run the startup method above; compare to budget.
      Evidence expected: the measured number, the device name, and the run date.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-02** (method) The startup method was actually run on this PR's build if startup paths changed: `am start -W` numbers or a macrobenchmark run attached.
      Check: the evidence is from the release variant or a debug variant explicitly marked as such.
      Verify: run the measurement; attach output.
      Evidence expected: the command and its output in the PR.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-03** (R-AND-56) A baseline profile ships and was regenerated if startup-affecting code moved.
      Check: the profile artifact is part of the release build; `androidx.profileinstaller` is present.
      Verify: read the build files; run `./gradlew :app:baselineProfile` if paths changed.
      Evidence expected: the artifact name and the regeneration date.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-04** (R-AND-59) Frame health for the touched screens meets the jank budget (for example, p50 under 8ms, p95 under 16ms) measured with the jank method above.
      Check: the scripted path is the same one the budget was set on.
      Verify: run `dumpsys gfxinfo framestats` during the scripted path.
      Evidence expected: the percentiles and the scripted path description.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-05** (recomposition counts) Recomposition counts on the touched screens are proportional to input changes.
      Check: no whole-screen recomposition per frame; counts read from the tooling.
      Verify: run the recomposition counter on the target screen.
      Evidence expected: the counts or a screenshot of the highlighter run.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-06** (R-AND-57) Lazy lists stay lean: bounded queries feed the list, item composables do no heavy work, keys are stable.
      Check: the list's data source has a LIMIT; item bodies match topic 3's corrected shape.
      Verify: read the list's data path and item bodies.
      Evidence expected: the query text and the item composable path.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-07** (R-AND-58) Images load sized and cached: requests carry the display size; the cache is the shared one.
      Check: no full-size decode for a thumbnail slot; Coil/Glide config is centralized.
      Verify: read the image call sites for size constraints.
      Evidence expected: the loader configuration path and two example call sites.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-08** (R-AND-55) StrictMode is on in debug and findings are triaged: this PR adds zero new violations.
      Check: the debug run's logcat shows no new `StrictMode` entries for the touched flows.
      Verify: run the screen with StrictMode enabled; read logcat.
      Evidence expected: the logcat excerpt.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-09** (memory method) Memory on the scripted path is flat: no unbounded growth across repetitions; LeakCanary reports no new leaks.
      Check: ten repetitions of the path, `dumpsys meminfo` before and after.
      Verify: run the repetition script; compare the two meminfo outputs.
      Evidence expected: the two outputs with the delta annotated.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-10** (allocation hotspots) Allocation-heavy paths introduced by this PR (formatters, collectors, per-frame objects) were reviewed with the profiler.
      Check: no new per-frame allocation in the hot path.
      Verify: read the profiler capture for the scripted path.
      Evidence expected: the capture file or a summary of its top allocations.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-11** (release variant) Measurements that gate release are taken on the release variant (minified, profiled), not the debug one.
      Check: the evidence build type is labeled in the PR.
      Verify: install the release variant; repeat the measurement.
      Evidence expected: the variant label next to the numbers.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-12** (device class) At least one measurement ran on the device class named in PF-10 (the low-end reference).
      Check: the device or emulator profile matches the recorded one.
      Verify: run one startup or jank measurement there.
      Evidence expected: the device identifier in the evidence.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-13** (app size) The APK/AAB size delta is known and within the agreed budget; new assets are accounted.
      Check: the size report from the CI build or the bundle tool.
      Verify: compare this build's download size against main's.
      Evidence expected: the size delta line.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **M-14** (battery-sensitive work) Work moved off the main thread did not move onto a tighter loop: polling and retries have backoff and idle windows.
      Check: no new fixed-interval polling; WorkManager constraints where scheduling is periodic.
      Verify: read the scheduling code for intervals and constraints.
      Evidence expected: the interval and constraint per new periodic job.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** "It feels fast" with no command output (every item); a jank budget measured on the flagship only (M-12); a debug-variant startup number quoted in the release gate (M-11); a list fed by an unbounded query that was fast with 200 rows and is a different app with 20,000 (M-06).

**Exit criteria.** Every touched path has a number from the accepted method on the accepted device class, and each number is inside its budget or carries a renegotiated one.

**Worked marking example.**

```text
M-04 (R-AND-59) Frame health meets the jank budget.
  Mark: PASS
  Evidence: scripted path "open saved articles, scroll 3 screens, open item"
  on Pixel 6a (reference device): p50 6.1ms, p95 14.8ms from
  `dumpsys gfxinfo` (output attached, run on release variant 1.4.2-rc1).
  Budget: p95 <= 16ms.
```

**Gate tally.**

```text
Performance gate  M-01..M-14
PASS: ____ / 14   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 10. Security gate

**Purpose.** Proves the app keeps secrets off the client, components and links are scoped to what they should serve, data has backup and transport rules, and the release binary strips what it must. It is the checklist form of `../workflows/android-security-and-build-hardening.md` and R-AND-22, R-AND-36, R-AND-40, R-AND-41, R-AND-60.

**When to run.** On every PR that touches permissions, manifest entries, deep links, storage, or the release build configuration; the full gate runs before each release.

**In scope.** Client-side controls and their verification. **Out of scope.** Backend enforcement (the workflows file's layer 1 owns it), test integrity (test gate).

- [ ] **S-01** (R-AND-40, hardening L1) Zero client secrets: no API keys, signing material, or entitlement logic in the binary.
      Check: `BuildConfig`, `strings.xml`, and Kotlin constants contain no credentials; business rules that gate value live server-side.
      Verify: grep the source for key-shaped strings; review the build config fields.
      Evidence expected: the grep output and the build-config field audit.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-02** (hardening L1) Play Integrity (or the equivalent) tokens are verified on the backend before sensitive endpoints unlock.
      Check: the client sends the token; the enforcement lives behind the API, not in the app.
      Verify: read the integration path and the backend contract note.
      Evidence expected: the endpoint that consumes the token, named in the PR.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-03** (storage) Tokens and secrets live in Keystore-backed storage (EncryptedSharedPreferences or the DataStore-plus-Keystore pattern), never plain prefs.
      Check: no token strings in default SharedPreferences; the storage class is injected.
      Verify: grep for `getSharedPreferences` and read the token path.
      Evidence expected: the storage implementation path.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-04** (manifest) Exported components are minimal and intentional: every `exported="true"` has a named consumer.
      Check: the manifest diff lists each exported component with its reason.
      Verify: read the merged manifest; compare against the allowed list.
      Evidence expected: the exported-components list with reasons.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-05** (R-AND-22) Deep links validate before navigation: scheme, host, path, and identifiers are checked at one gate.
      Check: the handler matches topic 10's corrected shape; malformed links degrade, not crash.
      Verify: exercise malformed links with `adb shell am start -a android.intent.action.VIEW -d "myapp://orders/<bad>"`.
      Evidence expected: the malformed-link behavior recorded.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-06** (backup) Backup rules exclude tokens, PII caches, and databases the user would not want restored elsewhere.
      Check: `dataExtractionRules` (API 31+) and `fullBackupContent` agree; sensitive paths are excluded.
      Verify: read the XML rules; run the backup/restore flow on a test device.
      Evidence expected: the rules file path and the restore test result.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-07** (R-AND-36) Network security config: cleartext denied by default; pinning per the workflow where required.
      Check: `usesCleartextTraffic` is false (or the config denies it); the pin set matches the documented one.
      Verify: read the config XML; run the cleartext scan.
      Evidence expected: the config contents summary.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-08** (R-AND-41) Logging redacts tokens and PII by default, and release strips debug logging.
      Check: the log tree redacts at the source; the R8 strip rules remove `Log.d/v/i/w`.
      Verify: capture logcat on the release build during login.
      Evidence expected: the release logcat excerpt showing no secrets.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-09** (R-AND-60, hardening L2) R8 full mode with resource shrinking; keep rules are minimal and reviewed.
      Check: `isMinifyEnabled` and `isShrinkResources` true for release; no blanket `-dontobfuscate`.
      Verify: read the release build config and the rules file diff.
      Evidence expected: the build config excerpt.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-10** (R-AND-60) Mapping files are produced and uploaded for every release artifact.
      Check: mapping.txt reaches Play Console / Crashlytics for the exact versionCode; the upload is automated or evidenced.
      Verify: read the release job steps.
      Evidence expected: the upload step name and the version it ran for.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-11** (hardening L3) Signature and installer verification run at startup for builds distributed exclusively through Play.
      Check: the check compares the signing certificate digest and fails closed or degrades safely.
      Verify: install a repackaged build on an emulator; observe the behavior.
      Evidence expected: the repack test result.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-12** (permissions) The permission set is minimal; each permission has a runtime rationale and a denial path that works.
      Check: no permissions added "for later"; denial keeps the feature degraded, not crashed.
      Verify: revoke permissions in settings; exercise the feature.
      Evidence expected: the denial-path screenshot or note per permission.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-13** (WebView) WebViews disable mixed content where possible, restrict file access, and never render untrusted HTML with JS enabled plus file access.
      Check: `allowFileAccess(false)` unless required; external links open in the browser.
      Verify: read the WebView configuration in the diff.
      Evidence expected: the WebView settings block.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-14** (intents) No intent redirection: intents received from outside are validated before `startActivity`/`send`.
      Check: no raw `getParcelableExtra` cast to Intent and started unchecked.
      Verify: grep for `getParcelableExtra` in the diff; read each use.
      Evidence expected: each use annotated.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-15** (clipboard) Sensitive values avoid the clipboard or clear it; no token ever crosses it silently.
      Check: copy actions on secrets are explicit and warned; autofill fills directly.
      Verify: exercise copy paths on the login screen.
      Evidence expected: the copy-path note.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-16** (dependencies) The dependency scan is green: no known-vulnerable versions of OkHttp, Coil, Room, or crypto libraries.
      Check: the vulnerability job (dependency audit) is green on the PR.
      Verify: run the audit task.
      Evidence expected: the green job link.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-17** (debug surface) Debug-only surfaces (test tags, dev menus, staging hosts) are compiled out of release.
      Check: release variant contains no dev menu entry point; test tags stripped if policy requires.
      Verify: install release; probe for the dev menu.
      Evidence expected: the probe result.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **S-18** (PII inventory) The feature's PII list is current: what is stored, where, for how long, and what the data-safety form claims.
      Check: new PII fields added by this PR are in the inventory document.
      Verify: read the inventory diff.
      Evidence expected: the inventory update in the PR.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** A "public" API key that is actually per-account secret (S-01); a debug menu reachable by tapping the logo five times in the release build (S-17); backup rules that never got updated when the token moved to EncryptedSharedPreferences (S-06); mapping files uploaded for the wrong flavor and useless for crash triage (S-10).

**Exit criteria.** Secrets are absent from the client, the attack surface (exported components, links, backup) is enumerated and minimized, and the release binary strips and maps what it must.

**Worked marking example.**

```text
S-05 (R-AND-22) Deep links validate before navigation.
  Mark: PASS
  Evidence: handleOrderDeepLink is the single gate; adb probes with
  "myapp://orders/abc" and "myapp://orders/-1" both landed on the list
  screen (session recording). Security gate run for PR #489.
```

**Gate tally.**

```text
Security gate  S-01..S-18
PASS: ____ / 18   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 11. Release gate

**Purpose.** Proves the artifact that ships is the artifact that was tested, signed, minified, mapped, and rolled out on purpose. It is the gate form of R-AND-60, LAW-14, and workflow 9 in `../workflows/android-feature-workflows.md`.

**When to run.** For every release build and every rollout action, including hotfixes. Pull performance and security evidence forward from their gates (M-11, S-09, S-10) rather than re-deriving it.

**In scope.** Variants, versioning, signing, minification, mapping, rollout, monitoring, rollback. **Out of scope.** Feature-level correctness (the other nine gates).

### Variant matrix (fill before marking items)

```text
                 debug          staging        release
applicationId    ____           ____           ____
base URL         ____           ____           ____
minify/shrink    off            ____           on (S-09)
logging          full, local    ____           stripped (S-08)
signature        debug key      ____           upload key (R-04)
mapping upload   n/a            ____           required (S-10)
```

- [ ] **R-01** (variant config) The release variant's applicationId, label, and environment match the matrix above, and the matrix matches the docs.
      Check: no staging host in the release config; no release-only endpoint in staging.
      Verify: read the variant build files against the matrix.
      Evidence expected: the filled matrix in the PR or release ticket.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-02** (versioning) versionCode increases monotonically; versionName follows the documented scheme; hotfixes reuse the scheme, not ad hoc numbers.
      Check: the release version against the previous release and the scheme doc.
      Verify: read the build file diff or the CI-provided version.
      Evidence expected: the previous and new versions, one line each.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-03** (dependencies) The release branch's dependency set is the reviewed one: no last-minute bumps without a re-run of the test gate.
      Check: `gradle.lockfile` or version catalog diff is empty or justified.
      Verify: read the lockfile diff.
      Evidence expected: the diff or its justification.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-04** (signing) The release build is signed with the upload key through Play App Signing; the keystore never lives in the repository or CI logs.
      Check: the signing config reads from a secure store; the keystore checksum matches the documented one.
      Verify: read the signing setup; confirm the keystore source.
      Evidence expected: the signing source description (no secrets quoted).
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-05** (R-AND-60) Minification and resource shrinking are on for release, and the R8 rules changed only with a build-vs-main comparison.
      Check: `isMinifyEnabled`, `isShrinkResources`; new keep rules listed with the reason each class is kept.
      Verify: read the rules diff; install the release build and smoke it.
      Evidence expected: the keep-rule list with reasons and the smoke result.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-06** (S-10) Mapping files are uploaded for this exact versionCode before rollout, and deobfuscation was verified once on a real crash symbol.
      Check: the mapping upload step ran for this build; one stack trace decodes.
      Verify: read the release job log; decode a sample trace.
      Evidence expected: the upload log line and the decoded sample.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-07** (baseline profile) The baseline profile artifact regenerated and shipped with this build when startup-affecting code changed.
      Check: the artifact date matches this release branch.
      Verify: read the profile artifact metadata.
      Evidence expected: the artifact name and date.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-08** (M-11) The release variant passed the smoke path on real devices, including the low-end reference device.
      Check: login, core list, and one write path exercised on the installed release build.
      Verify: perform the smoke path; record results.
      Evidence expected: the device list and the smoke log.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-09** (LAW-14) The compatibility list is current: routes, deep links, and serialized models changed by this release are documented, and old versions' behavior against new backends is stated.
      Check: the compatibility note from PF-09/A-13 is final, not a draft.
      Verify: read the release notes draft against the diff.
      Evidence expected: the compatibility section of the release notes.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-10** (rollout plan) The staged rollout percentage and its halt criteria are written before release: crash rate, ANR rate, and review-score thresholds with owners.
      Check: the plan names percentages, a timeline, and the metric thresholds that pause it.
      Verify: read the rollout plan document.
      Evidence expected: the plan's threshold table.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-11** (monitoring) Dashboards for crashes, ANRs, startup, and the feature's own funnels are live and watched for the first 24 hours.
      Check: the dashboard links exist in the run log; owners named.
      Verify: open each dashboard; confirm the release version filter.
      Evidence expected: the links in the run log (section 13).
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-12** (rollback) The rollback path is rehearsed on paper: who can halt the rollout, how long a halt takes, and what the users experience during rollback.
      Check: the halt action is one documented step; the fallback build exists.
      Verify: read the rollback section of the run log.
      Evidence expected: the halt procedure, one paragraph.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-13** (data safety) The Play data-safety form still tells the truth after this release: new PII, new collection purposes, and new third-party flows are reflected.
      Check: the inventory from S-18 matches the form.
      Verify: read the form and the inventory side by side.
      Evidence expected: the form sections reviewed, listed.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-14** (SDK policy) targetSdk and compileSdk comply with the Play policy window; any behavior change that the new SDK forces has a migration note.
      Check: the SDK versions against the policy calendar.
      Verify: read the build files and the policy calendar.
      Evidence expected: the versions and the note.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-15** (licenses) The license report regenerated and no copyleft library entered a bundled dependency unnoticed.
      Check: the license report diff; new libraries listed with their licenses.
      Verify: run the license report task.
      Evidence expected: the report diff or the new-library list.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-16** (store assets) Store listing changes for this release (screenshots, descriptions, feature graphics) match the feature set actually shipping.
      Check: the asset diff against the release notes.
      Verify: read the store draft.
      Evidence expected: the reviewed asset list.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-17** (gates closed) The other nine gates passed for this release branch: the run log records each gate's result and date.
      Check: the run log (section 13) has ten lines, one per gate.
      Verify: read the run log.
      Evidence expected: the completed run log attached to the release ticket.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

- [ ] **R-18** (evidence bundle) The release evidence bundle (build id, mapping confirmation, smoke logs, dashboards, rollout plan) is archived where the next release lead will find it.
      Check: the bundle path is in the run log and follows the same layout as previous releases.
      Verify: open the bundle path.
      Evidence expected: the path and the bundle's top-level listing.
      Mark: PASS / FAIL / N-A -- reason required: ____________________

**Common FAIL signatures.** Mapping uploaded for the staging flavor while the crash dashboard shows obfuscated release traces (R-06); a keep rule for "everything in `data`" added under deadline pressure and never revisited (R-05); a rollout plan whose halt criteria are "we will watch it" (R-10); the data-safety form updated after the store review caught it (R-13).

**Exit criteria.** The shipped artifact is signed, minified, mapped, smoke-tested on the reference device class, monitored with named thresholds, and reversible.

**Worked marking example.**

```text
R-10 (rollout plan) Staged rollout with halt criteria.
  Mark: PASS
  Evidence: 10% at T0, 50% at T+24h if crash rate < 0.5% and ANR < 0.3%,
  100% at T+72h. Halt owner: release lead (primary), tech lead (backup).
  Plan doc: releases/2025-01-rollout.md. Thresholds recorded in the run log.
```

**Gate tally.**

```text
Release gate  R-01..R-18
PASS: ____ / 18   FAIL: ____   N/A: ____ (all N/A reasons refutable)
Blocked while: any FAIL without a written exception.
```
## 12. Gate summary and cross-references

### 12.1 Which gate, when

| Gate | Items | Run on | Blocks |
| --- | --- | --- | --- |
| Pre-flight | PF-01..PF-14 | Before the first commit of a feature branch | Planning, not code |
| Architecture | A-01..A-16 | PRs that cross layers or add modules | Merge |
| Compose UI | U-01..U-18 | PRs that touch composables or screen state | Merge |
| Concurrency | C-01..C-14 | PRs that add coroutines, flows, or scopes | Merge |
| Networking | N-01..N-18 | PRs that touch endpoints, clients, or error mapping | Merge |
| Dependency injection | D-01..D-12 | PRs that touch bindings, scopes, or modules | Merge |
| Test | T-01..T-16 | Every PR, per layer group | Merge |
| Performance | M-01..M-14 | PRs touching startup, lists, images, allocations | Merge for risky paths; release always |
| Security | S-01..S-18 | PRs touching manifest, storage, links, release config | Merge; full gate at release |
| Release | R-01..R-18 | Every release build and rollout action | Ship |

### 12.2 Gates to laws

| Law | Primary gates | Items that prove it |
| --- | --- | --- |
| LAW-01 Unidirectional data flow | Architecture, Compose | A-03, A-16, U-04 |
| LAW-02 State hoisting | Compose | U-04, U-05 |
| LAW-03 Single source of truth | Architecture, Networking, DI | A-07, N-08, D-03 |
| LAW-04 Process death | Compose, Test, Architecture | U-13, T-11, A-09 |
| LAW-05 Lifecycle outlives components | Compose, Concurrency | U-08, C-06 |
| LAW-06 Configuration change | Compose, Test | U-13, T-11 |
| LAW-07 Structured concurrency | Concurrency, DI | C-01, C-12, D-03 |
| LAW-08 Cancellation is cooperative | Concurrency, Networking | C-04, C-09, N-05, N-14 |
| LAW-09 The main-thread law | Concurrency, Performance | C-03, M-08, M-14 |
| LAW-10 Composition locality | Compose | U-05, U-17 |
| LAW-11 Stability | Compose | U-05, U-17 |
| LAW-12 Preview-driven design | Compose, Test | U-03, U-11, T-09 |
| LAW-13 Modularization thresholds | Architecture, DI | A-01, A-12, D-04 |
| LAW-14 Backward compatibility | Architecture, Release | A-13, R-09, R-14 |
| LAW-15 Accessibility semantics | Compose, Test | U-09, U-10, T-08 |

### 12.3 Gates to rule groups

| Rule group (rule catalog) | Gate | Item range |
| --- | --- | --- |
| Architecture rules R-AND-01..10 | Architecture | A-01..A-11, A-16 |
| Compose UI rules R-AND-11..22 | Compose UI | U-01..U-18 |
| Coroutines and Flow rules R-AND-23..32 | Concurrency | C-01..C-14 |
| Networking and data rules R-AND-33..42 | Networking | N-01..N-18 |
| Dependency injection rules R-AND-43..48 | Dependency injection | D-01..D-12 |
| Testing rules R-AND-49..54 | Test | T-01..T-16 |
| Performance rules R-AND-55..60 | Performance | M-01..M-14 |
| Security rules and workflow | Security | S-01..S-18 |
| Release rules and workflow 9 | Release | R-01..R-18 |

### 12.4 Gates to workflows

| Workflow (workflows file) | Gates that close it |
| --- | --- |
| Workflow 1: New screen end-to-end | Pre-flight, Architecture, Compose, Concurrency, Test |
| Workflow 2: Network layer | Networking, Concurrency, Test |
| Workflow 3: Local persistence | Architecture, Networking (N-11), Test (T-06) |
| Workflow 4: XML to Compose | Compose UI, Performance |
| Workflow 5: Push notifications | Security (S-04, S-05, S-12), Concurrency |
| Workflow 6: Deep links | Security (S-05), Architecture (A-09, A-13), Compose (U-14) |
| Workflow 7: WorkManager job | Concurrency (C-12), Performance (M-14), Test |
| Workflow 8: Module extraction | Architecture, Dependency injection |
| Workflow 9: Release build setup | Release, Security, Performance |

### 12.5 The evidence bundle per gate, one line each

- **Pre-flight:** the ticket with answered questionnaires and named workflows.
- **Architecture:** the green arch-test job plus the traced state-field path.
- **Compose:** preview file paths, the recomposition counts, the 200% font screenshot.
- **Concurrency:** the scope-owner list, the cancellation rethrow grep, the virtual-time test run.
- **Networking:** timeout builder excerpt, the single-flight refresh test, the redaction evidence.
- **DI:** the verification job link and the binding-scope list.
- **Test:** the per-layer green runs, the randomized-order run, the quarantine list state.
- **Performance:** the three numbers (startup, frame percentiles, memory delta) with methods and device class.
- **Security:** the grep audits, the manifest and backup rules, the release logcat capture.
- **Release:** the matrix, the mapping confirmation, the rollout plan, the dashboards.
## 13. Gate run log

### 13.1 What the run log is

One document per release branch (or per week for trunk-based teams) that records every gate result in one place: gate, date, marker, PASS count, FAIL notes, N/A reasons, and the exception list. The release gate's R-17 reads it; the next release lead inherits it; audits start from it. The log is a filled copy of the templates below -- nothing clever.

### 13.2 The log template

```text
GATE RUN LOG -- release branch: ____________   period: ____ to ____

Pre-flight        date ____  marker ______  PASS __/14  FAILs: ____
  Notes: ________________________________________________________

Architecture     date ____  marker ______  PASS __/16  FAILs: ____
  Notes: ________________________________________________________

Compose UI       date ____  marker ______  PASS __/18  FAILs: ____
  Notes: ________________________________________________________

Concurrency      date ____  marker ______  PASS __/14  FAILs: ____
  Notes: ________________________________________________________

Networking       date ____  marker ______  PASS __/18  FAILs: ____
  Notes: ________________________________________________________

DI               date ____  marker ______  PASS __/12  FAILs: ____
  Notes: ________________________________________________________

Test             date ____  marker ______  PASS __/16  FAILs: ____
  Domain __/3  Data __/4  UI __/4  Health __/5
  Notes: ________________________________________________________

Performance      date ____  marker ______  PASS __/14  FAILs: ____
  startup: ______ms  p50: ______ms  p95: ______ms  mem delta: ______MB
  device class: ____________   build variant: ____________
  Notes: ________________________________________________________

Security         date ____  marker ______  PASS __/18  FAILs: ____
  Notes: ________________________________________________________

Release          date ____  marker ______  PASS __/18  FAILs: ____
  versionCode: ______  rollout: ______%  halt owner: ______
  dashboards: ____________  ____________  ____________
  Notes: ________________________________________________________

EXCEPTIONS REGISTERED THIS PERIOD (law/rule ID, reason, control, expiry):
  1. ______________________________________________________________
  2. ______________________________________________________________
  3. ______________________________________________________________

EVIDENCE BUNDLE PATH: ______________________________________________
```

### 13.3 Rules for keeping the log honest

- One line per gate per period; re-marks append a new line with a new date instead of overwriting -- the history is the point.
- Exception entries carry an expiry date, and expired exceptions surface at the next run as FAILs; nothing auto-renews.
- The evidence bundle path is a real, accessible location; a dead link is recorded as a FAIL on the release gate's R-18 at the next run.

## 14. Cadence and ownership

### 14.1 Cadence table

| Gate | Minimum cadence | Trigger that also forces a run |
| --- | --- | --- |
| Pre-flight | Per feature branch | Re-planning, new data source discovered |
| Architecture | Per PR in scope | New module, new public model |
| Compose UI | Per PR in scope | New state variant, new screen |
| Concurrency | Per PR in scope | New scope, dispatcher, or stream |
| Networking | Per PR in scope | New endpoint, new interceptor |
| DI | Per PR in scope | New binding or scope |
| Test | Every PR | Any logic change |
| Performance | Risky paths per PR; all before release | Budget renegotiation |
| Security | In-scope PRs; full at release | New permission, link, or storage path |
| Release | Every release | Hotfix, rollout percentage change |

### 14.2 Ownership matrix

- **Author:** marks the gate, attaches evidence, drafts N/A reasons and exceptions before review.
- **Reviewer:** challenges evidence; approves N/A reasons or asks for marks to change; cannot approve their own gate.
- **Tech lead:** owns the exception register; signs expiries longer than one sprint.
- **Release lead:** owns the release gate, the run log, and the evidence bundle path for that release.
- **Team:** owns the drift fix -- if the same item fails three runs in a row, the item gets a CI automation proposal (see 14.4), not a fourth manual run.

### 14.3 What happens on a FAIL

1. The FAIL gets a fix in the PR, or
2. an exception: law or rule ID, reason, compensating control, expiry -- recorded in the run log and the PR, or
3. an item re-scope proposal: if the team concludes the item is wrong for the project, it is rewritten or moved to N/A-by-policy in the next gate revision, with the PR that triggered it linked. Silent skipping is none of these and is treated as a FAIL.

### 14.4 From manual to automated

Items that fail repeatedly by machine-checkable means graduate into CI: the grep checks become lint or custom checks, the state-coverage check becomes an architecture test, the preview-compile check becomes a CI task. The goal of this pack is not more meetings; it is gates that eventually run themselves, with the printed form kept for the judgment calls that automation cannot make (N/A honesty, evidence sufficiency, budget renegotiation).
## 15. Adapting this pack to a project

### 15.1 The adaptation rule

A project adopts gates by starting from the full pack and marking N/A-by-policy for items that are structurally inapplicable -- never by silently deleting items. An N/A-by-policy lives in the project's gate config with a reason and a review date, so a project that later grows a network layer inherits the networking gate automatically instead of rediscovering it after an outage.

### 15.2 Pruning and adding items

- **Prune** an item only when its law or rule is genuinely unreachable in the project's architecture, and record the pruning next to the law citation.
- **Add** an item when a project-specific failure appeared twice; new items follow the pack's format (statement, check, verify, evidence expected, mark line) and cite the law or rule they serve. An item with no ID citation is a preference, not a gate item.
- **Tighten** a budget item (M-01, M-04) to the project's device fleet; loose budgets from other teams are someone else's numbers.

### 15.3 Thresholds this pack left open, deliberately

- Startup, jank, and memory budgets (M-01, M-04, M-09): fleet-dependent.
- Test runtime budgets (T-15): CI-dependent.
- Rollout thresholds and halt criteria (R-10): risk-appetite-dependent.
- Quarantine age limits (T-12): sprint-length-dependent.
Each open threshold needs one written number per project before the first release gate run; a gate with an unwritten budget defers the argument to the worst possible moment, which is the release itself.

### 15.4 Introducing gates to an existing codebase

Adopt in this order: pre-flight and test gates first (they cost nothing and change habits), then architecture and concurrency (they catch the expensive classes of bug), then networking, DI, compose (they need the earlier habits), then performance and security (they need evidence infrastructure), and release last (it depends on all of them). Teams that start with the release gate discover the other nine gates' gaps during a rollout, which is the most expensive possible ordering.

## 16. The items most often argued

Ten items generate most gate discussions; the resolution is stated here so the argument ends the same way every time.

1. **N-01 (timeouts).** "The server is usually fast." The deadline is for the day it is not; zero-timeout is the bug.
2. **C-01 (GlobalScope).** "Just for one log line." Unowned work is unowned failure; it goes to an owned scope or nowhere.
3. **C-04 (cancellation rethrow).** "But then my error handling does not run." Correct: cancelled work must not run error handling; that is what cancellation means.
4. **U-03 (previews per state).** "Ready is the important one." The states users see when things go wrong are the important ones.
5. **U-09 (semantics).** "There is no time for a11y this sprint." The description is the same string the test needs; it is not extra work, it is where the work already goes.
6. **A-07 (offline-first).** "This screen is tiny." The screen's data outlives the screen; the cache is where that truth belongs regardless of screen size.
7. **M-04 (jank budget).** "Nobody complained." Complaints are the failure mode the budget exists to prevent; the budget is set before the complaint.
8. **S-01 (no client secrets).** "Everyone ships this key." The key's blast radius does not shrink because shipping it is common.
9. **R-06 (mapping upload).** "We will upload if there are crashes." Deobfuscation discovered during an incident is deobfuscation performed while users hurt.
10. **R-10 (halt criteria).** "We will judge when it is live." Judgment without pre-agreed thresholds is mood, and moods do not stop rollouts.

## 17. Printing and pasting guidance

- Print one gate per page; the tally card (section 1.5) belongs at the bottom of each page.
- When pasting into a PR template, paste the items in scope only, with their evidence lines -- the "when to run" prose stays in this file, not in the template.
- In paper form, mark with pen: PASS / FAIL / N-A in the margin next to the item ID, reasons on the back of the sheet, transcribed to the run log the same day.
- For tool-based gating, keep the item IDs stable: CI jobs and dashboards reference `A-01`-style IDs, and renumbering breaks the trail.
## 18. A worked gate run

A two-engineer team adds "saved bookmarks" to an existing articles app: a screen, one endpoint, one table. Below is the gate run for the PR, compressed to the items that were non-trivial to mark; the full run marked every item, and the run log got its ten lines. The point of the example is the evidence pattern -- every PASS names something a reviewer can open, run, or click.

### 18.1 Pre-flight (run before the first commit)

```text
PF-03 (state machine derivable)  PASS
  Variants written in the ticket: Loading, Ready(bookmarks),
  Empty("No bookmarks yet" + "Browse articles" action),
  Error(retryable=persistence or network), plus Ready(isRefreshing)
  for pull-to-refresh. Reviewer accepted on ticket review.

PF-06 (graph verifies on main)   PASS
  `./gradlew :app:assembleRelease` on main at 3f31a2 -- Hilt graph
  compiled, no new bindings pending.

PF-08 (schema plan)              PASS
  New table bookmarks(id TEXT PK, articleId TEXT, savedAt INTEGER);
  schema 4 -> 5; exported schema committed; migration test planned
  (cross-checked against topic 12 of the examples file).

PF-12 (PII plan)                 PASS
  Bookmarks contain article ids only; no PII; storage via Room under
  the existing encrypted file path. Data-safety form unaffected.
```

### 18.2 Architecture gate

```text
A-03 (one UI state, StateFlow)   PASS
  BookmarksViewModel exposes StateFlow<BookmarksUiState> via
  asStateFlow(); the diff contains no parallel booleans. ViewModel
  test asserts Loading then Ready with a fake repository (Turbine).

A-04 (DTOs stay in data layer)   PASS
  BookmarkDto lives in :core:data; UI receives BookmarkUi. Grep for
  kotlinx.serialization imports in :feature:bookmarks: empty.

A-07 (local storage source of truth)  PASS
  Screen observes dao.observeBookmarks() through the repository;
  the fetch writes into Room; network failure with rows on disk
  serves stale data (repository test bookmarkStaleFallback).

A-09 (nav state via SavedStateHandle)  FAIL -> fixed
  First push read the route id from the composable's arguments and
  passed it into the ViewModel constructor by hand. Reviewer cited
  topic 10; second push uses SavedStateHandle.toRoute. Re-marked
  PASS with the commit hash in the run log.

A-16 (one writer per state)      PASS
  Traced field `bookmarks`: written by BookmarkRepository.refresh
  only; the screen only reads. Trace recorded in the PR comment.
```

### 18.3 Concurrency gate

```text
C-01 (no unowned scopes)         PASS
  rg "GlobalScope" over the feature module: no hits. The pull-to-
  refresh path launches in viewModelScope.

C-04 (cancellation rethrow)      PASS
  Two broad catches in BookmarkRepository; both rethrow
  CancellationException first (same shape as examples topic 7).
  Grep output attached.

C-07 (WhileSubscribed(5_000))    PASS
  stateIn(viewModelScope, WhileSubscribed(5_000), Loading) --
  the 5s grace was chosen because the screen is reachable from a
  list; rotation re-collects without re-fetching.

C-09 (cooperative cancellation)  FAIL -> exception granted
  The bookmark prune job uses a fixed cutoff query, not a loop, so
  there is nothing to cancel cooperatively; the reviewer confirmed
  the "no unbounded while" reading and the mark moved to PASS with
  the reasoning recorded. (The FAIL was a marking error, not code.)
```

### 18.4 Compose UI gate

```text
U-03 (previews per state)        PASS
  BookmarksScreenPreview.kt: Loading, Ready(sample), Ready(sample,
  isRefreshing), Empty, Error(sample) -- five previews; preview
  compile job green on CI run 2201.

U-06 (stable keys)               PASS
  items(bookmarks, key = { it.articleId }); no itemsIndexed without
  keys in the diff.

U-09 (semantics on interactive elements)  PASS
  Every icon-only action has a contentDescription ("Remove bookmark",
  "Open article"); TalkBack pass recorded in the run log.

U-13 (process death)             PASS
  adb shell am kill + relaunch mid-scroll: list position restored
  via rememberSaveable; the restore steps recorded in the PR.
```

### 18.5 What the run log line said

```text
Architecture     date 2025-01-14  marker AV  PASS 15/16  FAILs: 0
  One FAIL re-marked PASS after fix (A-09, commit 91ac3); evidence
  updated. Compose UI 18/18, Concurrency 14/14, Networking 17/18
  (N-15 N/A: bookmark fetch is a read; progress out of scope).
```

The pattern to take from this example: the marks are boring because the evidence is concrete. Where a mark needed a second look (A-09's fix, C-09's marking error), the run log says what happened -- and that history is what makes the next gate run faster.
## 19. Gate-to-FAQ and troubleshooting map

When a gate item fails and the failure needs debugging rather than fixing, the FAQ in `../faq/android-faq.md` carries the step-by-step diagnosis. This map points from the failing item to the diagnostic entry, so a FAIL never dead-ends at "it is broken".

| Failing item | Likely symptom | Diagnostic entry in the FAQ |
| --- | --- | --- |
| C-03, M-08 | ANR or StrictMode violations on the touched screen | Q58 (ANR diagnosis steps) |
| M-04, M-05 | Scroll stutter on the new list | Q59 (jank triage), Q63 (slow LazyColumn) |
| M-02, M-03 | Startup regression after the PR | Q61 (cold startup measurement), Q60 (baseline profiles) |
| M-09 | Memory grows across repetitions | Q62 (finding leaks) |
| T-08, T-12 | UI tests flake in CI only | Q49 (deterministic Compose tests), Q51 (flaky instrumented tests) |
| D-06, N-12 | Build fails on the graph or on Kapt | Q74 (kapt/Hilt build failures), Q76 (dependency conflicts) |
| R-05 | Release build crashes where debug passed | Q79 (R8 breaking the app) |
| N-06 | Users logged out under parallel requests | Q39 (token refresh without races) |
| A-03, U-01 | Flags and inconsistent screens | Q12-Q18 (Compose state group) |
| C-07 | Screen refetches on every rotation | Q28 (WhileSubscribed), Q18 (lifecycle-aware collection) |
| S-06, S-07 | Backup or cleartext finding in review | Q71 (backup rules), Q70 (network security config) |
| R-14 | Play policy warning on targetSdk | Q80 (compileSdk/targetSdk/minSdk choices) |

Two diagnostic habits worth naming because they recur across every row: reproduce on the reference device class before trusting a measurement, and reproduce on the release variant before trusting a behavior. Most gate failures that "cannot be reproduced" were reproduced on the wrong build or the wrong device.

## 20. Honesty drills: scenario, mark, reasoning

Each drill is a real marking dilemma with the pack's answer. Run them once with the team; after that, the answers are precedent.

**Drill 1.** The item is C-10 (bounded retries). The PR adds a retry helper with `maxAttempts = 5` and exponential backoff, used on a POST that creates orders, with no idempotency key.
Mark: FAIL. Bounded is not the whole rule; idempotent matters more for POST. Fix with an idempotency key or exclude the endpoint. (R-AND-42)

**Drill 2.** The item is U-10 (200% font). The screenshot at 200% shows clipped button labels on one screen.
Mark: FAIL. The evidence disproves the item. The fix is sizing, not a smaller font scale.

**Drill 3.** The item is M-02 (startup measured). Startup paths did not change in this PR.
Mark: N/A with the structural reason "no startup-path code touched; last measurement 2025-01-02 in the run log". This N/A survives review because it names the last measurement.

**Drill 4.** The item is T-06 (migration test). The schema change adds an index only, no column.
Mark: PASS requires the test anyway -- index-only migrations still validate schema shapes, and the test is cheap. A "no data at risk" N/A would be behavioral, not structural.

**Drill 5.** The item is S-11 (signature verification). The app ships to Play and to enterprise distribution.
Mark: FAIL as marked, then split: the Play-distributed build keeps the check; the enterprise build records an exception with the compensating control (MDM-enforced install source). One item, two artifacts, two marks -- the run log notes both.

**Drill 6.** The item is R-08 (release smoke). The smoke path passed on the reference device, but the release notes changed after the run.
Mark: FAIL, re-run the smoke after the notes change -- the artifact changed, so the evidence expired.

**Drill 7.** The item is A-06 (features never depend on features). The feature imports a `:feature:settings` constant for a shared flag.
Mark: FAIL. The constant moves to `:core:` or becomes a binding; the fix is structural, not a lint suppression.

**Drill 8.** The item is N-10 (log redaction). The debug build logs bodies, and the reviewer sees a token in the PR's logcat screenshot.
Mark: FAIL. Redaction is by default; a debug screenshot with a token proves the default is wrong, and the token is now compromised -- rotate it and record that in the run log.

**Drill 9.** The item is D-03 (scopes match lifetimes). A `@Singleton` holds a per-user cache.
Mark: FAIL. The scope outlives the user session; either scope it per session (a binding keyed to the login lifecycle) or clear it at logout with a test proving the clear.

**Drill 10.** The item is U-13 (process death). The screen has no state worth saving.
Mark: PASS with the reason "verified: the screen renders fully from route arguments; nothing else transient". This PASS is honest because it states what was verified, not what was assumed.

**Drill 11.** The item is T-15 (runtime budget). The new tests double the unit stage.
Mark: FAIL or PASS-with-justification depending on the project's stated policy; the item exists to force the conversation, and the conversation's outcome goes in the run log either way.

**Drill 12.** The item is M-12 (reference device). The team has no low-end device today; the emulator profile simulates one.
Mark: PASS with the evidence naming the profile as a simulation, plus an expiry note to re-measure on hardware within two sprints. Simulation is evidence of direction, not of magnitude -- the log keeps the distinction.

**Drill 13.** The item is S-04 (exported components). An exported receiver exists for a partner SDK integration that must stay.
Mark: PASS with the manifest diff comment naming the consumer and the permission guarding the receiver. "Named consumer" is the item's test; the receiver stays and the reason is on record.

**Drill 14.** The item is R-17 (gates closed). Nine gates passed; performance has one FAIL without exception because the jank budget is 1ms over.
Mark: FAIL. The release blocks until the budget is met, the exception is recorded with a compensating control (a follow-up optimization with an owner and a date), or the budget is renegotiated in writing. One of the three -- never "ship anyway".

The drills share one lesson: the mark is the start of a sentence, and the evidence is the rest of it. A gate run with marks but no sentences is a ritual; this pack is not that.
## 21. The quick gate for small PRs

Not every PR earns ten gates. For changes that touch one module, add no endpoints, no screens, and no manifest entries, run this twelve-item subset instead, and record it as one run-log line. The subset is deliberately conservative: when the change grows mid-review, the full gates apply.

- [ ] **QG-01** The change stays in the modules it named; no new cross-module imports (A-01, A-06).
- [ ] **QG-02** No new state shape outside a sealed type; no parallel booleans added (A-03, U-01).
- [ ] **QG-03** No composable below a slot gained a ViewModel dependency (U-04).
- [ ] **QG-04** No new coroutine outside an owned scope; no GlobalScope (C-01).
- [ ] **QG-05** No broad catch without a cancellation rethrow (C-04, N-05).
- [ ] **QG-06** No new network call without an explicit timeout (N-01).
- [ ] **QG-07** No new binding with a scope mismatch (D-03, D-04).
- [ ] **QG-08** Tests added or updated for the changed logic; suite green (T-01, T-13).
- [ ] **QG-09** No new StrictMode violation on the touched flows (M-08, C-03).
- [ ] **QG-10** No manifest, permission, or backup-rule change (S-04, S-06, S-12).
- [ ] **QG-11** No schema change without its migration test (T-06, N-11).
- [ ] **QG-12** No secret, token, or raw exception text in logs or UI (S-01, S-08, U-16).

If any quick-gate item fails, the PR moves to the full gate for the affected area -- the quick gate is a filter, not a substitute. The mapping above lets the reviewer name the full gate's items without re-reading this file.

## 22. Item index by ID

One line per item; the full statement, checks, and evidence live in the gate sections.

**Pre-flight (PF)**

| ID | Item in one line |
| --- | --- |
| PF-01 | Entry point decided |
| PF-02 | Data owner identified |
| PF-03 | State machine derivable |
| PF-04 | Process-death behavior decided |
| PF-05 | Dispatcher and clock injection points exist |
| PF-06 | Graph compiles or verifies on main |
| PF-07 | Network plan: timeouts, retries, error mapping |
| PF-08 | Schema change plan with migration |
| PF-09 | Compatibility surface listed |
| PF-10 | Reference device class named |
| PF-11 | Test plan per layer sketched |
| PF-12 | PII storage and redaction plan |
| PF-13 | No new frameworks or stacks |
| PF-14 | Workflow selection recorded |

**Architecture (A)**

| ID | Item in one line |
| --- | --- |
| A-01 | Layer dependencies point inward |
| A-02 | Domain stays pure |
| A-03 | One UI state per screen via StateFlow |
| A-04 | DTOs stay in the data layer |
| A-05 | No Context below the UI layer |
| A-06 | Features never depend on features |
| A-07 | Local storage is the source of truth |
| A-08 | No business logic in composables |
| A-09 | Nav state through SavedStateHandle |
| A-10 | No global mutable state |
| A-11 | One-shot events delivered once |
| A-12 | Modularization thresholds respected |
| A-13 | Compatibility surface intact |
| A-14 | Architecture tests run in CI |
| A-15 | No god classes |
| A-16 | One writer per state field |

**Compose UI (U)**

| ID | Item in one line |
| --- | --- |
| U-01 | All UI states modeled |
| U-02 | Lifecycle-aware collection of one state flow |
| U-03 | Previews cover every state |
| U-04 | Stateless shims and value-plus-callback leaves |
| U-05 | Stable parameters at boundaries |
| U-06 | Stable keys and content types in lists |
| U-07 | Lean list items |
| U-08 | Effects keyed and torn down |
| U-09 | Semantics on interactive elements |
| U-10 | Touch targets and 200% font |
| U-11 | Previews compile in CI |
| U-12 | Semantics-based UI tests, no sleeps |
| U-13 | Transient state survives death and rotation |
| U-14 | Back interception intentional and reversible |
| U-15 | Per-state composition matches the catalog |
| U-16 | No raw exceptions, PII, or tokens in UI |
| U-17 | Recomposition proportional to change |
| U-18 | New screens are Compose |

**Concurrency (C)**

| ID | Item in one line |
| --- | --- |
| C-01 | No unowned scopes |
| C-02 | Dispatchers injected and deliberate |
| C-03 | Main thread never blocks |
| C-04 | CancellationException rethrown |
| C-05 | StateFlow for state, events on SharedFlow or channel |
| C-06 | Lifecycle-aware collection |
| C-07 | WhileSubscribed(5_000) with a real initial value |
| C-08 | High-frequency streams throttled |
| C-09 | Cancellation cooperative |
| C-10 | Retries bounded and idempotent |
| C-11 | Virtual-time ViewModel tests |
| C-12 | Long-lived work in a deliberate owner |
| C-13 | supervisorScope for independent parallel work |
| C-14 | One named app scope |

**Networking (N)**

| ID | Item in one line |
| --- | --- |
| N-01 | Explicit timeouts on every call |
| N-02 | One client per configuration |
| N-03 | Environment per variant, not per if |
| N-04 | Errors mapped at the repository |
| N-05 | Cancellation rethrown first in mapping |
| N-06 | Single-flight auth refresh |
| N-07 | TLS only, pinning per workflow |
| N-08 | Reads offline-first |
| N-09 | Retries idempotent and bounded |
| N-10 | Logs redacted, stripped in release |
| N-11 | Room writes transactional |
| N-12 | Serialization contract tests |
| N-13 | No secrets in the client |
| N-14 | Requests cancel with their owner |
| N-15 | Long transfers report progress |
| N-16 | Cache headers and TTL agree |
| N-17 | API version handling explicit |
| N-18 | A test proves timeout becomes Timeout |

**Dependency injection (D)**

| ID | Item in one line |
| --- | --- |
| D-01 | Constructor injection everywhere |
| D-02 | One DI framework |
| D-03 | Scopes match lifetimes |
| D-04 | Thin per-layer modules |
| D-05 | @Binds or factory for interface bindings |
| D-06 | Graph verified at build or in CI |
| D-07 | Dispatchers and clocks injectable |
| D-08 | Primitives qualified or wrapped |
| D-09 | Test doubles through the framework |
| D-10 | No service locator |
| D-11 | Registries via multibindings |
| D-12 | Graph shape stable and explained |

**Test (T)**

| ID | Item in one line |
| --- | --- |
| T-01 | Domain JVM-first |
| T-02 | ViewModel tests with virtual time |
| T-03 | Every ErrorReason has a test |
| T-04 | Serialization contract tests |
| T-05 | Single-flight and stale fallback tests |
| T-06 | Migration test per schema bump |
| T-07 | Instrumented smoke per feature |
| T-08 | Semantics UI tests, no sleeps |
| T-09 | One UI test per state variant |
| T-10 | Screenshot tests for critical components |
| T-11 | Rotation and process death exercised |
| T-12 | Flakes fixed or deleted in the sprint |
| T-13 | Tests isolated and order-independent |
| T-14 | Time, randomness, locale pinned |
| T-15 | Runtime budgets respected |
| T-16 | Behavior-shaped test names |

**Performance (M)**

| ID | Item in one line |
| --- | --- |
| M-01 | Startup budget written down |
| M-02 | Startup measured with the accepted method |
| M-03 | Baseline profile ships and regenerates |
| M-04 | Frame health meets the jank budget |
| M-05 | Recomposition counts proportional |
| M-06 | Lazy lists fed by bounded queries |
| M-07 | Images sized and cached |
| M-08 | StrictMode triaged to zero new findings |
| M-09 | Memory flat across repetitions |
| M-10 | Allocation hotspots reviewed |
| M-11 | Measurements on the release variant |
| M-12 | Reference device class used |
| M-13 | Size delta within budget |
| M-14 | Periodic work has backoff and constraints |

**Security (S)**

| ID | Item in one line |
| --- | --- |
| S-01 | Zero client secrets |
| S-02 | Integrity verified server-side |
| S-03 | Secrets in Keystore-backed storage |
| S-04 | Exported components minimal and intentional |
| S-05 | Deep links validated at one gate |
| S-06 | Backup rules exclude sensitive data |
| S-07 | Cleartext denied, pinning per workflow |
| S-08 | Logs redacted and stripped |
| S-09 | R8 full mode with shrinking |
| S-10 | Mapping uploaded per version |
| S-11 | Signature and installer verification |
| S-12 | Permissions minimal with denial paths |
| S-13 | WebView hardened |
| S-14 | No intent redirection |
| S-15 | Clipboard never silently carries secrets |
| S-16 | Dependency vulnerability scan green |
| S-17 | Debug surface compiled out |
| S-18 | PII inventory current |

**Release (R)**

| ID | Item in one line |
| --- | --- |
| R-01 | Variant matrix correct |
| R-02 | Versioning scheme followed |
| R-03 | Dependency set reviewed |
| R-04 | Upload key via Play App Signing |
| R-05 | Minify and shrink on, rules justified |
| R-06 | Mapping uploaded and deobfuscation verified |
| R-07 | Baseline profile shipped |
| R-08 | Release smoke on real devices |
| R-09 | Compatibility list current |
| R-10 | Rollout plan with halt criteria |
| R-11 | Dashboards live for 24 hours |
| R-12 | Rollback path rehearsed |
| R-13 | Data-safety form truthful |
| R-14 | SDK policy compliance |
| R-15 | License report clean |
| R-16 | Store assets match the release |
| R-17 | All gates closed |
| R-18 | Evidence bundle archived |
## 23. Summary

- Ten gates, 150 items, one marking rule: PASS with evidence, FAIL with a fix or a written exception, N/A with a refutable structural reason. An unmarked item counts as FAIL.
- Every item names what to check, how to verify it, and what evidence is expected -- a gate conversation is about artifacts, not opinions.
- Evidence follows the method: startup from `am start -W` or macrobenchmark, jank from `gfxinfo framestats` on a scripted path, memory from the profiler and `meminfo`, security from grep audits and release-build probes.
- N/A honesty is the pack's integrity: structural reasons only, written for the reviewer, never for MUST-rule items without a recorded exception.
- The run log keeps the history: one line per gate per period, exceptions with expiries, and the evidence bundle path.
- Gates automate themselves over time: repeated manual failures become CI checks, and the printed form stays for the judgment calls -- evidence sufficiency, budget renegotiation, and N/A honesty.

How the pack connects to the rest of the skill, one line each:

- `../laws/android-architecture-laws.md` -- the why behind every item, cited by ID.
- `../rules/android-rule-catalog.md` -- the checkable form each item verifies, with severity and exception policy.
- `../workflows/android-feature-workflows.md` -- the sequences that end in these gates, with pre-flight questionnaires feeding the pre-flight gate.
- `../examples/annotated-kotlin-examples.md` -- the code shapes several items cite as their reference pattern.
- `../references/android-compose-ui-states.md` -- the state catalog U-01 and U-15 compare against.
- `../workflows/android-security-and-build-hardening.md` -- the hardening layers S-01 to S-11 implement.
- `../faq/android-faq.md` -- the diagnostic entries a FAIL can link to (section 19 maps them).

The shortest possible statement of the pack's intent: **a gate is a conversation between the change and the evidence; this file fixes the questions so the team can spend its judgment on the answers.**
## 24. The one-page wall card

Print this card and put it where reviews happen. It is the pack compressed to the decisions that catch the most defects per minute of attention.

```text
COLESTRO ANDROID -- WALL CARD

MARKING RULE
  PASS  = item satisfied + evidence attached
  FAIL  = not satisfied -> fix it, or record an exception
          (rule ID, reason, compensating control, expiry)
  N/A   = structurally inapplicable -> one refutable reason
  Unmarked counts as FAIL. A reason nobody can refute is a FAIL.

STATE
  One sealed UiState per screen. No parallel booleans.
  Values in, callbacks out. One stateful slot per screen.
  Events are not state. State survives process death.

COROUTINES
  Owned scopes only. Injected dispatchers. No main-thread blocking.
  supervisorScope for independent siblings. Never swallow
  CancellationException. WhileSubscribed(5_000) for UI streams.

NETWORK
  Explicit timeouts. Errors become domain results at the repository.
  One auth refresher. Bounded, idempotent retries. DB is the truth.

DI
  Constructor injection. Thin per-layer modules. Scopes match
  lifetimes. The graph compiles or verifies in CI.

TESTS
  JVM first. Virtual time for ViewModels. Semantics for UI.
  Contract tests for serialization. No sleeps. Fix flakes this sprint.

PERFORMANCE
  Measure: am start -W | gfxinfo framestats | profiler + meminfo.
  Budgets written down. Release variant. Reference device class.

SECURITY
  No client secrets. Keystore storage. Minimal exported components.
  Deep links validated once. Backup rules exclude secrets.
  Logs redacted, stripped in release. Mapping uploaded.

RELEASE
  Variant matrix. Upload key via Play App Signing. Minify + mapping.
  Smoke on release. Staged rollout with halt criteria. Rehearsed
  rollback. Evidence bundle archived.

THE HONESTY RULE
  If you cannot attach the evidence, it is not PASS.
```
### 24.1 Reading order for a first-time gate runner

Run the gates in this order the first time; each step makes the next one cheaper.

1. **Read section 1 twice.** The marking rule and the N/A honesty rule are the parts teams skip and then regret; they are two pages and they settle every later argument.
2. **Run the pre-flight on your next feature.** It costs twenty minutes and it is the only gate that saves work instead of verifying it.
3. **Run the test gate on the same PR.** It needs no tooling beyond the CI you already have, and its FAILs teach the evidence discipline the other gates assume.
4. **Add the architecture and concurrency gates.** They are grep-heavy by design; the greps are five minutes and they catch the expensive bug classes.
5. **Wire up the networking, DI, and compose gates** as their areas change; by now the evidence habits from steps 2-4 make them fast.
6. **Set the performance budgets** (the open thresholds in section 15.3) and run the performance gate on one real screen end to end, methods and all, once -- the first full run teaches more than the summary ever will.
7. **Run the security gate before your next release**, not after the first security review of the codebase; its grep audits are the cheapest security work available.
8. **Close the loop with the release gate and the run log.** The first full release run will surface the gaps in steps 1-7; fix the gaps, not the gate.

A note on the first full cycle: it will feel slow, roughly twice the cost of a code review without gates. That cost falls to near the review-only baseline within a handful of runs, because the evidence attaches to work you were already doing -- the CI jobs, the screenshots, the greps -- and because the marks stop needing discussion once the evidence format settles. What does not fall away is the judgment, and that is the point: the pack spends your attention on the decisions that need it.
## 25. Where each item's reasoning lives

Every gate item cites a law or rule; the reasoning behind that citation lives in one of the files below. This table is the fastest route from "why does this gate item exist" to the answer, for the twenty citations reviewers ask about most.

| When someone asks... | The answer lives in |
| --- | --- |
| Why one UiState per screen (A-03, U-01)? | LAW-01 and LAW-03 in `../laws/android-architecture-laws.md`; topic 1 of `../examples/annotated-kotlin-examples.md` shows the failure |
| Why stateless leaves (U-04)? | LAW-02; R-AND-11 and R-AND-14 carry the checkable form |
| Why SavedStateHandle for nav args (A-09)? | LAW-04 (process death); R-AND-09; topic 10 |
| Why WhileSubscribed(5_000) (C-07)? | R-AND-31; topic 6 demonstrates the rotation and backgrounding behavior |
| Why rethrow cancellation (C-04, N-05)? | LAW-08; R-AND-27; topic 7 shows the fake-error failure mode |
| Why offline-first (A-07, N-08)? | LAW-03; R-AND-07 and R-AND-39; topic 8 |
| Why inject dispatchers (C-02, D-07)? | LAW-09; R-AND-24 and R-AND-47; topic 9 shows the qualifier pattern |
| Why previews per state (U-03, U-11)? | LAW-12; R-AND-19; topic 2 shows the payoff |
| Why semantics everywhere (U-09, T-08)? | LAW-15; R-AND-18 and R-AND-51; topic 11 |
| Why one OkHttp client (N-02)? | R-AND-33; connection pool and interceptor sharing are the mechanism |
| Why single-flight refresh (N-06, T-05)? | R-AND-35 and R-AND-42; topic 8 implements it with a mutex |
| Why thin modules (D-04, A-12)? | LAW-13; R-AND-46; the workflows file's module-extraction thresholds |
| Why migration tests (T-06, N-11)? | R-AND-38; topic 12 shows the MigrationTestHelper shape |
| Why measure on release (M-11)? | R-AND-60; debug variants hide the costs R8 and profiling surface |
| Why no client secrets (S-01)? | R-AND-40 and the hardening workflow's layer 1 |
| Why backup rules (S-06)? | The hardening workflow's storage layer; platform backup behavior |
| Why mapping upload (R-06, S-10)? | R-AND-60 and the hardening workflow's layer 2 |
| Why halt criteria (R-10)? | Workflow 9's release steps; the rollout plan is the checkable form |
| Why the quick gate (section 21)? | The ownership matrix in section 14; small PRs earn proportionate gates |
| Why the FAQ map (section 19)? | The FAIL-handling protocol in section 14.3; diagnosis belongs to the FAQ |

The rule behind the table: this pack asks questions with evidence, the rules file states contracts with verification, the laws file gives reasons with failure modes, and the examples file shows the code. When a gate discussion drifts into re-arguing a reason, the table ends it by pointing at the file that owns the answer.

Cross-file rule for maintainers: items here cite IDs, never restate law text; when a rule changes, the citing items change in the same PR, and when a budget moves, the run log records the old and new number with dates. The pack stays one system because every part points at another part instead of copying it.

End of the gates layer.
End of the Android gate checklists.

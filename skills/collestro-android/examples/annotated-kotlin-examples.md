# Annotated Kotlin Examples (Collestro Android)

Collestro Android -- examples layer. Twelve annotated code pairs covering the decisions an Android engineer makes weekly: how to model screen state, when a composable should own state, how effects and coroutines stay lifecycle-safe, where errors get mapped, how caches and dependency graphs are shaped, and how navigation, UI, and persistence are tested. Every topic shows a broken version first and a corrected version second, with the failure modes named where they occur in the code.

This file demonstrates the laws in `../laws/android-architecture-laws.md` and the rules in `../rules/android-rule-catalog.md`. It does not restate them: for the non-negotiable statement, read the law; for the checkable contract, read the rule; for the correct sequence of steps, follow the matching workflow in `../workflows/android-feature-workflows.md`; for pass/fail evidence, run the corresponding gate in `../checklists/android-gate-checklists.md`. Quick answers and troubleshooting live in `../faq/android-faq.md`.

## Table of contents

- [1. What this file is](#1-what-this-file-is)
- [2. The annotation convention](#2-the-annotation-convention)
- [3. How to use these pairs in review and gates](#3-how-to-use-these-pairs-in-review-and-gates)
- [4. Topic 1: ViewModel UiState versus boolean flags](#4-topic-1-viewmodel-uistate-versus-boolean-flags)
- [5. Topic 2: Stateless versus stateful composables](#5-topic-2-stateless-versus-stateful-composables)
- [6. Topic 3: remember and derivedStateOf, used and misused](#6-topic-3-remember-and-derivedstateof-used-and-misused)
- [7. Topic 4: LaunchedEffect, DisposableEffect, and lifecycle-safe effects](#7-topic-4-launchedeffect-disposableeffect-and-lifecycle-safe-effects)
- [8. Topic 5: viewModelScope, supervisorScope, and owned scopes](#8-topic-5-viewmodelscope-supervisorscope-and-owned-scopes)
- [9. Topic 6: Combining Flows into one screen state](#9-topic-6-combining-flows-into-one-screen-state)
- [10. Topic 7: Retrofit errors mapped into a sealed result](#10-topic-7-retrofit-errors-mapped-into-a-sealed-result)
- [11. Topic 8: The offline-first repository cache pattern](#11-topic-8-the-offline-first-repository-cache-pattern)
- [12. Topic 9: Hilt module design and the Koin equivalent](#12-topic-9-hilt-module-design-and-the-koin-equivalent)
- [13. Topic 10: Compose navigation with typed arguments](#13-topic-10-compose-navigation-with-typed-arguments)
- [14. Topic 11: Compose testing with semantics](#14-topic-11-compose-testing-with-semantics)
- [15. Topic 12: Room DAOs and forward-only migrations](#15-topic-12-room-daos-and-forward-only-migrations)
- [16. Pair index by rule and gate](#16-pair-index-by-rule-and-gate)
- [17. Extending this file](#17-extending-this-file)
- [18. A worked review walkthrough](#18-a-worked-review-walkthrough)
- [19. Glossary and notation](#19-glossary-and-notation)
- [20. Common cross-topic combinations](#20-common-cross-topic-combinations)
- [21. Anti-pattern quick reference](#21-anti-pattern-quick-reference)
- [22. Summary](#22-summary)

## 1. What this file is

### 1.1 Purpose

Each topic is a decision that shows up in nearly every Android codebase, written as a contrast pair. The broken version is not a strawman: it is code that compiles, passes a casual manual test, and fails in production under rotation, backgrounding, slow networks, or a second concurrent event. The corrected version changes as little as possible to remove the failure modes, because examples that rewrite the whole design teach nothing about the decision at hand.

The topics were chosen so that every law in `../laws/android-architecture-laws.md` and every gate in `../checklists/android-gate-checklists.md` has at least one runnable demonstration. If a review comment cites a rule and the engineer wants to see the shape of the fix, this file is the link that gets pasted.

### 1.2 What is out of scope

- Library version facts, dependency coordinates, and release notes: those live in `../sources/android-library-repos.md`. Snippets here assume a current stable Compose, coroutines, and Hilt line without pinning versions.
- Step-by-step procedures (how to migrate an XML screen, how to cut a release): those live in `../workflows/android-feature-workflows.md`. A topic here shows the shape of the final code, not the sequence to get there.
- The full catalog of UI states (loading, skeletons, empty, offline banners, conflict screens): the state composition catalog lives in `../references/android-compose-ui-states.md`. Topics 1, 6, and 8 touch it only where state modeling and error mapping meet it.

### 1.3 Reading order

New engineers: read section 2, then topics 1, 2, and 4 -- they form the state and effects spine. Before a networking ticket, read topics 7 and 8; before a DI or modularization ticket, read topics 9 and 10. Reviewers: jump straight to the topic cited in the review comment; each topic is self-contained.

## 2. The annotation convention

### 2.1 The fixed structure of a topic

Every topic in this file has the same six parts:

1. **Context** -- when the decision appears and what forces are in play.
2. **The broken version** -- a Kotlin block whose inline comments all start with `// PROBLEM:`.
3. **The corrected version** -- one or more Kotlin blocks whose inline comments all start with `// WHY:`.
4. **Why it matters** -- the production consequences, tied to the law or rule IDs.
5. **Edge cases** -- where the corrected pattern needs judgment or adjustment.
6. **Anchors** -- the law, rule, workflow, and gate IDs this topic demonstrates.

The structure is deliberate: a topic can be cited as evidence in a gate without restating it, and a reviewer can check that a fix follows the corrected shape without re-deriving the argument.

### 2.2 Reading the BAD blocks

Every `// PROBLEM:` comment names a consequence, not a taste preference. "PROBLEM: two collectors means two race sites" is a claim you can test; "PROBLEM: style" is not, and comments like the latter do not belong in this file. A BAD block is allowed to be realistic: it uses idioms that feel safe (`mutableStateOf` in a ViewModel, a bare `try/catch`, a `GlobalScope` in an `init` block) precisely because they survive review until they fail.

A single BAD block often contains several problems. They are numbered or ordered so that the corrected block can be read as the point-by-point answer.

### 2.3 Reading the GOOD blocks

Every `// WHY:` comment names either the law or rule it implements (for example, `// WHY: cancellation must keep propagating (R-AND-27)`) or the concrete failure it prevents (for example, `// WHY: the grace period survives rotation without re-fetching`). A GOOD block is minimal: it does not add unrelated "improvements", because a review that cites this topic must be able to defend each diff line.

Where a GOOD block needs supporting types (a sealed result, a fake, a state holder), they are shown once in the first block of the topic and reused without restatement.

### 2.4 Conventions across all snippets

- Code compiles in spirit against a current stable Kotlin, Compose, coroutines, and Hilt line. Imports are omitted except where the import itself is the point (for example, `collectAsStateWithLifecycle`).
- Names are domain-neutral (`Post`, `Order`, `FeedRepository`) so pairs stay short; adapt names, not structure.
- Dispatchers, clocks, and IDs are constructor-injected where the rule requires it (R-AND-24, R-AND-47), even when a literal would be shorter.
- No logging of tokens or PII appears in any snippet (R-AND-41); where logging is shown, it is redacted at the source.
- Fences use `kotlin` or `text`; nothing else is rendered as code.

## 3. How to use these pairs in review and gates

### 3.1 In review comments

Cite the topic, not the paragraph: "See `examples/annotated-kotlin-examples.md` topic 7 -- map HTTP errors at the repository boundary (R-AND-29) and keep `CancellationException` rethrown." The cited topic carries the code, the rationale, and the edge cases, so the comment thread stays short. If the PR differs from the corrected shape, the reviewer states which edge case (section 4.5-style list) justifies the deviation; unstated deviations get the standard rule treatment from `../rules/android-rule-catalog.md`.

### 3.2 As gate evidence

Gates in `../checklists/android-gate-checklists.md` ask for evidence per item. A topic can serve as evidence only for the *shape* question ("does the error mapping look like topic 7?") -- it never substitutes for a green test, a Perfetto trace, or a lint run. When a gate item names a topic, the evidence line says so explicitly.

### 3.3 When the pair does not fit

The corrected block is the default, not a cage. The edge-cases list in each topic is the licensed deviation space: if your situation is on the list, apply the listed adjustment and record it in the PR. If your situation is not on the list and the pair genuinely does not fit, that is a signal the rule behind it needs an edge case added -- propose it in the rule catalog change process (section 1.3 there), and link the PR that hit the gap.

## 4. Topic 1: ViewModel UiState versus boolean flags

### 4.1 Context

A feed screen must show loading, content, empty, and error. The fastest way to write it -- four independent booleans on the ViewModel -- feels safe because each flag is individually readable. The decision this topic demonstrates: screen state is one value with a small, closed set of shapes, not a bag of flags that the UI must reconcile. This is LAW-01 (unidirectional data flow) and R-AND-02 (one UI state per screen) applied to the smallest possible example.

### 4.2 The broken version

```kotlin
// BAD: four parallel booleans encode combinations that were never intended,
// and some of those combinations will happen in production.
class FeedViewModel(
    private val repository: FeedRepository,
) : ViewModel() {

    var isLoading by mutableStateOf(false)
        private set                       // PROBLEM: state lives in Compose snapshot objects inside the ViewModel,
                                          // so JVM tests need a compose runtime just to observe the state
    var hasError by mutableStateOf(false)
        private set
    var isEmpty by mutableStateOf(false)
        private set
    var posts by mutableStateOf<List<Post>>(emptyList())
        private set

    fun refresh() {
        viewModelScope.launch {
            isLoading = true              // PROBLEM: hasError may still be true from the previous failure
            try {
                val result = repository.fetchPosts()
                posts = result
                isEmpty = result.isEmpty()        // PROBLEM: a fourth flag joins the truth table to keep in sync
                if (result.isEmpty()) hasError = false    // PROBLEM: business rules ("empty clears errors") live as flag juggling
            } catch (e: Exception) {
                hasError = true                   // PROBLEM: message, cause, and retryability are all discarded here
            } finally {
                isLoading = false                 // PROBLEM: cleanup exists in one path only; an early return above skips it
            }
        }
    }

    fun retry() {
        hasError = false                  // PROBLEM: half-reset -- posts still holds stale data while the reload runs
        refresh()
    }
}
```

```kotlin
// BAD: the composable must guess which flags to trust, in what order.
@Composable
fun FeedScreen(viewModel: FeedViewModel) {
    if (viewModel.isLoading) {
        LoadingIndicator()                // PROBLEM: loading and error can render together after a retry
    } else if (viewModel.hasError) {
        ErrorBanner(message = "Something went wrong")   // PROBLEM: nothing defines what "error" means; no retry reason
    } else {
        if (viewModel.isEmpty) {
            EmptyFeed()
        }
        LazyColumn {                      // PROBLEM: isEmpty and an empty posts list can disagree with each other
            items(viewModel.posts) { PostRow(it) }
        }
    }
}
```

Four independent booleans give sixteen combinations. Only four are intended. The other twelve are unreachable only if every writer remembers to update every flag on every transition, forever -- which is exactly the kind of invariant humans do not maintain and code review does not catch.

### 4.3 The corrected version

```kotlin
// GOOD: one sealed state; every transition is a whole-state assignment.
sealed interface FeedUiState {
    data object Loading : FeedUiState
    data class Ready(
        val posts: List<Post>,
        val isRefreshing: Boolean = false,    // WHY: overlay flags live INSIDE one variant, never beside the state
    ) : FeedUiState
    data object Empty : FeedUiState
    data class Error(
        val reason: FeedErrorReason,          // WHY: retry decision is data on the state, not a hidden boolean
        val canRetry: Boolean,
    ) : FeedUiState
}
```

```kotlin
@HiltViewModel
class FeedViewModel @Inject constructor(
    private val repository: FeedRepository,
) : ViewModel() {

    private val _state = MutableStateFlow<FeedUiState>(FeedUiState.Loading)
    val state: StateFlow<FeedUiState> = _state.asStateFlow()   // WHY: a read-only boundary; nobody outside can write state

    fun refresh() {
        _state.value = when (val current = _state.value) {     // WHY: refresh is defined per current state, so no illegal
            is FeedUiState.Ready -> current.copy(isRefreshing = true)   // transition (like Ready -> Loading) can be authored
            else -> FeedUiState.Loading
        }
        viewModelScope.launch {
            _state.value = when (val result = repository.load()) {   // WHY: the repository returns a domain result,
                is LoadResult.Success ->                             // so this when is the ONLY place state is decided
                    if (result.posts.isEmpty()) FeedUiState.Empty
                    else FeedUiState.Ready(result.posts)
                is LoadResult.Failure ->
                    FeedUiState.Error(result.reason, canRetry = result.reason.isTransient)
            }
        }
    }
}
```

```kotlin
// GOOD: the screen reads like the state machine; the when is exhaustive.
@Composable
fun FeedScreen(
    state: FeedUiState,
    onRetry: () -> Unit,
    modifier: Modifier = Modifier,
) {
    when (state) {                                // WHY: adding a variant later is a compile error here, not a missed flag
        FeedUiState.Loading -> FeedSkeleton(modifier)
        is FeedUiState.Ready -> {
            LazyColumn(modifier = modifier) {
                items(state.posts, key = { it.id }) { PostRow(it) }   // WHY: stable keys keep scroll position (R-AND-16)
            }
            if (state.isRefreshing) {
                LinearProgressIndicator(Modifier.fillMaxWidth())
            }
        }
        FeedUiState.Empty -> EmptyFeed(modifier)
        is FeedUiState.Error -> FeedError(state.reason, state.canRetry, onRetry, modifier)
    }
}
```

The screen receives `state` as a parameter and `onRetry` as a callback; the wiring from the ViewModel happens in one stateful slot composable (topic 2). The flags have not disappeared -- `isRefreshing` and `canRetry` exist -- but each one is scoped to the variant where it has meaning, so the impossible combinations are now unrepresentable rather than merely avoided.

### 4.4 Why it matters

- The UI can no longer render loading-and-error or empty-and-filled at the same time, because those shapes do not exist (LAW-01, R-AND-13).
- The ViewModel is testable with a plain collector: `assertThat(states).containsExactly(Loading, Ready(posts)).inOrder()` with a fake repository, no Compose runtime needed (R-AND-50).
- Previews exist per state: `FeedUiState.Loading`, a `Ready` sample, `Empty`, and an `Error` sample are each a one-line preview (R-AND-19, LAW-12).
- Error context survives: the reason object tells the screen whether to offer "Try again", "Check connection", or "Sign in" instead of a generic banner.
- New variants (for example, a `Conflict` state from the catalog) become compile-time work in exactly two places: the ViewModel's `when` and the screen's `when`.

### 4.5 Edge cases

- **Pagination.** Keep paged data inside `Ready` (append via `copy(posts = posts + more)`); never express "page 2 loading" as a top-level state or you reintroduce the flag problem one level up.
- **Offline with cache.** Model as `Ready(posts, isOffline = true)` with an offline banner, per `../references/android-compose-ui-states.md` -- not as a top-level `Offline` variant that would hide the cached posts.
- **Dialog-scoped work.** A save-in-progress inside a form dialog is part of the form's state, not the screen's; do not replace the whole screen state while a dialog is up.
- **Route-derived state.** If the "state" is really a navigation argument (an entity id), it belongs in `SavedStateHandle` (R-AND-09), not in `UiState`.
- **Snackbars and one-shot events.** They are not state; repeatable delivery needs a channel or `SharedFlow` (R-AND-04), covered in topic 5 and in `../faq/android-faq.md`.
- **Conflation.** `StateFlow` conflates; do not build per-tick animations on top of it. Screen state changes are a good fit precisely because only the latest value matters.

### 4.6 Anchors

- Laws: LAW-01 (unidirectional data flow), LAW-03 (single source of truth).
- Rules: R-AND-02, R-AND-13, R-AND-16, R-AND-19.
- Where to apply: workflow 1 (new screen), step 1, in `../workflows/android-feature-workflows.md`.
- Gate: Compose UI gate items U-01 to U-04 in `../checklists/android-gate-checklists.md`.
- FAQ: `../faq/android-faq.md` Q12 and Q18 for remember versus saveable and lifecycle-aware collection.
## 5. Topic 2: Stateless versus stateful composables

### 5.1 Context

A composable that owns its state, reads the ViewModel, and fires side effects can only be exercised by launching the whole app: no preview, no isolated UI test, no reuse. The decision this topic demonstrates: screens are stateless shims with values in and callbacks out (R-AND-11, LAW-02), and exactly one stateful slot per screen does the ViewModel wiring. Local ephemeral view state (a collapsed section, a text field draft) has a legitimate home -- in the slot, not in the ViewModel.

### 5.2 The broken version

```kotlin
// BAD: this composable is an island -- it owns everything and can be tested by nothing.
@Composable
fun OrderCard() {                             // PROBLEM: zero parameters; nothing can be injected, previewed, or reused
    val viewModel: OrderViewModel = viewModel()
    val total by remember {                    // PROBLEM: derivedStateOf over a non-State read; recomposition is not
        derivedStateOf { viewModel.items.sumOf { it.price.cents } }   // tracked the way you think -- see topic 3
    }
    LaunchedEffect(Unit) {                     // PROBLEM: business rule ("recalculate when shown") hidden in UI logic
        viewModel.recalculate()
    }
    Column {
        Text("Total: $total")
        if (viewModel.isExpanded) {            // PROBLEM: view-only state (expand/collapse) stored in the ViewModel,
            viewModel.items.forEach { OrderLine(it) }   // so it survives process death and pollutes screen state
        }
        Button(
            onClick = { viewModel.submit() },  // PROBLEM: no way to fake submit in a preview or UI test
        ) { Text("Submit") }
        if (viewModel.isSubmitting) {          // PROBLEM: the screen reads two ViewModel members directly, so every
            CircularProgressIndicator()        // change to the VM surface breaks this composable
        }
    }
}
```

### 5.3 The corrected version

```kotlin
// GOOD: a value type describing everything the card renders.
data class OrderCardState(
    val lines: List<OrderLineUi>,
    val total: Money,
    val isSubmitting: Boolean,
)
```

```kotlin
// GOOD: the leaf is stateless -- values in, callbacks out.
@Composable
fun OrderCard(
    state: OrderCardState,
    areLinesExpanded: Boolean,
    onToggleLines: () -> Unit,
    onSubmit: () -> Unit,
    modifier: Modifier = Modifier,            // WHY: modifier default keeps call sites composable and predictable
) {
    Column(modifier) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("Total: ${state.total.format()}", modifier = Modifier.weight(1f))
            IconButton(onClick = onToggleLines) {          // WHY: callback out; the leaf never mutates anything itself
                Icon(
                    if (areLinesExpanded) Icons.Filled.ExpandLess else Icons.Filled.ExpandMore,
                    contentDescription = if (areLinesExpanded) "Collapse lines" else "Expand lines",
                )
            }
        }
        if (areLinesExpanded) {
            state.lines.forEach { OrderLine(it) }
        }
        Button(
            onClick = onSubmit,
            enabled = !state.isSubmitting,                // WHY: double-submit is prevented by state, not by discipline
        ) {
            if (state.isSubmitting) {
                CircularProgressIndicator(Modifier.size(18.dp), strokeWidth = 2.dp)
            } else {
                Text("Submit")
            }
        }
    }
}
```

```kotlin
// GOOD: one stateful slot per screen; the only place that knows the ViewModel.
@Composable
fun OrderCardSlot(
    viewModel: OrderViewModel = hiltViewModel(),
) {
    val state by viewModel.state.collectAsStateWithLifecycle()   // WHY: collection stops when STOPED, restarts on return
    var expanded by rememberSaveable { mutableStateOf(false) }   // WHY: ephemeral view state lives here; survives rotation
                                                                 // and process death without touching screen state
    OrderCard(
        state = state,
        areLinesExpanded = expanded,
        onToggleLines = { expanded = !expanded },
        onSubmit = viewModel::submit,             // WHY: a stable method reference; recreating the lambda each pass
                                                  // would defeat skippability of OrderCard
    )
}
```

### 5.4 Why it matters

- `OrderCard` previews per state with no ViewModel, no repository, no emulator: submit-in-progress, expanded, and collapsed are each a constructor call away (LAW-12, R-AND-19).
- A UI test drives the leaf with fake callbacks and asserts which callbacks fired, independent of the app graph (R-AND-51).
- The slot is the single translation layer between `OrderUiState` and `OrderCardState`; when the domain model changes, only the slot changes.
- Reuse is real: `OrderCard` renders identically in a list row, a dialog, and a full-screen checkout, because it owns nothing.
- Stability: `OrderCardState` is an immutable data class of stable types, so unchanged state skips recomposition (LAW-11).

### 5.5 Edge cases

- **When state goes to the ViewModel.** State that survives process death, drives business behavior, or is shared across screens goes to the ViewModel or repository (LAW-03). Expand/collapse and focus do not.
- **When the slot pattern is overkill.** A component used in exactly one place with one caller may hoist directly into its parent screen; the rule is that the *leaf* is stateless, not that every component needs a slot.
- **Performance-critical leaves.** If a leaf recomposes too often because its state object changes, split the object so the changing field lives in a smaller sibling composable, instead of making the leaf stateful.
- **ViewModel defaults in production only.** Keep `= hiltViewModel()` as a default parameter so previews and tests can call `OrderCardSlot` variants without the graph; never put `viewModel()` calls deeper than the slot.
- **Callbacks that need arguments.** Pass the item with the callback (`onItemClick: (OrderLine) -> Unit`) rather than passing the index and reading it back out of a shared list.

### 5.6 Anchors

- Laws: LAW-02 (state hoisting), LAW-11 (stability), LAW-12 (preview-driven design).
- Rules: R-AND-08, R-AND-11, R-AND-14, R-AND-15.
- Gate: Compose UI gate items U-05 and U-06 in `../checklists/android-gate-checklists.md`.
- Review shortcut: if a composable has a `viewModel` parameter or a `viewModel()` call and is not a slot, it is a violation of R-AND-11 -- cite topic 2.

## 6. Topic 3: remember and derivedStateOf, used and misused

### 6.1 Context

`remember` and `derivedStateOf` are the two cache primitives of composition, and they are routinely swapped: `remember` used to guard work that must rerun when its input changes, and `derivedStateOf` wrapped around cheap arithmetic that does not need it at all. The decision this topic demonstrates: `remember(key)` caches a computation keyed on inputs; `derivedStateOf` derives a rarely-changing value from frequently-changing *state reads* so downstream recomposition is narrowed. Choosing the wrong one either recomputes every frame or freezes stale data.

### 6.2 The broken version

```kotlin
@Composable
fun PricePanel(items: List<CartItem>) {

    // PROBLEM: recomputes the sum on EVERY recomposition of this scope,
    // even when `items` did not change -- this is the "no cache at all" case.
    val total = items.sumOf { it.price.cents }

    // PROBLEM: remember with no keys caches the FIRST list forever.
    // Pass a new `items` later and the panel still shows the old sort.
    val sorted = remember { items.sortedByDescending { it.price.cents } }

    // PROBLEM: derivedStateOf wrapped around a plain parameter does nothing:
    // there is no State read to track, so this is overhead with no benefit.
    val count by derivedStateOf { items.size }

    // PROBLEM: a derived flag that changes rarely (is everything in stock?)
    // is computed here but the whole panel still recomposes whenever any
    // item changes, because `items` is read directly in this scope.
    val allInStock = items.all { it.stock > 0 }

    Column {
        Text("Total: $${total / 100.0}")
        Text("$count items")
        Text(if (allInStock) "All in stock" else "Backordered items present")
        sorted.take(3).forEach { Text(it.name) }
    }
}
```

### 6.3 The corrected version

```kotlin
@Composable
fun PricePanel(items: List<CartItem>) {

    // WHY: keyed remember -- recompute only when the input identity changes.
    val total = remember(items) { items.sumOf { it.price.cents } }

    // WHY: one sort-and-take per input change instead of per recomposition.
    val topThree = remember(items) {
        items.sortedByDescending { it.price.cents }.take(3)
    }

    // WHY: count is a cheap parameter read; no cache primitive needed.
    val count = items.size

    // WHY: derivedStateOf earns its cost ONLY when it projects a
    // frequently-changing State down to a rarely-changing value, narrowing
    // what recomposes. Here `items` is passed in as a plain parameter, so the
    // honest version is also the simplest one:
    val allInStock = remember(items) { items.all { it.stock > 0 } }

    Column {
        Text("Total: $${total / 100.0}")
        Text("$count items")
        Text(if (allInStock) "All in stock" else "Backordered items present")
        topThree.forEach { Text(it.name) }
    }
}
```

```kotlin
// GOOD: where derivedStateOf actually belongs -- a State<T> source that changes
// often, projected onto a value that changes rarely.
@Composable
fun ScrollToTopButton(listState: LazyListState) {
    // WHY: firstVisibleItemIndex changes on every scrolled frame; the boolean
    // changes twice per scroll session. Without derivedStateOf, every frame
    // would invalidate THIS scope; with it, only the boolean's readers do.
    val showButton by remember { derivedStateOf { listState.firstVisibleItemIndex > 0 } }

    AnimatedVisibility(visible = showButton) {
        FloatingActionButton(onClick = { listState.animateScrollToItem(0) }) {
            Icon(Icons.Filled.ArrowUpward, contentDescription = "Scroll to top")
        }
    }
}
```

### 6.4 Why it matters

- A `remember` with no key is a stale-data bug that hides until the second navigation into a screen; the key list is the cache contract (LAW-10, composition locality).
- `derivedStateOf` around plain parameters adds allocation and indirection while tracking nothing -- reviewers should delete it on sight.
- The scroll-button pattern is the canonical win: without `derivedStateOf`, the scope containing it recomposes on every frame of a fling, which is a jank generator on low-end devices (R-AND-59).
- Correct keying keeps recomposition proportional to what actually changed, which is the difference between a screen that drops frames on a mid-tier phone and one that does not (R-AND-57).

### 6.5 Edge cases

- **Keys must be stable and complete.** A `remember(items)` whose body also reads `locale` is under-keyed: pass both. Keys are compared with equality, so a data class input is safer than an ad hoc tuple.
- **Unstable keys recompose nothing.** If the key object reports "unchanged" while its internals mutated (a mutable list you appended to), the cache is stale by design; pass immutable snapshots.
- **`remember` versus `rememberSaveable`.** On configuration change `remember` resets; if the value must survive rotation or process death, use `rememberSaveable` with a saver (topic 2's `expanded` flag).
- **Reads inside lambdas.** A state read inside `onClick` happens when the click fires, not during composition -- `derivedStateOf` is irrelevant there; do not cache event-handler bodies.
- **derivedStateOf must read State.** Its calculation should read `State`/`MutableState`/snapshot-backed values. Wrapping a lambda over plain parameters tracks nothing and misleads readers.
- **Expensive derivations.** Anything beyond trivial arithmetic (sorting hundreds of items) belongs in `remember(key)` or, better, in the ViewModel where it is testable and schedulable (R-AND-08).

### 6.6 Anchors

- Laws: LAW-10 (composition locality), LAW-11 (stability).
- Rules: R-AND-08, R-AND-15, R-AND-57.
- Gate: Compose UI gate item U-07 and performance gate item M-08 in `../checklists/android-gate-checklists.md`.
- Related topic: topic 11 shows the UI test for the scroll-button pattern using `mainClock` instead of sleeps.

## 7. Topic 4: LaunchedEffect, DisposableEffect, and lifecycle-safe effects

### 7.1 Context

Compose runs effects after a successful composition, and each effect type has a different teardown contract. The decision this topic demonstrates: `LaunchedEffect(key)` for one coroutine keyed to a value, `DisposableEffect(key)` for anything that registers a listener or needs explicit cleanup, and `rememberUpdatedState` so a long-lived effect always sees the newest lambda. The broken version below leaks a sensor listener on every recomposition and calls a stale callback; the corrected version survives recomposition, configuration change, and leaving the composition.

### 7.2 The broken version

```kotlin
@Composable
fun CompassPanel(onHeadingChanged: (Float) -> Unit) {
    var heading by remember { mutableStateOf(0f) }
    val sensorManager = LocalContext.current.getSystemService(SensorManager::class.java)

    // PROBLEM: subscription happens in the composition body. This scope re-runs
    // on every recomposition, registering a NEW listener each time and never
    // unregistering any of them -- a leak that grows with every frame.
    sensorManager.registerListener(
        { event -> heading = event.values[0] },
        SensorManager.SENSOR_DELAY_NORMAL,
    )

    // PROBLEM: LaunchedEffect(Unit) captures the FIRST `onHeadingChanged`
    // lambda from the first composition. If the parent passes a new lambda
    // later (state that changed upstream), this effect keeps calling the old one.
    LaunchedEffect(Unit) {
        while (isActive) {
            delay(250)
            onHeadingChanged(heading)
        }
    }

    Text("${heading.toInt()} degrees")   // PROBLEM: no teardown anywhere -- rotate the screen and the listener persists
}
```

### 7.3 The corrected version

```kotlin
@Composable
fun CompassPanel(onHeadingChanged: (Float) -> Unit) {
    var heading by remember { mutableStateOf(0f) }
    val sensorManager = LocalContext.current.getSystemService(SensorManager::class.java)
    val context = LocalContext.current

    // WHY: rememberUpdatedState gives the long-lived effect a reference that
    // always points at the newest lambda without restarting the effect.
    val currentOnHeading by rememberUpdatedState(onHeadingChanged)

    // WHY: DisposableEffect is for subscriptions. It is keyed on the thing
    // whose lifetime the registration follows -- here the sensor itself.
    DisposableEffect(sensorManager) {
        val listener = object : SensorEventListener {
            override fun onSensorChanged(event: SensorEvent) {
                heading = event.values[0]
            }
            override fun onAccuracyChanged(sensor: Sensor, accuracy: Int) = Unit
        }
        sensorManager.registerListener(listener, sensorManager.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR),
            SensorManager.SENSOR_DELAY_NORMAL)
        onDispose {
            sensorManager.unregisterListener(listener)   // WHY: teardown runs before the next key change and on leave
        }
    }

    // WHY: the periodic reporter is a separate composable with honest inputs;
    // see CompassReporter below -- a keyed LaunchedEffect there restarts
    // cleanly and always calls the newest callback.
    CompassReporter(
        heading = heading,
        reportInterval = 250,
        onHeadingChanged = onHeadingChanged,
    )
    Text("${heading.toInt()} degrees")
}
```

The periodic-reporting effect deserves its own block, because "how often" belongs to the caller:

```kotlin
@Composable
fun CompassReporter(
    heading: Float,
    reportInterval: Long,
    onHeadingChanged: (Float) -> Unit,
) {
    val currentOnHeading by rememberUpdatedState(onHeadingChanged)
    LaunchedEffect(reportInterval) {          // WHY: keyed on the interval; changing it restarts cleanly
        while (true) {
            delay(reportInterval)
            currentOnHeading(heading)         // WHY: reads the newest callback, not the first-composition one
        }
    }
}
```

Note that `heading` is a parameter here, so the reporter is honest about its inputs; the panel composes the two pieces and keeps sensor access in the `DisposableEffect`.

### 7.4 Why it matters

- The listener count in the broken version grows with every recomposition of every frame that invalidates the scope; `onDispose` makes the subscription exactly one (LAW-05: the composition's lifecycle outlives the effect, so the effect must clean up after itself).
- `rememberUpdatedState` removes the stale-lambda class of bug, where a screen updates some upstream state and the effect silently talks to the previous version (R-AND-17).
- Keyed `LaunchedEffect` gives restart semantics for free: change the key, the old coroutine is cancelled before the new one starts, so there is no window where two report loops run (LAW-07, LAW-08).
- Sensors and location are battery-relevant; leaking one keeps the app in the foreground-power bucket long after the user left the screen (R-AND-55 area concerns, battery).

### 7.5 Edge cases

- **Keying on data classes.** A key that is a new instance each recomposition (an inline `data class` built in the call) restarts the effect every pass -- hoist the key or use its stable fields.
- **`LaunchedEffect(true)`.** Legitimate for "once per composition lifetime" (for example, initial fetch), and paired with `rememberUpdatedState` for callbacks. If you find yourself fighting the `true` with restarts, the work belongs in the ViewModel instead (R-AND-08).
- **Collecting a Flow in composition.** Prefer `collectAsStateWithLifecycle()` over a `LaunchedEffect { flow.collect(...) }` -- the former stops on STOPED, the latter only on leaving composition (R-AND-12, R-AND-26).
- **Events fired from user gestures.** Launching from a click handler belongs to `rememberCoroutineScope()`, not a new effect; effects are for composition-driven work.
- **Process death.** Effects are composition-scoped, not process-scoped; anything the user must see again after restore goes through `rememberSaveable` or `SavedStateHandle` (LAW-04).
- **DisposableEffect keys.** Key on the dependency whose identity the subscription follows (client, sensor, lifecycle); keying on `Unit` when a real dependency exists is how double-registration bugs survive review.

### 7.6 Anchors

- Laws: LAW-05 (lifecycle outlives components), LAW-07 (structured concurrency), LAW-08 (cancellation is cooperative).
- Rules: R-AND-12, R-AND-17, R-AND-26.
- Gate: Compose UI gate item U-08 and concurrency gate item C-06 in `../checklists/android-gate-checklists.md`.
- FAQ: `../faq/android-faq.md` Q17 and Q22 cover snackbar events and back handling, the two most common effect-adjacent questions.
## 8. Topic 5: viewModelScope, supervisorScope, and owned scopes

### 8.1 Context

Checkout must quote a price and reserve inventory, and the two calls are independent: if the price service is down, the reservation should still be attempted (or at least reported separately) instead of being silently cancelled. The decision this topic demonstrates: work belongs in a scope you own (`viewModelScope`), parallel independent work uses `supervisorScope` so one child's failure does not cancel siblings (LAW-07), and `runCatching` must never swallow `CancellationException` (R-AND-27). The broken version also sneaks in a `GlobalScope`, which is the one unowned scope that survives everything and is visible to nothing.

### 8.2 The broken version

```kotlin
class CheckoutViewModel(
    private val pricingClient: PricingClient,
    private val inventoryClient: InventoryClient,
    private val analytics: Analytics,
) : ViewModel() {

    init {
        // PROBLEM: GlobalScope outlives the ViewModel and the screen. If this
        // job throws, the exception surfaces nowhere; if the user leaves the
        // screen, the work keeps running; tests cannot observe it either.
        GlobalScope.launch { analytics.flushPendingEvents() }
    }

    private val _state = MutableStateFlow<CheckoutUiState>(CheckoutUiState.Editing)
    val state: StateFlow<CheckoutUiState> = _state.asStateFlow()

    fun submit(cart: Cart) = viewModelScope.launch {
        _state.value = CheckoutUiState.Submitting

        // PROBLEM: plain async inside launch -- these are structured siblings,
        // so when pricing throws, the cancellation propagates into the scope
        // and the reservation call below is cancelled mid-flight.
        val price = async { pricingClient.quote(cart) }
        val stock = async { inventoryClient.reserve(cart) }

        // PROBLEM: await rethrows the first exception; the second child is
        // cancelled, its result lost, and this launch dies before the catch
        // below can even be reached -- state stays on Submitting forever.
        try {
            _state.value = CheckoutUiState.Done(price.await(), stock.await())
        } catch (e: Exception) {
            // PROBLEM: catch (Exception) also swallows CancellationException,
            // so screen-level cancellation (user leaves) is converted into an
            // "error" and fights the structured-cancellation contract.
            _state.value = CheckoutUiState.Error("Something failed")
        }
    }
}
```

### 8.3 The corrected version

```kotlin
@HiltViewModel
class CheckoutViewModel @Inject constructor(
    private val pricingClient: PricingClient,
    private val inventoryClient: InventoryClient,
    private val analytics: Analytics,          // WHY: its flush belongs to an app-scoped worker, not this VM (see below)
) : ViewModel() {

    private val _state = MutableStateFlow<CheckoutUiState>(CheckoutUiState.Editing)
    val state: StateFlow<CheckoutUiState> = _state.asStateFlow()

    fun submit(cart: Cart) = viewModelScope.launch {
        _state.value = CheckoutUiState.Submitting

        // WHY: supervisorScope makes the two branches independent: pricing
        // failing cannot cancel the reservation attempt, and vice versa.
        val outcome = supervisorScope {
            // WHY: each child converts its own outcome into a domain result;
            // await() below therefore never throws for business failures.
            val price = async { pricingClient.quote(cart).asOutcome() }
            val stock = async { inventoryClient.reserve(cart).asOutcome() }
            PriceAndStock(price.await(), stock.await())
        }

        // WHY: decisions are made from data, not from exceptions escaping.
        _state.value = when {
            outcome.price is Outcome.Value && outcome.stock is Outcome.Value ->
                CheckoutUiState.Done(outcome.price.value, outcome.stock.value)
            outcome.price is Outcome.Failure && outcome.stock is Outcome.Failure ->
                CheckoutUiState.Error(reason = CheckoutFailure.PricingAndInventory, canRetry = true)
            outcome.price is Outcome.Failure ->
                CheckoutUiState.Error(reason = CheckoutFailure.Pricing, canRetry = true)
            else ->
                CheckoutUiState.Error(reason = CheckoutFailure.Inventory, canRetry = true)
        }
    }
}
```

```kotlin
// WHY: the mapping helper is the single place where "network exception"
// becomes "domain outcome" (R-AND-29), and it never swallows cancellation.
suspend fun <T> CallOutcome<T>.asOutcome(): Outcome<T> = try {
    Outcome.Value(this.await())
} catch (e: CancellationException) {
    throw e                                     // WHY: cancellation must keep propagating (R-AND-27, LAW-08)
} catch (e: IOException) {
    Outcome.Failure(OutcomeReason.Network)
} catch (e: HttpException) {
    Outcome.Failure(OutcomeReason.Server(e.code()))
}
```

The `analytics.flushPendingEvents()` work from the broken `init` moves to its owner: an app-scoped `CoroutineScope` owned by the application class (or a WorkManager job), injected where needed -- never `GlobalScope`, and never a ViewModel scope, because the flush must outlive any single screen (R-AND-23).

### 8.4 Why it matters

- The broken version has two failure paths that strand the UI: a sibling cancellation that skips the catch, and a caught `CancellationException` that converts "user left the screen" into a fake error (LAW-08).
- `supervisorScope` expresses the actual requirement -- independence -- instead of relying on `catch` blocks placed by luck.
- `viewModelScope` is the only scope a screen needs: it is cancelled on `onCleared()`, so pending submit work dies with the screen owner, and it is injectable as a `CoroutineDispatcher` at the call sites (R-AND-24).
- The outcome type keeps error decisions in the ViewModel's `when` where they are testable with virtual time and fakes (R-AND-50), rather than inside catch blocks where only production can exercise them.

### 8.5 Edge cases

- **`runCatching` in coroutines.** `runCatching` catches `CancellationException` too. If you use it, rethrow immediately: `.onFailure { if (it is CancellationException) throw it }` -- or avoid it inside suspend functions entirely (R-AND-27).
- **Genuinely dependent calls.** If inventory must know the quoted price, the calls are sequential, not parallel; do not force `async` where data flows between steps.
- **Retrying the whole batch.** With supervisor, a partial failure leaves one branch succeeded and one failed; the retry strategy must be per-branch or idempotent overall (R-AND-42), otherwise a blind retry double-reserves.
- **Exceptions in `init`.** A `launch` in `init` without error handling kills the scope silently. Prefer starting work lazily in response to an event, or route through a use case with its own error surface.
- **One-shot events.** Delivering "navigated to success" must survive the state machine being conflated: a `Channel(BUFFERED)` exposed as `receiveAsFlow()`, consumed with a lifecycle-aware collector, is the pattern (R-AND-04).
- **Testing.** Inject `Dispatchers` and run under `StandardTestDispatcher` with virtual time; `supervisorScope` behaves identically under the test scheduler, so the independence claim is provable, not asserted.

### 8.6 Anchors

- Laws: LAW-07 (structured concurrency), LAW-08 (cancellation is cooperative).
- Rules: R-AND-23, R-AND-24, R-AND-27, R-AND-29, R-AND-42.
- Gate: concurrency gate items C-01 to C-04 in `../checklists/android-gate-checklists.md`.
- Related topic: topic 7 reuses the outcome type for the network boundary; topic 6 composes such flows into screen state.

## 9. Topic 6: Combining Flows into one screen state

### 9.1 Context

A profile screen needs three things: the user, their settings, and online status. The naive version exposes three separate `StateFlow`s and lets the UI stitch them, or collects two flows in two coroutines and writes flags. The decision this topic demonstrates: the ViewModel owns one combined `StateFlow<ProfileUiState>` built with `combine`, each source given a default so the combination starts emitting immediately, and the whole pipeline ends in `stateIn(..., WhileSubscribed(5_000), Loading)` (R-AND-31). A dependent parameter (query, filter) uses `flatMapLatest` rather than manual subscription juggling.

### 9.2 The broken version

```kotlin
class ProfileViewModel(
    private val repository: ProfileRepository,
) : ViewModel() {

    // PROBLEM: three separate state holders. The UI must null-check all three
    // and guess the combinations: user without settings, settings without
    // online flag -- the topic-1 flag problem, rebuilt from Flows.
    val user = repository.observeUser()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(), null)
    val settings = repository.observeSettings()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(), null)
    val isOnline = connectivity.observe()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(), true)

    // PROBLEM: two more collectors = two race sites; each writes into a
    // mutable holder, and an error in either one kills that collector only,
    // leaving the UI half-updated with no way to know.
    fun bind() {
        viewModelScope.launch {
            repository.observeUser().collect { user.value = it }
        }
        viewModelScope.launch {
            repository.observeSettings().collect { settings.value = it }
        }
    }
}
```

### 9.3 The corrected version

```kotlin
@HiltViewModel
class ProfileViewModel @Inject constructor(
    private val repository: ProfileRepository,
    private val connectivity: ConnectivityObserver,
) : ViewModel() {

    val state: StateFlow<ProfileUiState> = combine(
        repository.observeUser(),                        // WHY: one projection point per source, kept small
        repository.observeSettings()
            .onStart { emit(Settings.defaults) },        // WHY: a default so combine emits before settings load
        connectivity.observe()
            .onStart { emit(true) },
    ) { user, settings, online ->
        ProfileUiState.Ready(                            // WHY: exactly one shape per combination, built here
            profile = user.toUi(),
            theme = settings.theme,
            isOffline = !online,
        ) as ProfileUiState                              // WHY: typed so downstream `when` is exhaustive
    }
    .catch { e ->                                        // WHY: one error boundary for the whole pipeline (R-AND-29)
        if (e is CancellationException) throw e
        emit(ProfileUiState.Error(ProfileErrorReason.Persistence))
    }
    .stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000), // WHY: 5s grace survives rotation; upstream stops when nobody listens
        initialValue = ProfileUiState.Loading,
    )
}
```

The dependent-parameter case -- a search query driving a results stream -- is the companion pattern:

```kotlin
val results: StateFlow<SearchUiState> =
    query                                             // MutableStateFlow<String> from the search field
        .debounce(300)                                // WHY: high-frequency input is debounced (R-AND-30)
        .filter { it.length >= 2 }
        .distinctUntilChanged()
        .flatMapLatest { term ->                      // WHY: a newer query cancels the older stream outright
            repository.search(term).map { SearchUiState.Ready(term, it) as SearchUiState }
        }
        .onStart { emit(SearchUiState.Idle) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), SearchUiState.Idle)
```

### 9.4 Why it matters

- One state flow means one collector in the UI and one `when` in the screen; the "user loaded but settings did not" combination is either a real modeled state or impossible, never accidental.
- `WhileSubscribed(5_000)` is the policy that makes rotation cheap (no re-fetch within five seconds) and backgrounding cheap (upstream stops when the grace expires, saving battery and tokens) (R-AND-31).
- `onStart` defaults turn `combine`'s "waits for all sources" behavior from a deadlock risk into a documented Loading-then-Ready progression.
- `flatMapLatest` gives correct cancellation semantics for free: a new search cancels the old network stream instead of racing it (LAW-08).

### 9.5 Edge cases

- **More than five sources.** Use the array/iterable overload `combine(flows) { arr -> ... }`; nested `combine` calls become unreadable fast, which is a sign the state object needs splitting instead.
- **`combine` never emits.** If a source is a `StateFlow` it always has a value; a cold `Flow` from a DAO or network has none until first emission -- give it `onStart`/`stateIn` upstream defaults.
- **Conflation surprises.** Downstream of `stateIn`, values are conflated; do not chain emission-count-sensitive logic (animations, sounds) onto the state flow.
- **Errors mid-stream.** An exception in any upstream terminates the whole combine; the single `.catch` boundary converts it to `Error` state. Per-source recovery belongs upstream (`retryWhen` with backoff on the network source, R-AND-42).
- **Events are not state.** A snackbar on "profile saved" is an event stream, delivered separately; stuffing it into the state object loses events under conflation (R-AND-04).
- **Testing.** Collect with Turbine through `stateIn` using a `TestScope` and virtual time: assert `Loading` then `Ready`, and that stopping collection for six seconds stops upstream (provable via the fake repository's collector count).

### 9.6 Anchors

- Laws: LAW-01, LAW-03 (single source of truth), LAW-08.
- Rules: R-AND-25, R-AND-30, R-AND-31, R-AND-50.
- Gate: concurrency gate items C-05 and C-07 to C-09 in `../checklists/android-gate-checklists.md`.
- Reference: per-state composition (offline banners, refreshing overlays) in `../references/android-compose-ui-states.md`.

## 10. Topic 7: Retrofit errors mapped into a sealed result

### 10.1 Context

Retrofit's suspend functions throw on non-2xx responses (`HttpException`) and on transport failures (`IOException`). Letting those exceptions fly up to the ViewModel or -- worse -- the composable, couples every layer to OkHttp types and leaves users staring at "HTTP 404 " as an error message. The decision this topic demonstrates: the repository is the one boundary where transport errors become domain results (R-AND-29, R-AND-34); above it, `LoadResult` is the only error vocabulary; and `CancellationException` is rethrown so cancellation stays cancellation.

### 10.2 The broken version

```kotlin
// BAD: the ViewModel catches what the network layer throws.
@HiltViewModel
class OrdersViewModel @Inject constructor(
    private val api: OrdersApi,               // PROBLEM: the UI layer holds the Retrofit interface (R-AND-37 violated)
) : ViewModel() {

    private val _state = MutableStateFlow<OrdersUiState>(OrdersUiState.Loading)
    val state = _state.asStateFlow()

    fun load() = viewModelScope.launch {
        _state.value = OrdersUiState.Loading
        try {
            val body = api.getOrders()        // PROBLEM: non-2xx throws HttpException HERE, in presentation code
            _state.value = OrdersUiState.Ready(body.map { it.toDomain() })
        } catch (e: Exception) {
            _state.value = OrdersUiState.Error(
                message = e.message ?: "Error",   // PROBLEM: HttpException.message is "HTTP 404 " -- user-facing junk
            )
            // PROBLEM: catches CancellationException as a network error; leaving
            // the screen mid-request renders a fake "Error" on a dead screen.
        }
    }
}
```

### 10.3 The corrected version

```kotlin
// WHY: the error vocabulary the whole app shares; UI states map FROM these.
sealed interface ErrorReason {
    data object NetworkUnreachable : ErrorReason
    data object Timeout : ErrorReason
    data object Unauthorized : ErrorReason
    data class Server(val code: Int) : ErrorReason
    data class Unprocessable(val fieldErrors: Map<String, String>) : ErrorReason
    data object Unknown : ErrorReason
}

sealed interface LoadResult<out T> {
    data class Success<out T>(val value: T) : LoadResult<T>
    data class Failure(val reason: ErrorReason) : LoadResult<Nothing>
}
```

```kotlin
class OrdersRepository @Inject constructor(
    private val api: OrdersApi,               // WHY: Retrofit stays in the data layer (R-AND-37)
    private val errorParser: ApiErrorParser,  // WHY: error-body parsing is a single responsibility, injected and testable
) {
    suspend fun loadOrders(): LoadResult<List<Order>> = try {
        val response = api.getOrders()
        val body = response.body()
        if (body != null) {
            LoadResult.Success(body.map { it.toDomain() })   // WHY: DTOs end here; the domain never sees them
        } else {
            LoadResult.Failure(ErrorReason.Server(response.code()))
        }
    } catch (e: CancellationException) {
        throw e                                             // WHY: cancellation keeps cancelling (R-AND-27)
    } catch (e: HttpException) {
        LoadResult.Failure(errorParser.map(e))              // WHY: one boundary maps transport to domain (R-AND-29)
    } catch (e: SocketTimeoutException) {
        LoadResult.Failure(ErrorReason.Timeout)
    } catch (e: IOException) {
        LoadResult.Failure(ErrorReason.NetworkUnreachable)
    }
}
```

```kotlin
// WHY: parsing the error body once, defensively -- a malformed error body is
// itself just a Server reason, never a crash.
class ApiErrorParser @Inject constructor(
    private val json: Json,
) {
    fun map(e: HttpException): ErrorReason = when (e.code()) {
        in 500..599 -> ErrorReason.Server(e.code())
        401, 403 -> ErrorReason.Unauthorized
        422 -> runCatching { e.response()?.errorBody()?.string() }
            .getOrNull()
            ?.let { raw -> runCatching { json.decodeFromString<ApiError>(raw) }.getOrNull() }
            ?.let { parsed -> ErrorReason.Unprocessable(parsed.fieldErrors) }
            ?: ErrorReason.Server(e.code())
        else -> ErrorReason.Unknown
    }
}
```

The ViewModel then decides UI state from the reason: `Unauthorized` routes to re-authentication, `Unprocessable` shows field errors inline, `Timeout` offers retry with backoff -- all as data, none as string parsing.

### 10.4 Why it matters

- Exactly one layer knows OkHttp exists; the ViewModel and UI compile without Retrofit on the classpath, which is what makes JVM tests fast and architecture tests meaningful (R-AND-05, R-AND-34).
- Error copy is chosen per reason in one place: "We could not reach the server. Check your connection and try again." instead of `e.message` leaking transport internals (R-AND-41's cousin: never expose raw exception text).
- `CancellationException` rethrowing keeps "user left the screen" out of the error path; a fake error state on a disposed screen is a classic source of impossible-state crashes (LAW-08).
- Contract tests cover the parser against recorded payloads (R-AND-52): a 422 body change breaks a test, not production.

### 10.5 Edge cases

- **204 with an empty body.** Model as a distinct success (`Success(Unit)`) or a domain-level "no content" outcome; do not treat `null` body as an error blanket.
- **Retry semantics.** Only idempotent requests retry automatically, and only with bounded backoff (R-AND-42); retries belong in the repository or an OkHttp interceptor, never in a `while` loop in the ViewModel.
- **Auth refresh.** A 401 triggers the centralized single-flight refresher (R-AND-35), then replays the request once; the repository never maps a 401 to `Unauthorized` while a refresh is still possible.
- **Error body charsets.** `errorBody().string()` consumes the stream once; if the parser may run twice (retry paths), buffer it. Non-UTF-8 bodies need the charset from the header, not a default.
- **Timeouts live on the client.** The interceptor stack sets connect/read/write timeouts (R-AND-28); the repository's `SocketTimeoutException` branch exists because a deadline was configured, not instead of configuring one.
- **Do not map at the ViewModel.** A `when (result)` on reasons in the ViewModel is correct; catching `HttpException` there is not -- the boundary is the repository (R-AND-29).

### 10.6 Anchors

- Laws: LAW-03 (single source of truth for error meaning), LAW-08 (cancellation).
- Rules: R-AND-27, R-AND-28, R-AND-29, R-AND-34, R-AND-37, R-AND-42, R-AND-52.
- Gate: networking gate items N-04 to N-07 in `../checklists/android-gate-checklists.md`.
- Workflow: workflow 2 (network layer) step on error mapping in `../workflows/android-feature-workflows.md`.
- Related topic: topic 8 consumes `LoadResult` in the cache refresh path.
## 11. Topic 8: The offline-first repository cache pattern

### 11.1 Context

An articles screen must open instantly, survive airplane mode, and stay fresh. Three designs compete: network-first (fast to write, dead offline), cache-only (fast, always stale), and offline-first with a background refresh -- Room as the single source of truth (R-AND-07, LAW-03), the network writing into it, the UI reading from it. The decision this topic demonstrates: the repository owns the cache policy (a TTL plus a refresh mutex), the ViewModel only observes and triggers, and the network failing while fresh data is on disk is a *banner*, not an error screen.

### 11.2 The broken version

```kotlin
// BAD: cache policy decided ad hoc in the ViewModel, writes racing each other.
class ArticlesViewModel(
    private val api: ArticlesApi,
    private val dao: ArticleDao,
) : ViewModel() {

    private val _state = MutableStateFlow<ArticlesUiState>(ArticlesUiState.Loading)
    val state = _state.asStateFlow()

    fun open() {
        viewModelScope.launch {
            // PROBLEM: read straight from the API; offline users see an error screen
            // even when a perfectly good cache exists.
            try {
                val fresh = api.getArticles()
                // PROBLEM: the UI layer writes to the database -- two responsibilities,
                // and every screen that shows articles must repeat this code.
                dao.upsertAll(fresh.map { it.toEntity() })
                _state.value = ArticlesUiState.Ready(fresh.map { it.toDomain() })
            } catch (e: Exception) {
                // PROBLEM: catch-Exception again -- cancellation becomes an error,
                // and the cached rows on disk are ignored while they are the best data.
                _state.value = ArticlesUiState.Error("Network error")
            }
        }
    }

    fun refresh() { open() }   // PROBLEM: two rapid refresh calls = two parallel fetches writing the same rows
}
```

### 11.3 The corrected version

```kotlin
@Entity(
    tableName = "articles",
    indices = [Index("feedId", "publishedAt")],   // WHY: matches the list query; the index is part of the contract
)
data class ArticleEntity(
    @PrimaryKey val id: String,
    val feedId: String,
    val title: String,
    val publishedAt: Long,
    val fetchedAt: Long,                          // WHY: staleness is data on the row, not a timestamp in memory
)
```

```kotlin
@Dao
interface ArticleDao {
    // WHY: the UI observes the database; writes arrive from refresh, never from screens (R-AND-07)
    @Query("SELECT * FROM articles WHERE feedId = :feedId ORDER BY publishedAt DESC")
    fun observeFeed(feedId: String): Flow<List<ArticleEntity>>

    @Query("SELECT MAX(fetchedAt) FROM articles WHERE feedId = :feedId")
    suspend fun newestFetchedAt(feedId: String): Long?

    @Upsert
    suspend fun upsertAll(articles: List<ArticleEntity>)
}
```

```kotlin
@Singleton
class ArticlesRepository @Inject constructor(
    private val api: ArticlesApi,
    private val dao: ArticleDao,
    private val clock: Clock,                     // WHY: injectable clock -- TTL logic is testable with virtual time
    private val dispatchers: DispatcherProvider,
) {
    private val refreshMutex = Mutex()            // WHY: single-flight refresh; concurrent callers share one fetch (R-AND-42)

    fun observeFeed(feedId: String): Flow<List<Article>> =
        dao.observeFeed(feedId).map { rows -> rows.map { it.toDomain() } }

    suspend fun refresh(feedId: String, force: Boolean = false): LoadResult<Unit> =
        refreshMutex.withLock {
            val newest = dao.newestFetchedAt(feedId) ?: 0L
            if (!force && clock.now() - newest < STALE_AFTER.inWholeMilliseconds) {
                return LoadResult.Success(Unit)   // WHY: still-fresh cache short-circuits the network entirely
            }
            when (val result = fetchAndStore(feedId)) {
                is LoadResult.Success -> LoadResult.Success(Unit)
                is LoadResult.Failure ->
                    // WHY: stale data on disk makes a network failure a soft outcome:
                    // the caller shows the cached list plus an offline banner instead
                    // of an error screen (see ../references/android-compose-ui-states.md).
                    if (hasRows(feedId)) LoadResult.Success(Unit)
                    else result
            }
        }

    private suspend fun hasRows(feedId: String): Boolean =
        dao.newestFetchedAt(feedId) != null

    private suspend fun fetchAndStore(feedId: String): LoadResult<Unit> = withContext(dispatchers.io) {
        when (val result = fetchPage(feedId)) {
            is LoadResult.Success -> {
                val now = clock.now()
                dao.upsertAll(result.value.map { it.toEntity(fetchedAt = now) })   // WHY: the network only ever writes to the DB
                LoadResult.Success(Unit)
            }
            is LoadResult.Failure -> result
        }
    }
}
```

```kotlin
// GOOD: the ViewModel observes the DB stream and triggers refresh; it never
// touches the API or the DAO, and it cannot race the cache policy.
@HiltViewModel
class ArticlesViewModel @Inject constructor(
    private val repository: ArticlesRepository,
    savedStateHandle: SavedStateHandle,
) : ViewModel() {

    private val feedId: String = checkNotNull(savedStateHandle["feedId"])

    private val isRefreshing = MutableStateFlow(false)

    val state: StateFlow<ArticlesUiState> = combine(
        repository.observeFeed(feedId),
        isRefreshing,
    ) { articles, refreshing ->
        ArticlesUiState.Ready(articles, isRefreshing = refreshing)
    }
    .catch { e ->
        if (e is CancellationException) throw e
        emit(ArticlesUiState.Error(ArticlesErrorReason.Persistence))
    }
    .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), ArticlesUiState.Loading)

    init {
        viewModelScope.launch {
            isRefreshing.value = true
            repository.refresh(feedId)
            isRefreshing.value = false        // WHY: outcome is already on disk; the DB Flow carries the result to the UI
        }
    }
}
```

### 11.4 Why it matters

- Cold start renders from SQLite in single-digit milliseconds; the network result lands as a diff on the same stream, so the user never sees a loading screen after the first visit (R-AND-39).
- The mutex makes refresh single-flight: a pull-to-refresh and the automatic refresh share one fetch, and no two coroutines interleave writes into the same rows (R-AND-42).
- Errors while data exists degrade to "stale + banner" instead of an error screen, which is the difference between an app that feels offline-tolerant and one that feels broken in a subway.
- Because screens never write to the DAO, adding a second screen over the same data is free, and the invalidation logic has exactly one owner (LAW-03).

### 11.5 Edge cases

- **Per-resource TTLs.** A news feed and a settings blob rarely share a staleness budget; make `STALE_AFTER` a constructor parameter per repository instance rather than a global constant.
- **Server-driven freshness.** When the API offers an updated-since cursor or ETag, pass it in the fetch; a 304 is a `Success` with no write.
- **Paged data.** With Paging 3, the same policy moves into a `RemoteMediator`; the invariants (single-flight, DB as truth, stale-fallback) do not change.
- **Deletes and pruning.** Upserts accumulate rows forever; add a prune query (delete rows older than a cutoff per feed) called opportunistically, and treat it as part of the repository, not the screen.
- **Invalidate on writes.** A user action that changes the data (like an article) must write through the repository too; bypassing it creates two sources of truth (LAW-03 violation).
- **Cold start before first emission.** `stateIn(..., Loading)` covers the window; a truly empty database with a failed first fetch is the one case that surfaces the `Error` state, and it should be previewed and tested like any other.
- **Migrations and `fetchedAt`.** Adding a column to the entity is a schema change -- see topic 12 for the forward-only migration that ships with it.

### 11.6 Anchors

- Laws: LAW-03 (single source of truth), LAW-04 (process death: state lives in the DB, not the ViewModel).
- Rules: R-AND-07, R-AND-38, R-AND-39, R-AND-42.
- Gate: networking gate items N-08 to N-10 and test gate item T-08 in `../checklists/android-gate-checklists.md`.
- Workflow: workflow 3 (local persistence) in `../workflows/android-feature-workflows.md` for the step order that produces this shape.

## 12. Topic 9: Hilt module design and the Koin equivalent

### 12.1 Context

Two teams ship the same dependency graph: one with Hilt, one with Koin. The graph itself is a set of decisions that are identical across frameworks: constructor injection everywhere possible (R-AND-43), thin per-layer modules (R-AND-46), scopes that match lifetimes (R-AND-45), injectable dispatchers and clocks (R-AND-47), and a graph that is verified at build time (Hilt) or at startup/test time (Koin) (R-AND-48). This topic shows the same graph twice so the decisions, not the framework syntax, are what transfers.

### 12.2 The broken version

```kotlin
// BAD: one module per app, every binding a @Provides, framework types leaking.
@Module
@InstallIn(SingletonComponent::class)
object AppModule {                                   // PROBLEM: one mega-module; a graph error points nowhere useful

    @Provides
    fun provideOkHttp(): OkHttpClient = OkHttpClient.Builder().build()   // PROBLEM: no timeouts configured (R-AND-28)

    @Provides
    fun provideRetrofit(): Retrofit = Retrofit.Builder()
        .baseUrl("https://api.example.com/")         // PROBLEM: debug/release share one base URL -- variants exist for a reason
        .addConverterFactory(MoshiConverterFactory.create())
        .build()

    @Provides
    fun provideOrdersRepository(api: OrdersApi): OrdersRepository =
        DefaultOrdersRepository(api)                 // PROBLEM: @Provides for what is a simple interface->impl bind;
                                                     // every signature change touches the module for no reason

    @Provides
    @Singleton
    fun provideCoroutineScope(): CoroutineScope =
        CoroutineScope(SupervisorJob() + Dispatchers.Default)   // PROBLEM: an unowned app scope created here is invisible
                                                                // to tests and unattributable in crash reports (R-AND-23)

    @Provides
    fun provideDispatcher(): CoroutineDispatcher = Dispatchers.IO   // PROBLEM: a single provider erases which sites need IO
                                                                    // versus Default -- dispatchers stop being a decision
}

// BAD elsewhere: the Activity news up what the graph should own.
class OrdersActivity : AppCompatActivity() {
    private lateinit var repo: OrdersRepository      // PROBLEM: service-locator by hand; construction order and lifetime
                                                     // are now the Activity's problem forever
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        repo = (application as MyApp).container.ordersRepository
    }
}
```

### 12.3 The corrected version (Hilt)

```kotlin
// WHY: thin modules, one per layer, each with a one-line purpose (R-AND-46).
@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class IoDispatcher                       // WHY: dispatchers are injectable per site, not one global (R-AND-47)

@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class AppScope

@Module
@InstallIn(SingletonComponent::class)
object DispatchersModule {
    @Provides @IoDispatcher
    fun io(): CoroutineDispatcher = Dispatchers.IO

    @Provides
    fun default(): CoroutineDispatcher = Dispatchers.Default

    @Provides @AppScope
    fun appScope(@IoDispatcher io: CoroutineDispatcher): CoroutineScope =
        CoroutineScope(SupervisorJob() + io)        // WHY: the one owned app scope; created once, injected, testable
}

@Module
@InstallIn(SingletonComponent::class)
object NetworkModule {
    @Provides @Singleton
    fun okHttp(): OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)       // WHY: explicit deadlines on every call (R-AND-28)
        .readTimeout(30, TimeUnit.SECONDS)
        .build()
    // WHY: Retrofit lives here too; variants override the base URL via
    // buildConfigField, never via an if(debug) inside the provider.
}

@Module
@InstallIn(SingletonComponent::class)
abstract class DataModule {
    // WHY: @Binds for interface->impl: no method body, no allocation, and the
    // binding is a lookup, not construction logic (R-AND-46).
    @Binds
    abstract fun ordersRepository(impl: DefaultOrdersRepository): OrdersRepository
}
```

```kotlin
@HiltViewModel                              // WHY: ViewModels get graph + saved-state plumbing for free (R-AND-43)
class OrdersViewModel @Inject constructor(
    private val repository: OrdersRepository,
    @IoDispatcher private val io: CoroutineDispatcher,
) : ViewModel()
```

### 12.4 The corrected version (Koin equivalent)

```kotlin
// WHY: the same decisions, expressed as modules; factory for screen-scoped
// collaborators, single for app-scoped ones -- scopes match lifetimes (R-AND-45).
val dispatchersModule = module {
    single<CoroutineDispatcher>(named("io")) { Dispatchers.IO }
    single<CoroutineScope> { CoroutineScope(SupervisorJob() + get<CoroutineDispatcher>(named("io"))) }
}

val networkModule = module {
    single {
        OkHttpClient.Builder()
            .connectTimeout(10, TimeUnit.SECONDS)
            .readTimeout(30, TimeUnit.SECONDS)
            .build()
    }
    single<Retrofit> { /* same as the Hilt version */ }
    factory<OrdersApi> { get<Retrofit>().create(OrdersApi::class.java) }
}

val dataModule = module {
    factory<OrdersRepository> { DefaultOrdersRepository(get(), get()) }
}

val viewModelModule = module {
    viewModelOf(::OrdersViewModel)          // WHY: Koin's ViewModel DSL keeps the screen definition one line
}
```

```kotlin
// WHY: the graph is verified at test time, which is Koin's answer to Hilt's
// compile-time check (R-AND-48) -- this test runs on every CI build.
class GraphCheckTest : KoinTest {
    @Test
    fun `every definition resolves`() = startKoin {
        modules(dispatchersModule, networkModule, dataModule, viewModelModule)
    }.verify()   // resolves every definition; a missing binding fails here, not at first launch
}
```

### 12.5 Why it matters

- The broken module hides two production incidents: an `OkHttpClient` with default (zero) timeouts hangs requests forever under a stalled network, and one base URL for debug and release points test traffic at production.
- `@Binds` versus `@Provides` is not syntax pedantry: `@Provides` bodies accumulate construction logic, and construction logic in modules is untestable by construction.
- Injectable dispatchers keep "which sites do IO" a per-site decision that tests can observe; a single global provider flattens the decision and makes main-thread violations invisible (R-AND-24, LAW-09).
- A graph check (compile-time in Hilt, `verify()` in Koin) turns "missing binding" from a first-launch crash into a CI failure (R-AND-48).

### 12.6 Edge cases

- **One framework only** (R-AND-44). A codebase that adds Koin modules beside Hilt modules ends up with two truths for the same binding; pick one and migrate deliberately.
- **Qualifiers versus distinct types.** Two `String` providers (base URL, API key) are invisible in errors; wrap them in value classes or qualifiers so the graph error names the thing.
- **`@ViewModelScoped` and `@ActivityRetainedScoped`.** Use them when a dependency must live exactly as long as a ViewModel; defaulting everything to `@Singleton` leaks state across screens.
- **Multibindings for plugins.** Feature registries (analytics sinks, interceptors) fit `@IntoSet`/Koin `setOf`; do not hand-maintain a list in an object.
- **Test doubles.** Override the binding (Hilt test modules, Koin `loadKoinModules`) rather than making production constructors nullable; nullability in the graph is a scope mismatch in disguise.
- **Entry points.** `@AndroidEntryPoint` on activities and fragments only; anything needing the graph deeper down takes its dependencies through constructors from the owner.

### 12.7 Anchors

- Laws: LAW-13 (modularization thresholds), LAW-09 (the main-thread law depends on injectable dispatchers).
- Rules: R-AND-43 to R-AND-48, R-AND-23, R-AND-28.
- Gate: DI gate items D-01 to D-10 in `../checklists/android-gate-checklists.md`.
- Related topic: topic 10 shows the navigation half of the ViewModel wiring; topic 5 shows the app-scoped owner pattern in use.
## 13. Topic 10: Compose navigation with typed arguments

### 13.1 Context

An order-detail route carries an order id. The broken version builds the route by string concatenation, parses it back by hand with null-assertions, and trusts whatever arrives through a deep link. The decision this topic demonstrates: routes are typed objects (a `@Serializable` route class with the current navigation-compose line, or a strongly-typed route builder otherwise), the ViewModel reads its arguments from `SavedStateHandle` (R-AND-09), and deep-link values are validated at one entry point before they become a screen (R-AND-22). Navigation arguments are user input; they get the same treatment as a request parameter.

### 13.2 The broken version

```kotlin
// BAD: string routes, manual parsing, and crash-shaped assumptions.
NavHost(navController, startDestination = "orders") {

    composable("orders") {
        OrdersRoute(onOpenOrder = { id ->
            navController.navigate("order/$id")     // PROBLEM: id is interpolated raw; a null or blank becomes "order/null"
        })
    }

    composable("order/{id}") { backStackEntry ->
        val id = backStackEntry.arguments?.getString("id")
            ?.toLongOrNull()
            ?: 0L                                   // PROBLEM: 0 is invented state -- the screen now queries order 0,
                                                    // which exists in no test and exists in production data
        DetailScreen(orderId = id, onReorder = {
            navController.navigate("order/$id/reorder?quantity=3")   // PROBLEM: optional args concatenated; "?" values
        })                                                          // arrive as strings the screen re-parses again
    }
}

// BAD: the ViewModel re-derives the argument from a bundle it does not own.
class DetailViewModel(
    arguments: Bundle?,                          // PROBLEM: Bundle in a ViewModel couples it to the Activity lifecycle
    private val repository: OrderRepository,
) : ViewModel() {
    private val orderId = arguments?.getString("id")?.toLongOrNull() ?: 0L
}
```

```xml
<!-- BAD: an open deep link with no validation. -->
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <data android:scheme="myapp" android:host="orders" android:pathPrefix="/" />
    <!-- PROBLEM: myapp://orders/<anything> opens the detail screen; the "anything"
         is passed through unvalidated to queries and share sheets. -->
</intent-filter>
```

### 13.3 The corrected version

```kotlin
// WHY: the route is a type. Serialization gives the parser its contract, so
// malformed navigation is a compile-time or parse-time failure, not a 0 id.
@Serializable
data class OrderDetailRoute(val orderId: Long)

@Serializable
data object OrdersRoute
```

```kotlin
NavHost(navController, startDestination = OrdersRoute) {

    composable<OrdersRoute> {
        OrdersRoute(onOpenOrder = { id ->
            navController.navigate(OrderDetailRoute(orderId = id))   // WHY: the call site passes a Long; a malformed
        })                                                           // route is now unrepresentable
    }

    composable<OrderDetailRoute> { entry ->
        val route = entry.toRoute<OrderDetailRoute>()    // WHY: parse once, typed; no string peeks past this line
        DetailRoute(orderId = route.orderId)
    }
}
```

```kotlin
// WHY: the ViewModel reads its argument from SavedStateHandle -- navigation
// state survives process death without a Bundle in the constructor (R-AND-09).
@HiltViewModel
class OrderDetailViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val repository: OrderRepository,
) : ViewModel() {

    private val route: OrderDetailRoute = savedStateHandle.toRoute<OrderDetailRoute>()
    val orderId: Long = route.orderId

    // WHY: validation happens where the id enters the app, once.
    val state: StateFlow<OrderDetailUiState> = repository.observe(orderId)
        .map { it.asUiState() }
        .catch { e ->
            if (e is CancellationException) throw e
            emit(OrderDetailUiState.NotFound(orderId))   // WHY: a bad-but-well-typed id is a modeled state, not a crash
        }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), OrderDetailUiState.Loading)
}
```

The deep-link filter stays, and gains one validated gate:

```kotlin
// WHY: deep links are the one route source the app does not control; the
// handler checks the id against the domain contract before navigating (R-AND-22).
fun handleOrderDeepLink(uri: Uri, nav: NavHostController) {
    val id = uri.lastPathSegment?.toLongOrNull()
    if (id != null && id > 0) {
        nav.navigate(OrderDetailRoute(orderId = id))
    } else {
        nav.navigate(OrdersRoute)   // WHY: a malformed link degrades to the list screen instead of an error screen
    }
}
```

### 13.4 Why it matters

- Typed routes move a whole class of runtime crashes (string parse failures, missing bundle keys, `0` ids) to the places where they can be caught before release: the compiler and the route parser (LAW-14: the route is a compatibility surface between features).
- `SavedStateHandle.toRoute` keeps the ViewModel testable on the JVM -- construct a handle with the route and run the test without an Activity or a nav controller.
- One deep-link gate means share-sheet, notification, and browser links all pass through the same validation, so adding a new entry point never forks the check (R-AND-22).
- The `NotFound` modeled state gives deep links a graceful end: a stale shared link shows a clear screen, not a stack trace (see `../references/android-compose-ui-states.md`, error states).

### 13.5 Edge cases

- **Optional parameters.** Model them as nullable fields with defaults on the route class; never as separate query-string manipulation at the call site.
- **Back stack after process death.** Typed routes survive restore because the back stack is serialized by the nav library; anything else the screen needs after restore belongs in `SavedStateHandle`, not in a companion cache.
- **Arguments that are lists.** Encode as a serialized JSON field on the route object; comma-separated strings inside route paths are a parsing trap.
- **Redirect loops.** A deep link that fails validation must not navigate to itself; degrade one level (detail to list) and log the invalid shape, redacted (R-AND-41).
- **Preview parity.** `DetailRoute(orderId)` is a composable; give it preview state for Loading, Ready, and NotFound so the deep-link degradation path is visible in the IDE.
- **Legacy string routes.** During migration both route styles can coexist; convert screen by screen and keep a single `navigate` extension per feature so call sites do not mix styles.

### 13.6 Anchors

- Laws: LAW-04 (process death), LAW-14 (backward compatibility of routes).
- Rules: R-AND-09, R-AND-22, R-AND-41.
- Gate: architecture gate item A-09 and security gate item S-08 in `../checklists/android-gate-checklists.md`.
- Workflow: workflow 6 (deep links) in `../workflows/android-feature-workflows.md` owns the entry-point checklist this topic implements.

## 14. Topic 11: Compose testing with semantics

### 14.1 Context

A UI test must answer: does the ready state render the posts, can the user reach the retry action, and does scrolling land on the right row? Sleeps and text-equality matchers answer these questions flakily. The decision this topic demonstrates: tests find nodes through semantics (test tags, content descriptions, text roles), synchronize with the test clock instead of `Thread.sleep`, and assert on roles and states (`assertIsDisplayed`, `assertHasClickAction`) rather than on rendered strings (R-AND-51, R-AND-18).

### 14.2 The broken version

```kotlin
@Test
fun feedShowsPostsAndRetry() {
    composeTestRule.setContent {
        AppTheme { FeedScreen(state = FeedUiState.Loading, onRetry = {}) }
    }

    Thread.sleep(1_000)                          // PROBLEM: a sleep waits the worst case on fast machines and the
                                                 // wrong case on slow ones; it is the definition of flaky (R-AND-51)
    composeTestRule.onNodeWithText("Feed").assertExists()

    // PROBLEM: asserting on formatted text couples the test to locale, rounding,
    // and copy changes; "Total: 12.50" breaks the day the designer writes "12,50".
    composeTestRule.onNodeWithText("Total: 12.50").assertExists()

    // PROBLEM: waiting on a global condition with no relation to the node tree;
    // this loop spins past animations and passes while the wrong node is shown.
    composeTestRule.waitUntil(5_000) { true }

    composeTestRule.onNodeWithText("Try again").performClick()
}
```

### 14.3 The corrected version

```kotlin
// WHY: the tag lives at the call site of the real component, next to the
// semantics it supplements -- a11y and tests read the same tree (R-AND-18).
@Composable
fun FeedReady(
    posts: List<Post>,
    modifier: Modifier = Modifier,
) {
    LazyColumn(
        modifier = modifier.testTag("feed_list"),
    ) {
        items(posts, key = { it.id }) { post ->
            PostRow(
                post = post,
                modifier = Modifier.testTag("post_${post.id}"),
            )
        }
    }
}
```

```kotlin
class FeedScreenTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    @Test
    fun loadingStateIsAnnouncedAndReplacesContent() {
        composeTestRule.setContent {
            AppTheme { FeedScreen(state = FeedUiState.Loading, onRetry = {}) }
        }
        // WHY: a role or content description, not a screenshot of copy.
        composeTestRule
            .onNodeWithContentDescription("Loading feed")
            .assertIsDisplayed()
        composeTestRule
            .onNodeWithTag("feed_list")
            .assertDoesNotExist()        // WHY: states are exclusive (topic 1); the test pins that promise
    }

    @Test
    fun readyStateShowsPostsAndScrollReachesTarget() {
        val posts = List(80) { Post(id = "$it", title = "Post $it") }
        composeTestRule.setContent {
            AppTheme { FeedScreen(state = FeedUiState.Ready(posts), onRetry = {}) }
        }

        composeTestRule.onNodeWithTag("feed_list").assertIsDisplayed()

        // WHY: performScrollToNode drives real layout and waits for idle; no sleep.
        composeTestRule
            .onNodeWithTag("feed_list")
            .performScrollToNode(hasTestTag("post_42"))
        composeTestRule.onNodeWithTag("post_42").assertIsDisplayed()
    }

    @Test
    fun errorStateFiresRetryExactlyOnce() {
        var retryCount = 0
        composeTestRule.setContent {
            AppTheme {
                FeedScreen(
                    state = FeedUiState.Error(FeedErrorReason.Network, canRetry = true),
                    onRetry = { retryCount++ },
                )
            }
        }
        composeTestRule
            .onNodeWithContentDescription("Retry load")   // WHY: the same description TalkBack reads; one asset serves both
            .performClick()
        composeTestRule.mainClock.advanceTimeBy(500)      // WHY: animations advance under the test clock, deterministically
        composeTestRule.waitForIdle()
        assertThat(retryCount).isEqualTo(1)
    }
}
```

### 14.4 Why it matters

- Semantics-first matching makes the same asset serve accessibility and testing: if TalkBack cannot find "Retry load", neither can the test -- and the fix fixes both (LAW-15, R-AND-18).
- `waitForIdle`, `performScrollToNode`, and `mainClock` synchronize with composition and animation frames; sleeps synchronize with the developer's patience (R-AND-51).
- Copy changes and locale changes stop being test changes, because formatted text is not a node identity.
- The three tests are previews with assertions attached: the same sealed states from topic 1 drive both, so a new state variant surfaces as a missing test immediately (LAW-12).

### 14.5 Edge cases

- **Duplicate text.** Two nodes with "Try again" (screen and dialog) need scope: `onAllNodesWithText(...)[0]` is a smell; prefer unique descriptions or `onNode(matcher)` with a parent selector.
- **Animations under test.** With `mainClock.autoAdvance = false`, drive time explicitly; leaving auto-advance on is correct for most tests and breaks only for infinite animations (spinners), which should be hidden or replaced in the tested composition.
- **Test tags in release.** Tags are compiled in; keep them in a shared constant object and strip in release via a build flag if the security posture requires it (see `../workflows/android-security-and-build-hardening.md`).
- **List test determinism.** Assert on tags anchored to items (`post_42`), not on indices; inserting a header row must not rewrite every test.
- **Idle resource leaks.** A test that leaves an active coroutine idling resource registered hangs the run; register/unregister in the test's setup and teardown, never globally.
- **Robolectric or device.** Semantics tests run on either; keep the matchers identical so the choice of runner is a speed decision, not a correctness one.

### 14.6 Anchors

- Laws: LAW-12 (preview-driven design), LAW-15 (accessibility semantics).
- Rules: R-AND-18, R-AND-19, R-AND-51, R-AND-53.
- Gate: test gate items T-09 to T-11 and Compose UI gate item U-12 in `../checklists/android-gate-checklists.md`.
- Related topic: topic 1 defines the states these tests enumerate; topic 3's scroll-button pattern is the canonical `mainClock` candidate.
## 15. Topic 12: Room DAOs and forward-only migrations

### 15.1 Context

A schema change ships to users who already have data: a migration runs between the old schema and the new one, on-device, once. The broken version loads every article into memory with a blocking query on the main thread, has no index under its list query, and calls `fallbackToDestructiveMigration()` so the schema bump silently deletes user data. The decision this topic demonstrates: reads are `Flow` or `suspend` (R-AND-38), queries declare the index they depend on, migrations are forward-only and additive, and every migration ships with a `MigrationTestHelper` test that runs against the exported schemas in CI.

### 15.2 The broken version

```kotlin
// BAD: the entity does not know how it is queried.
@Entity
data class ArticleEntity(
    @PrimaryKey val id: String,
    val feedId: String,        // PROBLEM: the list query filters by feedId and orders by publishedAt,
    val publishedAt: Long,     // and no index covers either -- every open is a full table scan
    val title: String,
)
```

```kotlin
@Dao
interface ArticleDao {
    // PROBLEM: SELECT * with no WHERE, no ORDER, no LIMIT; on a large cache
    // this loads every row and column into memory on every call.
    @Query("SELECT * FROM articles")
    fun getAll(): List<ArticleEntity>   // PROBLEM: blocking return type; called from a coroutine on Main this is
                                        // the main-thread law violated with Room's blessing (LAW-09)

    @Query("UPDATE articles SET title = :title")   // PROBLEM: a WHERE-less UPDATE rewrites every row; the query
    suspend fun renameAll(title: String)           // looks like a helper and behaves like an incident
}

// BAD: the database builder trades correctness for convenience.
Room.databaseBuilder(context, AppDb::class.java, "app.db")
    .fallbackToDestructiveMigration()   // PROBLEM: schema bump = silent wipe. The user's saved articles disappear
    .allowMainThreadQueries()           // PROBLEM: the switch that turns any missed suspend call into a jank/ANR source
    .build()
```

### 15.3 The corrected version

```kotlin
// WHY: the index set is derived from the queries below and lives beside them;
// a schema is a contract with the query planner (R-AND-38).
@Entity(
    tableName = "articles",
    indices = [
        Index(value = ["feedId", "publishedAt"]),   // WHY: covers the feed list: filter + sort in one seek
        Index(value = ["fetchedAt"]),               // WHY: covers pruning by age
    ],
)
data class ArticleEntity(
    @PrimaryKey val id: String,
    val feedId: String,
    val title: String,
    val publishedAt: Long,
    val fetchedAt: Long,
    val readingState: Int,      // added in schema 4 -- see the migration below
)
```

```kotlin
@Dao
interface ArticleDao {
    // WHY: a Flow read: the UI observes, Room invalidates on writes, and the
    // query itself is bounded by feed and count (R-AND-07, R-AND-38).
    @Query(
        "SELECT * FROM articles " +
        "WHERE feedId = :feedId AND readingState != 2 " +
        "ORDER BY publishedAt DESC LIMIT :limit",
    )
    fun observeFeed(feedId: String, limit: Int = 200): Flow<List<ArticleEntity>>

    // WHY: suspend for writes; Room moves them off Main automatically.
    @Upsert
    suspend fun upsertAll(articles: List<ArticleEntity>)

    @Query("DELETE FROM articles WHERE feedId = :feedId AND fetchedAt < :cutoff")
    suspend fun pruneBefore(feedId: String, cutoff: Long)   // WHY: bounded by feed AND cutoff -- no naked UPDATE/DELETE

    @Transaction
    @Query("SELECT * FROM articles WHERE id = :id")
    suspend fun articleWithLinks(id: String): ArticleWithLinks?   // WHY: multi-table reads are explicit and transactional
}
```

```kotlin
// WHY: schema 3 -> 4 adds a column with a default. Forward-only means every
// step names its predecessor; there is no "down" migration to write or test.
val MIGRATION_3_4 = object : Migration(3, 4) {
    override fun migrate(db: SupportSQLiteDatabase) {
        db.execSQL(
            "ALTER TABLE articles ADD COLUMN readingState INTEGER NOT NULL DEFAULT 0",
        )
        // WHY: backfill a business default where the old schema implied it,
        // so the new column is meaningful the moment the app restarts.
        db.execSQL("UPDATE articles SET readingState = 1 WHERE archived = 1")
    }
}

val MIGRATION_2_3 = object : Migration(2, 3) {
    override fun migrate(db: SupportSQLiteDatabase) {
        // WHY: an index added with the table, not after it -- so the query
        // planner is stable for users migrating from any historical version.
        db.execSQL("CREATE INDEX IF NOT EXISTS index_articles_feedId_publishedAt ON articles(feedId, publishedAt)")
    }
}
```

```kotlin
@Database(
    entities = [ArticleEntity::class, FeedEntity::class],
    version = 4,
    exportSchema = true,      // WHY: exported schemas are the input to migration tests; CI fails without them
)
abstract class AppDb : RoomDatabase() {
    abstract fun articleDao(): ArticleDao
}

// WHY: the production builder names every migration and destroys nothing.
Room.databaseBuilder(context, AppDb::class.java, "app.db")
    .addMigrations(MIGRATION_1_2, MIGRATION_2_3, MIGRATION_3_4)
    .setJournalMode(WAL)      // WHY: concurrent reads during writes; the UI stream stays live during refresh
    .build()
```

And the test that ships with the migration:

```kotlin
// WHY: the migration runs against real schema files; the assertion is on data
// survival, which is the only thing a migration is for.
class MigrationTest {
    @get:Rule
    val helper = MigrationTestHelper(
        InstrumentationRegistry.getInstrumentation(),
        AppDb::class.java,
    )

    @Test
    fun migrate3To4_preservesRowsAndBackfills() {
        helper.createDatabase(TEST_DB, 3).use { db ->
            db.execSQL("INSERT INTO articles (id, feedId, title, publishedAt, fetchedAt, archived) " +
                "VALUES ('a1', 'f1', 'T', 100, 100, 1)")
        }

        val db = helper.runMigrationsAndValidate(TEST_DB, 4, true, MIGRATION_3_4)

        db.query("SELECT readingState FROM articles WHERE id = 'a1'").use { cursor ->
            assertThat(cursor.moveToFirst()).isTrue()
            assertThat(cursor.getInt(0)).isEqualTo(1)   // WHY: the backfill landed; user data survived the bump
        }
    }
}
```

### 15.4 Why it matters

- `fallbackToDestructiveMigration()` is the difference between an upgrade and a data-loss incident; the migration list plus schema exports make the upgrade path a tested artifact (LAW-04: state survives process death and app updates).
- `allowMainThreadQueries()` is a switch that gets flipped once for convenience and then hides a hundred main-thread violations; removing it surfaces each violation at compile time through missing `suspend`.
- The index pair turns a feed open from a full scan into a seek; on a 50k-row cache that is the difference between an instant list and a janky first frame (R-AND-57).
- Bounded, targeted queries (`LIMIT`, `WHERE`, prune) keep the cache a bounded resource; unbounded `SELECT *` grows with usage until the app is killed by the system.
- The `MigrationTestHelper` test converts "the migration probably works" into a CI-gated fact, including the backfill assertions that plain schema validation cannot express.

### 15.5 Edge cases

- **Complex reshapes.** Renaming or splitting a table is a create-new, INSERT-SELECT, drop-old sequence inside one migration, wrapped in a transaction; keep the old table until the next release if the risk is high.
- **Schema validation failures.** `runMigrationsAndValidate` fails when the migrated schema diverges from the exported entity schema -- that failure is the test working; fix the SQL, do not loosen the validate flag.
- **`@Upsert` availability.** On older Room versions, express upsert as `@Insert(onConflict = REPLACE)` plus an explicit `@Update`; know which one your line of Room gives you (`../sources/android-library-repos.md` tracks versions).
- **Flow invalidation storms.** A bulk upsert of 5,000 rows emits once per transaction; batch writes inside `@Transaction`/`withTransaction` so the UI stream coalesces instead of stuttering.
- **Multiple processes.** Room is not multi-process safe without special modes; if the app has multiple processes, the database belongs to one of them behind a content provider or IPC boundary.
- **Encryption and migration.** Migrations run the same under SQLCipher; the key management lives in the security layer (`../workflows/android-security-and-build-hardening.md`), not in the DAO.
- **Type converters.** Converters hide the real column type; schema exports show what actually landed, so read the exported JSON when a converter and a migration disagree.

### 15.6 Anchors

- Laws: LAW-03 (single source of truth), LAW-04 (process death), LAW-09 (main thread).
- Rules: R-AND-07, R-AND-38, R-AND-39, R-AND-57.
- Gate: networking gate item N-11 and test gate item T-12 in `../checklists/android-gate-checklists.md`.
- Workflow: workflow 3 (local persistence) step on schema changes in `../workflows/android-feature-workflows.md`.
- Related topic: topic 8 is the repository that owns this DAO; its `fetchedAt` column is what the prune query and the TTL read.

## 16. Pair index by rule and gate

Use this index backwards: from a rule ID or a gate item, find the topic that demonstrates it. The gates in `../checklists/android-gate-checklists.md` cite topics as evidence for shape questions; this table is the lookup behind those citations.

| Rule / gate item | Topic | Demonstrates |
| --- | --- | --- |
| R-AND-02, R-AND-13; U-01 to U-04 | Topic 1 | Sealed UiState replacing boolean flags |
| R-AND-11, R-AND-14; U-05, U-06 | Topic 2 | Stateless leaves plus one stateful slot |
| R-AND-15, R-AND-57; U-07, M-08 | Topic 3 | remember keys versus derivedStateOf projection |
| R-AND-17; U-08, C-06 | Topic 4 | DisposableEffect teardown and rememberUpdatedState |
| R-AND-23, R-AND-27; C-01 to C-04 | Topic 5 | Owned scopes, supervisorScope, cancellation rethrow |
| R-AND-25, R-AND-31; C-05, C-07 to C-09 | Topic 6 | combine with defaults, WhileSubscribed(5_000), flatMapLatest |
| R-AND-29, R-AND-34; N-04 to N-07 | Topic 7 | Sealed result mapping at the repository boundary |
| R-AND-07, R-AND-39; N-08 to N-10, T-08 | Topic 8 | Offline-first cache, single-flight refresh, stale fallback |
| R-AND-43 to R-AND-48; D-01 to D-10 | Topic 9 | Thin modules, @Binds, qualifiers, graph verification |
| R-AND-09, R-AND-22; A-09, S-08 | Topic 10 | Typed routes, SavedStateHandle, deep-link validation |
| R-AND-18, R-AND-51; T-09 to T-11, U-12 | Topic 11 | Semantics-driven UI tests without sleeps |
| R-AND-38; N-11, T-12 | Topic 12 | Indexed entities, bounded queries, forward-only migrations |

Laws map in aggregate rather than one-to-one: LAW-01 through LAW-03 are demonstrated by topics 1, 2, 6, and 8; LAW-04 by topics 8, 10, and 12; LAW-05 and LAW-08 by topics 4 and 5; LAW-07 by topic 5; LAW-09 by topics 9 and 12; LAW-10 and LAW-11 by topic 3; LAW-12 by topics 2 and 11; LAW-13 by topic 9; LAW-14 by topic 10; LAW-15 by topic 11.

## 17. Extending this file

### 17.1 Adding a topic

A new topic needs a recurring decision, a failing shape, and a corrected shape that reviewers can defend line by line. Before adding one, check `../rules/android-rule-catalog.md` for the rule it demonstrates and `../faq/android-faq.md` for the question it answers -- if a FAQ entry already covers the question in seven lines, the topic needs a reason to exist at 150.

The fixed six-part structure (section 2.1) is not optional: the value of this file is that a cited topic always has the same shape. New topics get the next number, a `## N. Topic N: ...` heading, a TOC entry, and one row in the section 16 index.

### 17.2 What a topic must not do

- Restate a rule's full text; link it by ID and relative path instead.
- Grow a second purpose; a topic that teaches both caching and navigation is two half-topics.
- Leave unfinished marker comments, invented library APIs, or version-conditional syntax without naming the version.
- Duplicate a paragraph from the laws, rules, workflows, checklists, or FAQ files verbatim; overlapping coverage is fine, copied sentences are not.

### 17.3 Keeping pairs honest

When a library API changes the corrected shape (for example, a navigation API replacing `arguments?.getString` entirely), update the affected topic in the same change that updates `../sources/android-library-repos.md`, and note the pair under review in the PR description. A stale GOOD block is worse than no block: it teaches the bug with a `// WHY:` comment attached.
## 18. A worked review walkthrough

### 18.1 The pull request

A feature PR adds a "Saved articles" screen: a ViewModel that reads the API directly, a composable that owns a loading flag and the ViewModel, a manual route string, and one Robolectric-free UI test that sleeps. The diff below is compressed to the parts the review touches. It compiles, it passes a manual smoke test on an emulator, and it contains four violations of rules in `../rules/android-rule-catalog.md` that this file demonstrates.

```kotlin
// PR as submitted (excerpt)
class SavedArticlesViewModel : ViewModel() {          // no constructor injection
    private val api = ServiceLocator.ordersApi        // service locator instead of the graph
    private val dao = ServiceLocator.articleDao

    var isLoading = false                             // mutable flag, not state
        private set
    var articles: List<Article> = emptyList()
        private set

    fun load() {
        viewModelScope.launch {
            isLoading = true
            try {
                articles = api.getSavedArticles().map { it.toDomain() }
                dao.replaceAll(articles.map { it.toEntity() })   // UI layer writing to the DB
            } catch (e: Exception) {
                articles = emptyList()                // error swallowed into an empty list
            } finally {
                isLoading = false
            }
        }
    }
}

@Composable
fun SavedArticlesScreen() {                           // stateless? no -- stateful with everything inside
    val viewModel = viewModel()
    var selectedId by remember { mutableStateOf<String?>(null) }
    if (viewModel.isLoading) { Text("Loading...") }
    else {
        LazyColumn {
            items(viewModel.articles) { article ->    // no key
                SavedArticleRow(article, selected = article.id == selectedId)
            }
        }
    }
}
```

### 18.2 The review comments, as written

The reviewer posts four comments, each one a pointer instead of a lecture:

1. "State: see `examples/annotated-kotlin-examples.md` topic 1. `isLoading` plus a nullable list is the boolean-flags shape; make it `SavedArticlesUiState` and model the error as a variant (R-AND-02, R-AND-13)."
2. "Ownership: topic 2. The screen must be a stateless shim; the slot takes the ViewModel and the leaf takes values plus callbacks (R-AND-11, R-AND-14)."
3. "Data flow: topic 8. The ViewModel writes the DB and reads the API; the repository owns both, with the DB as source of truth and a single-flight refresh (R-AND-07, R-AND-39)."
4. "Graph: topic 9. `ServiceLocator` bypasses the verified graph; constructor-inject the repository through the ViewModel (R-AND-43, R-AND-48)."

Each comment cites a topic and a rule ID. The topic carries the code and the edge cases, so the discussion in the PR is about whether the edge case applies -- not about taste.

### 18.3 The corrected excerpt

```kotlin
@HiltViewModel
class SavedArticlesViewModel @Inject constructor(
    private val repository: SavedArticlesRepository,   // WHY: one dependency; the graph owns the rest (R-AND-43)
) : ViewModel() {

    val state: StateFlow<SavedArticlesUiState> = repository.observeSaved()
        .map { rows -> SavedArticlesUiState.Ready(rows) as SavedArticlesUiState }
        .catch { e ->
            if (e is CancellationException) throw e    // WHY: cancellation is not an error (R-AND-27)
            emit(SavedArticlesUiState.Error(SavedErrorReason.Persistence))
        }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), SavedArticlesUiState.Loading)
    // WHY: refresh is triggered on screen entry through the repository; the
    // single-flight policy lives there (topic 8), not on the screen.
}

@Composable
fun SavedArticlesRoute(viewModel: SavedArticlesViewModel = hiltViewModel()) {
    val state by viewModel.state.collectAsStateWithLifecycle()
    SavedArticlesScreen(state = state)
}

@Composable
fun SavedArticlesScreen(
    state: SavedArticlesUiState,
    modifier: Modifier = Modifier,
) {
    when (state) {                                     // WHY: exhaustive over the modeled states (topic 1)
        SavedArticlesUiState.Loading -> SavedSkeleton(modifier)
        is SavedArticlesUiState.Ready -> LazyColumn(modifier.testTag("saved_list")) {
            items(state.articles, key = { it.id }) {   // WHY: stable keys (R-AND-16)
                SavedArticleRow(it)
            }
        }
        SavedArticlesUiState.Empty -> SavedEmpty(modifier)
        is SavedArticlesUiState.Error -> SavedError(state.reason, modifier)
    }
}
```

### 18.4 What the follow-up PR adds as evidence

The corrected shape is the claim; the evidence is what the second push attaches:

- A ViewModel test with a fake repository asserting `Loading` then `Ready`, using virtual time (R-AND-50) -- the shape comes from topics 1 and 6.
- A repository test proving two concurrent `refresh()` calls produce one network call (single-flight, R-AND-42) -- topic 8's invariant, now a fact.
- Previews for all four `SavedArticlesUiState` variants (R-AND-19) -- topic 2's payoff.
- The DI gate item D-06 evidence: a green graph verification, because the ViewModel no longer reaches through a locator (topic 9).

The walkthrough pattern generalizes: review comments cite topics; the follow-up PR's evidence block maps each topic to the gate item it satisfies in `../checklists/android-gate-checklists.md`. That loop -- topic, fix, evidence -- is how the examples file, the rules, and the gates stay one system instead of three documents.

## 19. Glossary and notation

- **Slot** -- the single stateful composable per screen that collects the ViewModel and passes values plus callbacks down (topic 2). Synonym used in rules: "screen shim".
- **UiState** -- the sealed type a ViewModel exposes describing everything a screen renders. One per screen, `StateFlow`-wrapped, immutable (topic 1).
- **Outcome / LoadResult** -- the domain result type that replaces exceptions above the repository boundary (topic 7). Names differ per codebase; the shape is `Success(value)` / `Failure(reason)`.
- **Single-flight** -- a refresh policy where concurrent callers share one in-progress fetch, usually a `Mutex` (topic 8).
- **Grace period** -- the `5_000` in `SharingStarted.WhileSubscribed(5_000)`: how long upstream stays active after the last collector leaves (topic 6).
- **Stale-while-revalidate** -- show cached data now, refresh in the background, update on arrival (topic 8).
- **Forward-only migration** -- a `Migration(from, to)` that transforms one schema version into exactly the next; there is no down path (topic 12).
- **Typed route** -- a `@Serializable` object passed to `navigate` and read via `toRoute`/`SavedStateHandle`, replacing string interpolation (topic 10).
- **Semantics node** -- the accessibility/test tree a UI test queries; tags and content descriptions live here (topic 11).
- **Test clock** -- `composeTestRule.mainClock`; animation and wait time under test is advanced explicitly instead of slept through (topic 11).

Notation in code comments: `// PROBLEM:` marks a defect and names its consequence; `// WHY:` marks a deliberate choice and names the rule, law, or failure it prevents. Anything else in a snippet is ordinary code kept short for scanning, not a suggestion to copy it verbatim.
## 20. Common cross-topic combinations

Most tickets compose several topics at once, and the failures that survive review almost always live in the seam between two patterns. Each recipe below names the topics that compose, the seam where they meet, and the failure that appears when the seam is skipped.

### 20.1 Search screen

Composes topics 1, 2, 6, and 11. The query field is stateful UI (topic 2, `rememberSaveable`); the ViewModel debounces the query and `flatMapLatest`s it into results (topic 6); the results stream is a sealed `SearchUiState` with `Idle`, `Loading`, `Ready`, and `NoResults` variants (topic 1); tests drive the field and assert semantics without sleeps (topic 11).

The seam: the debounced stream must not put "query too short" into the error state. Idle and NoResults are modeled states, not failures -- a search that maps short queries to `Error` shows a red screen for typing one letter, which is the topic-1 failure wearing a Flow costume.

### 20.2 Offline-first feed

Composes topics 1, 6, 7, 8, and 12. The repository is the topic-8 cache (Room source of truth, single-flight refresh); its fetch path maps transport errors through the topic-7 sealed result; the ViewModel combines the DB stream with an `isRefreshing` flag (topic 6); the screen renders `Ready(posts, isOffline)` with a banner from the state catalog (topic 1); the schema ships with the topic-12 migration test.

The seam: the refresh failure while rows exist is a `Success` at the repository and a banner at the screen. Teams that skip this seam end up with a full-screen error over perfectly good cached data -- the exact regression the state catalog's offline entries exist to prevent.

### 20.3 Checkout flow

Composes topics 1, 5, 7, 9, and 10. Multi-step checkout state is one `CheckoutUiState` machine (topic 1); parallel pricing and reservation calls run under `supervisorScope` with an outcome type (topic 5); transport errors map at the repository (topic 7); the payment gateway client is a thin module binding with explicit timeouts (topic 9); step routes are typed objects and the draft cart survives process death in `SavedStateHandle` (topic 10).

The seam: retry after a partial failure. `supervisorScope` reports per-branch outcomes, so the retry must be branch-scoped and idempotent (R-AND-42) -- a naive "run everything again" double-reserves inventory. The state machine encodes which branches succeeded, and the retry callback consumes that, not a blanket `submit()`.

### 20.4 Deep-linked order detail

Composes topics 10, 7, and 8. The route is typed and read through `SavedStateHandle` (topic 10); the detail repository serves the read from the topic-8 cache so a cold deep link renders instantly from disk; the occasional network refresh maps failures through the topic-7 result; a bad id degrades to the `NotFound` modeled state.

The seam: notification and browser links bypass every in-app guard, so the one validation gate from topic 10 is the only thing standing between a crafted URI and a query with attacker-chosen input. Validation, logging (redacted, R-AND-41), and graceful degradation all live in that gate -- not scattered across the screen.

### 20.5 Settings and preferences

Composes topics 2, 9, and 12. Preference rows are stateless leaves toggled by callbacks (topic 2); the settings repository is bound in a thin module with the DataStore or Room backend swapped at the binding (topic 9); the schema that stores structured settings gets a forward-only migration with a test (topic 12).

The seam: defaults. A settings store read before first write must produce the same defaults the UI previews show; the default lives in the repository (topic 9's injected factory) so previews, tests, and production construct the same `Settings.defaults`, not three divergent copies (LAW-03).

### 20.6 Feature release preparation

Composes topics 11, 12, and the gates. UI tests run on the release variant with R8 enabled; schema migrations run against the shipped database on a real device; the performance gate measures startup and frame health on a low-end device with the methods from `../checklists/android-gate-checklists.md` section 9.

The seam: debug-only behavior. A feature that works in debug and breaks in release usually relied on `allowMainThreadQueries()`, unminified reflection, or a missing keep rule -- each of which the release gate catches only if the variant is exercised before the rollout, not after.
## 21. Anti-pattern quick reference

The table compresses every BAD shape in this file into one line, with the topic that carries the full pair and the rule that the correction satisfies. Use it as a scan during review; paste the topic, not the row.

| BAD shape (as it appears in a diff) | One-line correction | Topic | Rule |
| --- | --- | --- | --- |
| `var isLoading` plus `var hasError` on a ViewModel | One sealed `UiState` with variants per shape | 1 | R-AND-02, R-AND-13 |
| `catch (e: Exception) { hasError = true }` in a ViewModel | Repository returns a result; reason becomes state | 1, 7 | R-AND-29 |
| Composable calls `viewModel()` and takes no parameters | Stateless leaf plus one stateful slot | 2 | R-AND-11, R-AND-14 |
| `remember { items.sorted()... }` with no key | `remember(items)` or move to the ViewModel | 3 | R-AND-15 |
| `derivedStateOf` around a plain parameter | Delete it; or use it to project State reads | 3 | R-AND-57 |
| `sensorManager.registerListener(...)` in the composition body | `DisposableEffect` with `onDispose` unregister | 4 | R-AND-17 |
| `LaunchedEffect(Unit)` calling a captured lambda | `rememberUpdatedState` for the callback | 4 | R-AND-17 |
| `GlobalScope.launch` anywhere | Owned scope: `viewModelScope`, app scope, or WorkManager | 5 | R-AND-23 |
| Two `async` children whose failure should not cancel each other | `supervisorScope` plus per-branch outcome types | 5 | R-AND-27 |
| `runCatching` inside a suspend function | Rethrow `CancellationException`, or avoid it | 5, 7 | R-AND-27 |
| Three `stateIn` flows the UI stitches together | One `combine` ending in one `stateIn` | 6 | R-AND-25, R-AND-31 |
| `WhileSubscribed()` with no grace period | `WhileSubscribed(5_000)` | 6 | R-AND-31 |
| `e.message` shown to the user | Map `ErrorReason` to copy in one place | 7 | R-AND-29, R-AND-41 |
| Retrofit interface injected into a ViewModel | Repository owns the API; DTOs stop at the data layer | 7 | R-AND-34, R-AND-37 |
| ViewModel writes to the DAO | The repository owns reads and writes; screens observe | 8 | R-AND-07 |
| Refresh on every screen entry, unprotected | TTL plus a `Mutex` for single-flight refresh | 8 | R-AND-42 |
| Full-screen error over cached rows | Stale data plus an offline banner | 8 | R-AND-39 |
| One `@Module` with every `@Provides` in the app | Thin per-layer modules; `@Binds` for interface to impl | 9 | R-AND-46 |
| `OkHttpClient` with default timeouts | Explicit connect, read, and write deadlines | 9 | R-AND-28 |
| `ServiceLocator` or `application as MyApp` casts | Constructor injection through the verified graph | 9 | R-AND-43, R-AND-48 |
| `navigate("order/${id}")` and `getString("id")` | Typed route objects and `SavedStateHandle` | 10 | R-AND-09 |
| `?: 0L` invented from a route argument | Parse once, typed; model `NotFound` instead | 10 | R-AND-09, R-AND-22 |
| Deep-link intent filter with no validation gate | One handler validates before navigating | 10 | R-AND-22 |
| `Thread.sleep` in a UI test | `waitForIdle`, `mainClock`, semantics matchers | 11 | R-AND-51 |
| `onNodeWithText("Total: 12.50")` | Match on tags, roles, or content descriptions | 11 | R-AND-18, R-AND-51 |
| `allowMainThreadQueries()` | Suspend and Flow DAO signatures; fix the callers | 12 | R-AND-38 |
| `fallbackToDestructiveMigration()` | Forward-only `Migration` list plus schema tests | 12 | R-AND-38 |
| `SELECT *` with no WHERE or LIMIT | Bounded queries and indexes that match them | 12 | R-AND-57 |

Reading the table: the "one-line correction" is the summary, not the fix. The fix is the GOOD block of the named topic, and the edge cases section of that topic is where justified deviations live. If a diff matches a BAD shape and the author believes the correction does not apply, the PR states which edge case covers it -- the same protocol as section 3.3.
## 22. Summary

- Twelve topics, one decision each, all shown as a broken-versus-corrected pair with the failure named where it happens in the code.
- The annotation contract: `// PROBLEM:` names a consequence; `// WHY:` names the rule, law, or failure prevented. A cited topic always has the same six-part shape, so review comments stay short and checkable.
- The corrected blocks are minimal by design: a review that cites a topic must be able to defend each diff line, so no snippet adds unrelated improvements.
- Edge cases are the licensed deviation space. If a situation is on the list, apply the adjustment and record it; if it is not, propose the new edge case through the rule catalog process with the PR that hit the gap.
- Topics compose. The cross-topic combinations in section 20 and the pair index in section 16 exist because real tickets touch several patterns at once, and the defects that survive review usually live in the seam between them.

The relationship to the rest of the skill, in one line each:

- `../laws/android-architecture-laws.md` says why the corrected shape is non-negotiable.
- `../rules/android-rule-catalog.md` says what to check and how to verify it.
- `../workflows/android-feature-workflows.md` says in what order to apply the shapes while building a feature.
- `../checklists/android-gate-checklists.md` says what evidence proves the shape landed.
- `../faq/android-faq.md` answers the short questions and the troubleshooting paths this file demonstrates at length.
- `../references/android-compose-ui-states.md` catalogs the full set of UI states that topics 1, 6, and 8 model in miniature.
- `../sources/android-library-repos.md` carries the version facts these snippets assume.
### 22.1 Copy-ready citation formats

For PR comments and gate evidence, use one of these two forms verbatim, swapping the topic number and rule IDs:

```text
Review comment:
  See examples/annotated-kotlin-examples.md topic 7 (R-AND-29, R-AND-27).
  Map HttpException to the shared ErrorReason at the repository and rethrow
  CancellationException; the corrected block there is the shape to match.

Gate evidence line:
  Networking gate N-05 -- PASS.
  Evidence: error mapping matches examples topic 7; ApiErrorParser contract
  test green in CI (R-AND-52). PR #481, file src/main/.../ApiErrorParser.kt.
```

The first form keeps the discussion anchored to a pair instead of restating it; the second form is what the evidence column of a gate checklist in `../checklists/android-gate-checklists.md` expects when an item names a topic.

End of the examples layer.

# Android FAQ (Collestro Android)

Collestro Android -- FAQ layer. One hundred thirty-two numbered questions in nine groups, each answered concretely in six to fourteen lines, with code where the answer is a shape and step lists where the answer is a procedure. This file answers the short questions; the laws in `../laws/android-architecture-laws.md` carry the reasons, the rules in `../rules/android-rule-catalog.md` carry the checkable contracts, and the gates in `../checklists/android-gate-checklists.md` carry the evidence format.

## Table of contents

- [1. How to use this FAQ](#1-how-to-use-this-faq)
- [2. Architecture (Q1-Q11)](#2-architecture-q1-q11)
- [3. Compose (Q12-Q26)](#3-compose-q12-q26)
- [4. Coroutines and Flow (Q27-Q37)](#4-coroutines-and-flow-q27-q37)
- [5. Networking (Q38-Q46)](#5-networking-q38-q46)
- [6. Testing (Q47-Q57)](#6-testing-q47-q57)
- [7. Performance (Q58-Q66)](#7-performance-q58-q66)
- [8. Security (Q67-Q73)](#8-security-q67-q73)
- [9. Tooling and build (Q74-Q81)](#9-tooling-and-build-q74-q81)
- [10. Troubleshooting (Q82-Q132)](#10-troubleshooting-q82-q132)
- [11. Where to go next](#11-where-to-go-next)
- [12. Quick reference: symptom to starting point](#12-quick-reference-symptom-to-starting-point)

## 1. How to use this FAQ

- **In review:** paste the question link ("see Q28") instead of restating the answer; each answer cites its rule and, where one exists, the annotated topic that demonstrates it.
- **In gates:** when a gate item fails, section 19 of `../checklists/android-gate-checklists.md` maps the item to a diagnostic entry here; fix the failure using the steps in that answer.
- **In onboarding:** the groups read in dependency order -- architecture, then Compose, then concurrency -- so a new engineer can read the file top to bottom in one sitting.
- Answers are deliberately short. Where a question needs a full annotated pair, the answer names the topic in `../examples/annotated-kotlin-examples.md` instead of duplicating it.

## 2. Architecture (Q1-Q11)

### Q1. What belongs in the domain layer?
Entities, value types, pure business rules, and the interfaces data sources implement. The domain must compile on the JVM with no Android imports: no `Context`, no framework classes, no driver types.

```kotlin
// :core:domain -- pure Kotlin module
interface ArticleRepository {
    fun observeSaved(): Flow<List<Article>>
    suspend fun refresh(): LoadResult<Unit>   // domain-owned result type
}

class ValidateCartUseCase(private val pricing: PricingPolicy) {
    operator fun invoke(cart: Cart): CartCheck = pricing.validate(cart)
}
```

If a class needs `Context`, a database driver, or an HTTP client type, it does not belong here. The test is mechanical: `./gradlew :core:domain:build` passes with no Android on the classpath (R-AND-01, R-AND-03). A domain that passes is testable in milliseconds and reviewable by anyone on the team.

### Q2. Do I need a use case class for every screen?
No. A use case is justified when business logic is shared between screens, when it orchestrates several repositories, or when it holds a rule with its own tests. A screen that reads one repository flow and maps it into state calls the repository directly.

```kotlin
// Forwarding-only "use case" -- delete it
class GetArticlesUseCase(private val repo: ArticleRepository) {
    operator fun invoke() = repo.observeFeed("home")   // adds a layer, adds no decision
}
```

The smell is the pass-through: a class whose only content is forwarding adds a layer without adding a decision (R-AND-08). Start without use cases and extract when a rule appears twice or grows tests of its own; extraction is cheap, deletion of a dead layer is annoying.

### Q3. How do I pick module boundaries?
By change frequency and ownership first, by layer second. A module is a unit that changes together and could be owned by one team: a feature, a core capability (network, design system), or a platform binding. Layers exist inside each module when the module is big enough to matter.

Practical thresholds, aligned with workflow 8 in `../workflows/android-feature-workflows.md`: extract when build times of the single module hurt parallel work, when two teams edit the same directory weekly, or when a feature must ship independently. Do not extract for one class, for aesthetics, or to make a diagram nicer (LAW-13). Every module costs build configuration, graph wiring, and API surface discipline -- extract when those costs buy real isolation.

### Q4. Where does navigation logic live?
Route definitions belong to the feature that owns the destination; graph assembly belongs to one place (usually `:app` or a navigation core module). Screens receive callbacks and never hold a `NavController` below their slot composable.

```kotlin
composable<BookmarksRoute> { BookmarksRoute(onOpen = { id ->
    navController.navigate(ArticleRoute(articleId = id))   // typed route, one call site
}) }
```

ViewModel-triggered navigation rides a one-shot event consumed by the slot (R-AND-04, R-AND-09). The rule of thumb: the composable that knows how to navigate is the one the graph placed there, and nothing below it knows navigation exists.

### Q5. How do I share state between two screens?
Through the owner of that state -- almost always the repository. Two screens reading the same data observe the same repository flow; one screen's action changes the other's data by writing through the repository, and the stream propagates.

```kotlin
// Both screens observe one truth; neither holds a copy
val saved: StateFlow<List<Article>> = repo.observeSaved()
    .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())
```

Handoff of selection state goes through nav arguments or a shared ViewModel only when the screens are one flow (a wizard); otherwise it is over-sharing (LAW-03). Never mirror repository data into a global object so two screens "can both read it" -- that is two sources of truth wearing a shared name (R-AND-10).

### Q6. Should the ViewModel talk to the network directly?
No. The ViewModel talks to repositories and use cases; the Retrofit interface stays in the data layer. Direct network access from a ViewModel breaks three things at once: error mapping (transport exceptions surface in presentation code), testing (every ViewModel test now needs a web stack), and offline-first (the ViewModel starts making caching decisions it is not shaped to make).

```kotlin
// ViewModel sees domain results, never transport types
fun load() = viewModelScope.launch {
    _state.value = when (val r = repository.loadOrders()) {
        is LoadResult.Success -> OrdersUiState.Ready(r.value)
        is LoadResult.Failure -> OrdersUiState.Error(r.reason)
    }
}
```

The one-line version: ViewModels decide UI state from domain results; repositories decide where results come from (R-AND-34, R-AND-37). Topic 7 in the examples file shows the full boundary.

### Q7. A third-party library drags Android classes into the domain -- what do I do?

The domain's purity is enforced by the build, not by hope: `:core:domain` is a plain Kotlin module and the Gradle graph must not let an Android dependency onto its classpath. When a library's interface mentions `Context` or an Android annotation, the library does not belong in the domain; wrap it behind a domain-owned interface implemented in a data or platform module.

```kotlin
// :core:domain -- the port, no Android types anywhere
interface Clock {
    fun now(): Instant
}

// :core:platform -- the adapter, Android allowed here
class AndroidClock @Inject constructor(private val context: Context) : Clock {
    override fun now(): Instant = Instant.now()
}
```

If the wrapper feels like ceremony, remember the payoff: domain tests run in milliseconds on the JVM and the purity gate stays mechanical (R-AND-01, R-AND-03). Grep the module for `android.` imports in CI and fail the build on a hit.

### Q8. Where does business logic live when it needs the network?

In the repository -- not the use case, not the ViewModel. A rule that needs the network is a data-access policy: when to refresh, how to merge server truth with the cache, what to serve offline. That is repository territory (R-AND-07, R-AND-39); use cases stay pure orchestration over repository interfaces, and ViewModels translate results into UI state.

```kotlin
class ArticleRepositoryImpl(
    private val api: ArticleApi,
    private val dao: ArticleDao,
) : ArticleRepository {

    override fun observeFeed(section: String): Flow<List<Article>> =
        dao.observeBySection(section).map { rows -> rows.toDomain() }

    override suspend fun refresh(section: String): LoadResult<Unit> = try {
        dao.upsertAll(api.feed(section).articles.map { it.toEntity() })
        LoadResult.Success(Unit)
    } catch (e: IOException) {
        LoadResult.Failure(Reason.Offline(e))
    }
}
```

The placement test: if deleting the network still leaves the rule meaningful, the rule can sit in domain; if the rule is "when do we call the network", it belongs to the repository. Topic 8 in the examples file shows the full cache pattern.

### Q9. What goes into a feature module's public API?

Only what another module must type against: route definitions, DI wiring entry points, and the contract interfaces the app assembles. Everything below -- content composables, the ViewModel, data sources -- is implementation and stays hidden. Gradle's `api` versus `implementation` is the declaration of that promise; `implementation` is the default and the discipline.

```kotlin
// :feature:article/build.gradle.kts
dependencies {
    api(projects.core.designsystem)    // types other modules really see
    implementation(projects.core.data) // internal plumbing, hidden
    implementation(projects.core.domain)
}
```

The mechanical check is review of imports plus the dependency report: nothing outside the module should reach into `impl` packages (R-AND-06). Features never depend on features; shared behavior goes down to a core module or up to the app (LAW-13).

### Q10. Should the `:app` module contain any logic?

As little as possible: MainActivity, the DI graph root, navigation graph assembly, and application-level wiring such as WorkManager configuration and crash-reporting setup. The moment `:app` holds a business decision or a screen, the module boundaries are wrong, not the code -- move the code and fix the boundary.

```kotlin
// :app -- wiring only
@HiltAndroidApp
class CollestroApp : Application() {
    override fun onCreate() {
        super.onCreate()
        if (BuildConfig.DEBUG) StrictMode.enableDefaults()
        Timber.plant(DebugTree())
    }
}
```

Application subclasses are the classic junk drawer; review them with the same rule as any module (R-AND-46). If `:app` needs a test beyond a smoke launch, that is the smell that logic crossed the boundary on its way somewhere else.

### Q11. How should modules and packages be named?

Names encode the boundary: features are `:feature:<name>`, core capabilities are `:core:<capability>`, platform bindings live under `:core:platform` and `:core:designsystem`. Inside a module, package splits stay minimal: `api` and `impl` are the only splits a reviewer can rely on being real.

```text
:core:designsystem     -- tokens and components, no feature logic
:core:network          -- client, interceptors, DTO mapping
:core:database         -- Room, entities, migrations
:core:domain           -- interfaces, models, pure rules
:feature:article       -- slot, content composables, ViewModel
:feature:search
```

Names survive refactors while code moves, so pick names that describe ownership, not today's class list (R-AND-46). The test the naming has to pass: a reviewer can locate a rule from the import line alone.

## 3. Compose (Q12-Q26)

### Q12. `remember` or `rememberSaveable` -- which one do I use?

`remember` keeps a value across recompositions only; `rememberSaveable` keeps it across recompositions, configuration changes, and process death. The decision is LAW-04 in one line: would losing this value on process death lose user state? If yes, saveable; if the value is recomputable or re-derivable, plain remember.

```kotlin
// Recomputable across recreation -- plain remember
val scrollState = rememberScrollState()

// User state -- must survive process death
var draft by rememberSaveable { mutableStateOf("") }

// ViewModel-owned user state goes through SavedStateHandle instead
private val query = savedStateHandle.getStateFlow("query", "")
```

Saving is not caching: identifiers and small primitives go into saved state, heavy content is rehydrated from the source of truth after restore (LAW-04). `rememberSaveable` with a custom `Saver` is the extension point for non-primitive values.

### Q13. How do I model one-off events like navigation in Compose?

As functions the screen calls, not as state it observes. User-initiated commands (open detail, dismiss) are callbacks passed down; ViewModel-driven one-shots (a resolved deep link, an expired session) ride a channel-backed flow consumed exactly once inside an effect (R-AND-04).

```kotlin
// ViewModel side: one-shot delivery, no replay
private val _openArticle = Channel<ArticleId>(Channel.BUFFERED)
val openArticle = _openArticle.receiveAsFlow()

// Screen side: consume once, keyed to the flow's lifetime
LaunchedEffect(Unit) {
    viewModel.openArticle.collect { id -> onOpenArticle(id) }
}
```

Never model events as `StateFlow` booleans: "consumed" flags leak, refire on recomposition, and invite two writers (R-AND-04, R-AND-10). If the event must survive process death, it belongs in `SavedStateHandle`, not in a channel.

### Q14. When is a composable stateful, and how do I make it stateless?

A composable is stateful when it creates state nobody above it needs; it is stateless when all data and callbacks arrive as parameters. Screens own exactly one state object; everything below the slot is stateless and previewable in every modeled state (R-AND-11, R-AND-14).

```kotlin
// Stateful slot: the only owner of ArticleUiState
@Composable
fun ArticleRoute(vm: ArticleViewModel = hiltViewModel()) {
    val state by vm.uiState.collectAsStateWithLifecycle()
    ArticleScreen(state, onEvent = vm::onEvent)
}

// Stateless leaf: a pure function of its parameters
@Composable
fun ArticleBody(state: ArticleUiState.Ready, onOpen: (ArticleId) -> Unit) { ... }
```

The split is what makes previews cheap and tests possible: stateless leaves render from data with no ViewModel required (LAW-02, Topic 2 in the examples file). If a leaf creates a `remember`ed value the caller needs, hoist it up instead of wiring a back channel.

### Q15. Why does my composable recompose when nothing changed?

Almost always an unstable parameter: a `List`, a data class with a `var`, a lambda capturing an unstable value, or a model holding a `Context`. Compose skips a composable only when every parameter is stable and equal; one unstable parameter makes the whole subtree re-execute (LAW-11, R-AND-15).

```kotlin
// The classic offender and its fix: make the contract explicit
@Immutable
data class ArticleRow(
    val id: ArticleId,
    val title: String,
    val tags: List<String>,   // List is inferred unstable; @Immutable declares it safe
)
```

Fix the model, not the symptom: prefer immutable data classes, pass lambdas that do not capture unstable state, and read state in lambdas at the point of use (LAW-10). Enable Compose compiler metrics once, read the unstable-boundary list, and keep it in the PR description as review evidence.

### Q16. What keys do LazyColumn items need, and why?

A stable, unique key per item -- usually the domain id -- plus `contentType` for heterogeneous rows. Keys let Compose match items across moves and deletions so per-item state and animations track the right row; without them, position is the identity and everything below a deletion shifts.

```kotlin
LazyColumn {
    items(
        items = state.rows,
        key = { it.id },
        contentType = { it.type },
    ) { row ->
        when (row) {
            is FeedRow.Article -> ArticleItem(row)
            is FeedRow.Ad      -> AdItem(row)
        }
    }
}
```

Index-based keys are the bug factory: they break expand/collapse state, animate the wrong row, and produce wrong-item reuse reports in tests (R-AND-16). The key must be unique within the list and stable across refreshes -- never a position and never a hash of content.

### Q17. How do snackbars and dialogs fit the one-shot event pattern?

Their visible state is not one-shot data but a holder the screen owns: `SnackbarHostState` and dialog visibility are UI state, hoisted to the screen and passed down. What is one-shot is the message to show -- the ViewModel emits it once, and the screen routes it into the holder inside an effect (R-AND-04, R-AND-17).

```kotlin
val snackbarHostState = remember { SnackbarHostState() }

LaunchedEffect(Unit) {
    viewModel.messages.collect { msg ->
        snackbarHostState.showSnackbar(msg.text, msg.actionLabel)
    }
}

Scaffold(snackbarHost = { SnackbarHost(snackbarHostState) }) { padding -> ... }
```

The distinction: if the user can see and interact with it, it is state; if it happens once and disappears, it is an event routed into state at the last moment (Topic 4 in the examples file). Suspending `showSnackbar` inside the collector gives you message queueing for free.

### Q18. What is the right way to collect a Flow in a composable?

`collectAsStateWithLifecycle`, always: it collects while the lifecycle is at least STARTED and stops below it, so upstream work pauses when the screen hides and restarts on return (R-AND-12, R-AND-26). Plain `collectAsState` keeps collecting in the background, wasting work and keeping invisible screens alive.

```kotlin
val state by viewModel.uiState.collectAsStateWithLifecycle()

// Upstream side: the grace period keeps shared state alive across rotation
val feed: StateFlow<FeedUiState> = repo.observeFeed()
    .map { FeedUiState.Ready(it) as FeedUiState }
    .stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = FeedUiState.Loading,
    )
```

Pair the two halves: `WhileSubscribed` stops upstream when the last collector leaves; lifecycle-aware collection stops the collector when the screen hides (R-AND-31). Rotation then refetches nothing -- the gate's C-07 refetch-on-rotate failure is exactly one of these two halves missing.

### Q19. `LaunchedEffect`, `DisposableEffect`, or `SideEffect` -- which one?

`LaunchedEffect` runs a coroutine keyed to a value and cancels it on change or leave -- the default. `DisposableEffect` registers something that needs an explicit unregister (listeners, observers). `SideEffect` publishes composed state to non-Compose code after every successful composition (Topic 4, R-AND-17).

```kotlin
// Keyed coroutine effect: restart when the query changes
LaunchedEffect(query) { suggestions.refresh(query) }

// Register/unregister pair for the lifetime of this composition
DisposableEffect(lifecycleOwner) {
    val observer = LifecycleEventObserver { _, _ -> tracker.markVisible() }
    lifecycleOwner.lifecycle.addObserver(observer)
    onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
}
```

If you reach for `rememberUpdatedState` inside an effect, you usually wanted the key to be the value itself. Effects are keyed and lifecycle-scoped by rule; an effect that outlives its composable is a leak wearing a DSL (R-AND-17).

### Q20. How many previews does a screen need?

One per modeled state -- loading, ready, error, empty -- plus the states the checklist marks critical (R-AND-19, LAW-12). Previews are the fastest design review available and the cheapest regression net: a state that cannot be previewed is a state nobody can verify without launching the app.

```kotlin
@Preview(name = "ready", showBackground = true)
@Composable
private fun Ready() = ArticleScreen(ArticleUiState.Ready(sampleArticles))

@Preview(name = "error")
@Composable
private fun Error() = ArticleScreen(ArticleUiState.Error(Reason.Offline))

@Preview(name = "empty 1.3x", fontScale = 1.3f)
@Composable
private fun Empty() = ArticleScreen(ArticleUiState.Empty)
```

Previews render stateless screens only -- one more reason screens stay stateless (Q14). Screenshot tests pin the same states in CI, so the preview list and the screenshot list should be generated from the same modeled-state enum (R-AND-53).

### Q21. How do I structure a screen into slot, content, and leaves?

The slot composable owns ViewModel collection and callback routing; content composables take `UiState` and event callbacks; leaves take primitives and single-purpose lambdas. State is hoisted to the lowest owner that needs it and no further -- leaves never hold state a caller needs (LAW-02, R-AND-14).

```kotlin
@Composable
fun ArticleRoute(vm: ArticleViewModel = hiltViewModel())              // slot

@Composable
fun ArticleScreen(state: ArticleUiState, onEvent: (ArticleEvent) -> Unit)  // content

@Composable
fun ArticleRow(title: String, saved: Boolean, onToggle: () -> Unit)   // leaf
```

The test is mechanical: can every layer below the slot render in a Preview without a ViewModel? Can the leaf be tested with semantics alone (R-AND-51)? If a composable needs the ViewModel to render, it is a slot wearing a leaf's clothes.

### Q22. How do I intercept and handle the back gesture?

`BackHandler` with an `enabled` flag that mirrors whether the custom behavior is active, and no interception at all when default behavior is right. Intercepting back to trap the user is a UX bug, not a feature; every interception must be reversible -- the user can always back out of the state they entered (R-AND-21).

```kotlin
var selection by rememberSaveable { mutableStateOf(false) }

BackHandler(enabled = selection) {
    selection = false   // first back clears selection, second back leaves the screen
}
```

On API 33+ the gesture is predictive: the system animates the screen away during the swipe, so an always-on `BackHandler` kills the animation and the affordance (LAW-14). Test back behavior with the system gesture on a device, not only through the navigation API.

### Q23. When do I actually need `derivedStateOf`?

When you compute a low-cardinality value from high-frequency state: a boolean from scroll position, a header-visibility flag from offset. Without it, every scroll frame recomposes everything reading the calculation; with it, recomposition happens only when the derived value itself changes (Topic 3, LAW-10).

```kotlin
val listState = rememberLazyListState()

val showFab by remember {
    derivedStateOf { listState.firstVisibleItemIndex > 0 }
}
```

The inverse rule matters more: plain arithmetic in place (`state.foo > 0`) is cheaper than wrapping, and `remember { expensive(state) }` recalculates on every recomposition. Reach for `derivedStateOf` when the source changes per frame and the result rarely does.

### Q24. How do I type navigation routes without leaking the graph?

Each feature defines its route class -- a serializable argument holder -- next to its destination; graph assembly in `:app` or the nav core maps routes to composables. Screens navigate by calling callbacks that the slot turns into controller calls; nothing below the slot holds a `NavController` (R-AND-09, Topic 10).

```kotlin
@Serializable
data class ArticleRoute(val articleId: ArticleId)

// Feature-internal destination, navigation-free signature
@Composable
fun ArticleScreen(articleId: ArticleId, onBack: () -> Unit) { ... }

// Graph assembly: the one place that knows both sides
composable<ArticleRoute> { entry ->
    val args = entry.toRoute<ArticleRoute>()
    ArticleScreen(args.articleId, onBack = navController::popBackStack)
}
```

Navigation-derived state -- the current entry's arguments -- reaches the ViewModel through `SavedStateHandle`, never by reading the controller inside the screen (R-AND-09). That keeps the screen testable and makes the route the single contract between feature and graph.

### Q25. What does accessibility require in Compose?

Every interactive element carries semantics: a role, a label that survives translation, and a state description when toggled or selected. Touch targets stay at least 48 dp, text scales at fontScale 1.3 without truncation, and TalkBack order matches visual order (LAW-15, R-AND-18).

```kotlin
Row(
    modifier = Modifier
        .toggleable(
            value = saved,
            role = Role.Checkbox,
            onValueChange = { onToggle() },
        )
        .semantics { contentDescription = rowLabel },
) { ... }
```

The discipline pays twice: semantics are also the API Compose tests match on, so the same labels drive accessibility and the UI tests (R-AND-51). A screen that fails a TalkBack pass fails the gate -- semantics are a correctness item, not polish.

### Q26. When should a screen not be Compose?

New screens are Compose by rule (R-AND-20); the honest exceptions are thin embeds where the platform owns the surface: Maps views, WebView content, CameraX previews, widgets. Interop costs state-bridge complexity; take it when the embedded surface is the feature, not when Compose merely lacks a widget.

```kotlin
AndroidView(
    factory = { context -> MapView(context).also { it.onCreate(null) } },
    update = { map -> map.moveCamera(cameraUpdate) },
    modifier = Modifier.fillMaxSize(),
)
```

For XML-to-Compose migration, follow workflow 4 in `../workflows/android-feature-workflows.md`: interop shell first, state parity second, screenshot comparison third, legacy path deletion last. Never half-migrate -- a screen with two sources of truth fails LAW-03 in both directions.

## 4. Coroutines and Flow (Q27-Q37)

### Q27. `launch` or `async` -- which one in a ViewModel?

`launch` for fire-and-report work whose result lands in state; `async` when two calls should run in parallel and join into one result. Both belong inside `viewModelScope` or another owned scope -- never `GlobalScope` (R-AND-23, LAW-07). The scope decides the lifetime; the builder decides only the shape of the result.

```kotlin
fun load(articleId: ArticleId) = viewModelScope.launch {
    _state.value = ArticleUiState.Loading
    coroutineScope {
        val details = async { repo.details(articleId) }
        val related = async { repo.related(articleId) }
        _state.value = ArticleUiState.Ready(details.await(), related.await())
    }
}
```

Fail-fast comes free: one child failing cancels the scope and the sibling, and the failure rethrows at the join. Wrap in `supervisorScope` only when partial success is the actual requirement, and then make each child own its own error (Q37).

### Q28. What does `SharingStarted.WhileSubscribed(5_000)` do exactly?

It starts the upstream when the first collector arrives, stops it five seconds after the last collector leaves, and replays the current value to a collector that returns inside the window. The five-second grace absorbs rotation and brief navigation without a refetch; it is a reconnection window, not a cache TTL (R-AND-31).

```kotlin
val state: StateFlow<FeedUiState> = repo.observeFeed()
    .map { rows -> FeedUiState.Ready(rows) as FeedUiState }
    .stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = FeedUiState.Loading,
    )
```

Choose the policy by symptom: refetch on rotation means the window is too small or collection is not lifecycle-aware (Q18); data going stale while invisible means some other component holds the upstream open. `Eagerly` and `Lazily` are for app-scoped streams, not screen state.

### Q29. `StateFlow` or `SharedFlow` -- which one for which job?

`StateFlow` when there is always a current value and a new collector needs the latest one: UI state, selection, flags, connectivity. `SharedFlow` when events happen and replay is a policy decision: toast queues, navigation commands, session-expiry notifications (R-AND-25). The pair maps onto the two halves of state management -- state is queried, events are received.

```kotlin
val uiState: StateFlow<ProfileUiState>          // always has a value
    get() = _uiState.asStateFlow()

val messages: SharedFlow<Message> = MutableSharedFlow(
    replay = 0,                                  // events: no replay
    extraBufferCapacity = 8,                     // drop-none policy, see R-AND-30
)
```

If you find yourself modeling "no value yet" with a nullable `StateFlow`, you wanted a sealed `UiState` with an explicit initial state instead (R-AND-13). A `SharedFlow` with `replay = 1` that only ever holds the latest state is a `StateFlow` with extra steps.

### Q30. A cold Flow refetches per collector -- how do I share it?

`shareIn` with a scope that outlives any screen (an application-scoped `CoroutineScope`), `WhileSubscribed` and a grace period, and `replay = 1` so a returning screen sees the last value. The upstream runs once while anyone listens; when nobody listens, nothing runs (R-AND-31).

```kotlin
class PriceRepository(
    private val api: PriceApi,
    private val appScope: CoroutineScope,
) {
    val prices: Flow<List<Price>> = api.pollPrices()
        .map { it.toDomain() }
        .shareIn(
            scope = appScope,
            started = SharingStarted.WhileSubscribed(5_000),
            replay = 1,
        )
}
```

Sharing fixes who runs the work, not how much each emission costs -- high-frequency streams still get `debounce` or `conflate` downstream (R-AND-30). Never `shareIn` a screen-scoped flow: the scope must own a lifetime at least as long as the sharing policy promises.

### Q31. Where am I allowed to block, and how do I wrap a blocking API?

Nowhere on the main thread -- LAW-09 is absolute, even for a read that "takes 10 ms". Wrap legacy blocking calls exactly once at the boundary, switch to `Dispatchers.IO`, and expose a suspend function so callers stay structured and cancellable (R-AND-32).

```kotlin
// The wrapper is the only place that knows the call blocks
suspend fun readRemoteConfig(): Config = withContext(Dispatchers.IO) {
    withTimeout(5_000) {                        // legacy blockers rarely have one (R-AND-28)
        legacySdk.blockingRead()
    }
}
```

The wrapper is also where deadlines and exception mapping belong, because the legacy API has neither. `runBlocking` in Android production code is an ANR with extra steps; it belongs to tests and `main()` only.

### Q32. How do I combine several flows into one screen state?

`combine` for a fixed set of flows that all contribute to one state; `zip` only when emissions pair one-to-one; `flatMapLatest` when the latest of one flow drives a sub-stream. Map the combined result into a sealed `UiState` so the screen never renders half-wired data (Topic 6, R-AND-13).

```kotlin
val uiState: StateFlow<ArticleUiState> = combine(
    repo.observeArticle(id),
    repo.observeSaved(),
    session.observeUser(),
) { article, saved, user ->
    ArticleUiState.Ready(
        article = article,
        isSaved = article.id in saved,
        canEdit = user.canEdit,
    )
}.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), ArticleUiState.Loading)
```

`combine` emits only after every source has emitted, so a source that never emits hangs the screen in Loading -- that is the diagnosis for most "stuck on spinner" bugs (Topic 6 in the examples file). Give every source an initial value or bind a timeout to the combine.

### Q33. My coroutine kept running after the screen died -- why?

Because its scope outlived the screen and nothing cancelled it: `GlobalScope`, a scope captured in a singleton, or a `Job` stored and never cancelled. Scopes live longer than screens by design -- which is exactly why screens must not create or capture them (R-AND-23, LAW-05, Topic 5).

```kotlin
// Wrong: screen work in an unowned scope
GlobalScope.launch { repo.sync() }

// Right: screen work dies with the screen
viewModelScope.launch { repo.sync() }

// Work that must survive the screen: app-scoped repository or WorkManager (LAW-07)
```

The decision rule: work that must survive the screen moves up to an app-scoped owner; work that must not survives nothing. Owned scopes document their lifetime in their name -- `applicationScope`, `sessionScope` -- and their owner is responsible for cancelling them.

### Q34. How do I test a Flow that depends on real time?

Inject dispatchers and a clock (R-AND-47), then run the test under `runTest` so `delay()` executes in virtual time and the test finishes instantly. Turbine-style collectors assert emissions in order without sleeps; a test with `Thread.sleep` is a flake on probation (R-AND-50).

```kotlin
@Test
fun `debounce keeps only the settled query`() = runTest(testDispatcher) {
    val queries = MutableStateFlow("")
    val collected = mutableListOf<String>()
    backgroundScope.launch { queries.debounce(300).collect { collected += it } }

    queries.value = "co"
    advanceTimeBy(200)
    queries.value = "cor"
    advanceUntilIdle()

    assertEquals(listOf("cor"), collected)
}
```

Virtual time removes the sleep-and-pray pattern entirely: `advanceTimeBy` and `advanceUntilIdle` are the only clocks tests need (R-AND-50). Real-time flows -- countdowns, tickers -- test the same way through the injected clock rather than through wall-clock assumptions.

### Q35. What do I do with `CancellationException`?

Rethrow it, always. Cancellation is how scopes unwind; swallowing it leaves a zombie coroutine holding resources and reporting success up the chain (R-AND-27, LAW-08). Catch the exceptions you can act on -- `IOException`, domain exceptions -- and rethrow cancellation first when the catch must be broad.

```kotlin
try {
    val result = repo.refresh()
    _state.value = ProfileUiState.Ready(result)
} catch (e: CancellationException) {
    throw e                                   // never swallow (R-AND-27)
} catch (e: IOException) {
    _state.value = ProfileUiState.Error(Reason.Offline(e))
}
```

The same rule applies in `finally` blocks: either the calls there are cancellable, or the block runs deliberately under `NonCancellable`. A unit test that asserts the coroutine actually ends on cancel is the cheapest regression net for this bug class.

### Q36. How do I debounce or throttle user input?

Debounce text queries; `conflate` or sample high-frequency streams (location, progress) whose consumers only need the latest value; add `distinctUntilChanged` only when identity actually matters. All three live on the flow side, which keeps producers dumb and testable (R-AND-30).

```kotlin
val results: Flow<List<Hit>> = queryFlow
    .debounce(300)
    .distinctUntilChanged()
    .flatMapLatest { query -> repo.search(query) }
```

`debounce` alone emits the trailing edge only; "react immediately, then settle" needs the leading emission modeled explicitly, not stacked operators. Every debounce is a deadline in disguise -- pair it with a timeout so a slow repository cannot hide behind it (R-AND-28).

### Q37. How do I run calls in parallel and fail fast -- or deliberately not?

`coroutineScope` with `async` fails fast: the first failure cancels siblings and rethrows at the join. `supervisorScope` collects every failure when partial success is the real requirement -- but then each child must handle its own error, or you lose it (LAW-07, LAW-08).

```kotlin
// Fail fast: one failure cancels the rest
suspend fun loadDashboard(): Dashboard = coroutineScope {
    val profile = async { repo.profile() }
    val orders = async { repo.orders() }
    Dashboard(profile.await(), orders.await())
}

// Partial success: children own their errors
suspend fun loadWidgets(): List<Widget> = supervisorScope {
    listOf(async { runCatching { repo.widgetA() } },
           async { runCatching { repo.widgetB() } }).awaitAll()
}
```

Choosing between the two is a product decision, not a technical one -- document it at the call site. Never use `async` for sequencing: sequential suspend calls in one coroutine are simpler, cheaper, and cancel correctly.

## 5. Networking (Q38-Q46)

### Q38. What timeouts do I set, and where?

On the shared OkHttp client at construction: connect, read, write, and -- the one people forget -- `callTimeout`, which bounds the whole exchange including redirects and retries (R-AND-28, R-AND-33). One client per configuration; a variant that needs different knobs derives from the base with `newBuilder()`.

```kotlin
val baseClient = OkHttpClient.Builder()
    .connectTimeout(10, TimeUnit.SECONDS)
    .readTimeout(30, TimeUnit.SECONDS)
    .writeTimeout(30, TimeUnit.SECONDS)
    .callTimeout(60, TimeUnit.SECONDS)   // bounds the entire exchange
    .build()
```

Per-request tuning needs a reason recorded at the call site; the base client's values are the contract (R-AND-28). A missing `callTimeout` surfaces later as a request that hangs forever behind a stalled proxy -- the worst kind, because nothing throws.

### Q39. How do I refresh auth tokens without races?

Centralize refresh in one OkHttp `Authenticator`, guard it with a mutex so parallel 401s trigger exactly one refresh, and re-read the token inside the lock -- someone may have refreshed while this request waited. Refresh failure surfaces as one domain-level session-expired event, not as per-call errors (R-AND-35).

```kotlin
class TokenAuthenticator(
    private val store: TokenStore,
    private val refresh: suspend () -> Token?,
    private val onExpired: () -> Unit,
) : Authenticator {
    private val mutex = Mutex()

    override fun authenticate(route: Route?, response: Response): Request? {
        if (responseCount(response) >= 2) return null
        return runBlocking { mutex.withLock {
            val current = store.token()                  // re-read inside the lock
            if (current != store.staleToken(response)) signed(response.request, current)
            else refresh()?.let { signed(response.request, it) } ?: run { onExpired(); null }
        } }
    }
}
```

The single-flight is the whole point: N parallel 401s must produce one refresh call, or the refresh endpoint becomes a stampede (R-AND-35). Test the race by launching N parallel unauthorized calls against a fake server and asserting exactly one refresh happened.

### Q40. How do I map Retrofit errors into domain results?

At one boundary: the repository catches transport exceptions and maps HTTP codes into a sealed result, so ViewModels see domain reasons only (R-AND-29, R-AND-34). The three cases that bite are error-body parsing, empty-body successes, and exceptions that are neither `IOException` nor `HttpException`.

```kotlin
override suspend fun refresh(): LoadResult<Unit> = try {
    val dto = api.orders()                     // suspend call, throws on transport errors
    dao.replace(dto.map { it.toEntity() })
    LoadResult.Success(Unit)
} catch (e: HttpException) {
    LoadResult.Failure(e.code().toReason())    // 401 vs 404 vs 5xx have different reasons
} catch (e: IOException) {
    LoadResult.Failure(Reason.Offline(e))
}
```

Exceptions map at exactly one layer; a try/catch in a ViewModel is a boundary violation and a review finding (R-AND-29). Topic 7 in the examples file shows the full mapping including the empty-body-200 trap.

### Q41. What goes into a DTO, and how does it reach the UI?

The DTO mirrors the wire exactly: nullable where the server can be null, annotations where the wire is odd, defaults where fields are optional -- and nothing else. Mapping DTO-to-entity happens in the data layer; the UI sees domain models only (R-AND-37).

```kotlin
// Wire shape: mirrors the server contract
@Json(name = "display_name") val displayName: String? = null,
@Json(name = "published_at") val publishedAt: Instant? = null,

// Domain shape: invariants enforced, optionality decided
data class Article(val id: ArticleId, val title: NonEmptyString)

fun ArticleDto.toEntity() = ArticleEntity(id, displayName.orEmpty())
```

DTOs never cross into the UI; that single rule kills the "the API changed and six screens broke" class of incident (R-AND-37). Serialization is contract-tested so wire drift fails CI before it fails users (R-AND-52).

### Q42. How do I make a repository offline-first?

Reads come from the local store (Room or DataStore) exposed as Flow; the network is a refresher that writes into the store, never a direct source for the UI (R-AND-07, R-AND-39). The screen renders the cache immediately and reflects refresh status as a state, never as blocking.

```kotlin
override fun observeFeed(): Flow<List<Article>> =
    dao.observeFeed().map { rows -> rows.toDomain() }

override suspend fun refresh(): LoadResult<Unit> = try {
    dao.upsertAll(api.feed().map { it.toEntity() })
    LoadResult.Success(Unit)
} catch (e: IOException) {
    LoadResult.Failure(Reason.Offline(e))      // the cache still renders
}
```

The payoff shows in three places: airplane mode renders the last state with an offline banner, refreshes never blank the screen, and tests need no web stack (Topic 8 in the examples file). Writes follow the same spine: local first, sync as background work.

### Q43. When do I retry, and what makes a retry safe?

Retry only idempotent requests, only a bounded number of times, only with backoff, and only for errors where retrying can change the outcome -- timeouts and 5xx, never 4xx (R-AND-42). A POST that can create duplicates needs an idempotency key before any retry logic touches it.

```kotlin
suspend fun <T> retrying(
    times: Int = 2,
    initialDelay: Duration = 500.milliseconds,
    block: suspend () -> T,
): T {
    var backoff = initialDelay
    repeat(times) {
        try { return block() }
        catch (e: IOException) { /* only transport-class failures retry */ }
        delay(backoff); backoff *= 2
    }
    return block()
}
```

Bounded and recorded: the retry count, the delay base, and the eligible error set are constants in one place, not per-call folklore (R-AND-42). The gate's C-10 item fails retries on non-idempotent POSTs without a key -- that is the stampede class Q39's single-flight prevents at the auth layer.

### Q44. How do I pin TLS certificates?

Pin the SPKI hashes of the leaf key plus at least one backup key, configured on the shared client, following layer 5 of `../workflows/android-security-and-build-hardening.md`. Pinning without a backup key and an expiry plan turns a routine CA rotation into an outage for every pinned user (R-AND-36).

```kotlin
val pinner = CertificatePinner.Builder()
    .add("api.collestro.example", "sha256/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=")
    .add("api.collestro.example", "sha256/BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB=")
    .build()

val client = baseClient.newBuilder().certificatePinner(pinner).build()
```

Pin your domains only, never public CDNs, and scope pins per-domain rather than on the whole client. The rotation runbook ships the backup pin in one release, rotates the server certificate, and removes the old pin two releases later -- the workflow documents the sequence.

### Q45. How do I debug network traffic without shipping the debug tooling?

A debug-only logging interceptor with redaction, plus a debug-only inspection library wired through build types -- never shipped. Release logging stays off by default and verbose levels are stripped at build time (R-AND-41, R-AND-33).

```kotlin
val client = if (BuildConfig.DEBUG) {
    base.newBuilder()
        .addInterceptor(
            HttpLoggingInterceptor { msg -> debugLog.tag("HTTP").d(msg) }
                .apply { level = Level.BODY; redactHeader("Authorization") }
        )
        .build()
} else base
```

Redaction is not optional: bodies carry tokens and PII, and a BODY-level log without `redactHeader` is a finding in the security review (R-AND-41). Confirm on release: attempt an `http://` request and expect failure; check that no debug-level log calls survive in the artifact.

### Q46. How do I model pagination in the repository layer?

Keyset pagination: the network fetch writes into the store keyed by cursor, and the UI scrolls a LazyColumn over the combined flow. Reach for the Paging library when the list is the feature; keep a hand-rolled cursor otherwise -- the cursor, not the page number, is the part that must survive (R-AND-39).

```kotlin
data class Page<T>(val items: List<T>, val nextCursor: String?)

suspend fun feedPage(cursor: String?): Page<Article> {
    val dto = api.feed(cursor)
    dao.upsertAll(dto.items.map { it.toEntity() })
    return Page(dto.items.map { it.toDomain() }, dto.nextCursor)
}
```

Cursor, not index: indexes shift on insert and produce duplicated or skipped rows -- the classic double-load bug. Offset-style APIs get wrapped into cursors at the repository boundary so the UI never learns the server's paging dialect.

## 6. Testing (Q47-Q57)

### Q47. What is the test pyramid for an Android feature?

JVM unit tests for domain and repositories -- they run in microseconds, so there can be thousands. Above them, ViewModel tests with virtual time verify state machines; a thin band of Compose tests verifies semantics and user flow; screenshot tests pin visuals; instrumented tests verify wiring end to end. Instrumented tests are the most expensive per assertion, so they verify wiring, never logic (R-AND-49).

```text
domain + repository JVM tests          -- 70%+ of count, microseconds each
ViewModel tests (runTest + fakes)      -- the state machine, cancellation, virtual time
Compose tests (createComposeRule)      -- semantics, one flow per test
Screenshot tests (per modeled state)   -- visual regression, dark mode, 1.3x scale
Instrumented end-to-end                -- smoke: launch, sign in, one core journey
```

The ratio is enforced at review: a PR whose tests are all instrumented is slower and flakier for the same coverage (R-AND-49). The working sentence: if a JVM test could catch it, the instrumented test for it is waste.

### Q48. How do I test a ViewModel?

With fakes for repositories, an injected test dispatcher, and `runTest` virtual time; assert emissions as an ordered list via a Turbine-style collector (R-AND-50, R-AND-47). The ViewModel's contract is the timeline of its `StateFlow` -- test that, not its internals, and not its private helpers.

```kotlin
@Test
fun `loads, then reports offline on failure`() = runTest(testDispatcher) {
    repo.failNextRefreshWith(IOException())
    val vm = ArticleViewModel(repo, dispatchers = testDispatchers)

    vm.uiState.assertEmitsExactly(
        ArticleUiState.Loading,
        ArticleUiState.Error(Reason.Offline),
    )
}
```

Virtual time makes debounce, retry, and timeout paths testable without sleeps; fakes make failure injection one line (Topic 1's UiState pair shows the state machine under test). Constructor injection everywhere is what makes this shape possible -- no service locator, no field injection in tests (R-AND-43).

### Q49. How do I write a deterministic Compose test?

Match on semantics -- text, `contentDescription`, `testTag` -- never on coordinates and never with sleeps (R-AND-51). Step animations deterministically with `mainClock`, and wait with `waitUntil` against a semantic condition; a test that sleeps is a flake on probation, not a test.

```kotlin
@get:Rule
val rule = createComposeRule()

@Test
fun `renders saved badge when article is saved`() {
    rule.setContent { ArticleScreen(ArticleUiState.Ready(sampleArticles, saved = true)) }
    rule.onNodeWithText("Saved").assertIsDisplayed()
    rule.onNodeWithContentDescription("Toggle save").performClick()
    rule.mainClock.advanceTimeBy(500)          // deterministic animation stepping
    rule.onNodeWithText("Removed from saved").assertIsDisplayed()
}
```

Determinism comes from three disciplines: stateless screens render from data (Q14), animations step on `mainClock`, and every async task registers as an idling resource. A Compose test that passes locally and flakes in CI usually has an unregistered async task -- Q51's checklist catches it.

### Q50. What about the parts that genuinely need the platform?

Keep them at the edges: Room tests run instrumented against an in-memory database, permission flows get one instrumented scenario, and everything between stays on the JVM. Fakes implement domain interfaces; each platform adapter gets exactly one integration test rather than many (R-AND-47, R-AND-49).

```kotlin
@RunWith(AndroidJUnit4::class)
class ArticleDaoTest {
    private val db = Room.inMemoryDatabaseBuilder(
        ApplicationProvider.getApplicationContext(), AppDb::class.java
    ).build()

    @Test
    fun `upsert replaces row and flow re-emits`() = runTest {
        db.articleDao().upsert(entity(id = "a1", title = "First"))
        db.articleDao().upsert(entity(id = "a1", title = "Second"))
        assertEquals("Second", db.articleDao().observeBySection("home").first().first().title)
    }
}
```

The boundary rule keeps the pyramid stable: one instrumented adapter test per platform binding, many JVM tests above it. When an "integration" test needs the live network, it is testing the internet, not your code -- move it behind MockWebServer or delete it.

### Q51. Why do my instrumented tests flake in CI, and how do I fix them?

Because CI runs many emulators on shared, oversubscribed hosts: timing, animation, and synchronization differ from local machines, and tests that passed locally race there. The fixes, in order of leverage: disable animations, wait on semantics instead of sleeps, make test data deterministic, and quarantine-with-ticket anything still failing (R-AND-54).

1. Reproduce with the CI's emulator image and settings locally; a flake you cannot reproduce is still a flake.
2. Disable system animations and pin locale, density, and 24-hour clock in the test setup.
3. Replace every `Thread.sleep` with `waitUntil` on semantics or a registered idling resource.
4. Seed the database and fake the clock -- never assert on data the test did not create.
5. Serialize tests that share state; parallelize by emulator, not by test.
6. Quarantine repeats with a ticket naming failure mode and owner -- the sprint budget is fix or delete (R-AND-54).

Flaky tests are debt with interest: CI retry masks them, then multiplies them. The rule is brutal on purpose -- fixed within the sprint or deleted; an `@Ignore` without a ticket is a review finding.

### Q52. How do I test Room migrations?

With `MigrationTestHelper`: export schemas per version (the JSON files are committed), then run a migration test that creates the old schema, inserts representative rows, runs the migration, and validates the result. Forward-only migrations with tested paths are the rule; destructive fallback is a data-loss incident wearing a flag (R-AND-38).

```kotlin
@Test
fun `migrate 3 to 4 adds saved_at`() {
    helper.createDatabase(TEST_DB, 3).apply {
        execSQL("INSERT INTO articles (id, title) VALUES ('a1', 'Title')")
        close()
    }
    val db = helper.runMigrationsAndValidate(TEST_DB, 4, true, MIGRATION_3_4)
    db.query("SELECT saved_at FROM articles WHERE id = 'a1'").use { cursor ->
        assertTrue(cursor.moveToFirst())
        assertNotNull(cursor.getLong(0))
    }
}
```

Every migration ships with its test in the same PR -- Topic 12's Room pair shows the schema-export Gradle wiring that makes this possible. The schema JSON is the contract between versions; losing it makes old installs unmigratable.

### Q53. What belongs in a screenshot test?

Critical components and every modeled screen state -- the same states the previews render (R-AND-53). Screenshots pin pixels, so they belong to visuals that matter: text overflow at 1.3x, dark mode, RTL, empty and error states. They do not belong to data-dependent content that changes hourly -- that is what unit tests are for.

```kotlin
// One test per modeled state; names mirror the preview names
@Test fun ready_light() = screenshot("article_ready", ArticleUiState.Ready(sample))
@Test fun ready_dark() = screenshot("article_ready_dark", ArticleUiState.Ready(sample))
@Test fun error_offline() = screenshot("article_error", ArticleUiState.Error(Reason.Offline))
@Test fun empty_1_3x() = screenshot("article_empty", ArticleUiState.Empty, fontScale = 1.3f)
```

The preview list and the screenshot list come from the same modeled states (LAW-12) -- if they diverge, one of them is lying. Review screenshot diffs like code: an accepted diff carries a reason in the PR, never a silent re-record.

### Q54. How do I contract-test my JSON serialization?

Fixture files recorded from the real wire (PII scrubbed) decode in a JVM test against the DTO definitions; a schema change fails CI with a diff instead of failing in production with a crash (R-AND-52). Unknown-field tolerance is part of the contract: new server fields must not break old clients.

```kotlin
@Test
fun `article wire contract holds`() {
    val dto = json.decodeFromString<ArticleDto>(fixture("article_wire_v3.json"))

    assertEquals(ArticleId("a1"), dto.id)
    assertEquals(null, dto.displayName)        // nullable stays nullable
    assertNotNull(dto.tags)                    // list never becomes an object silently
}
```

Fixtures live next to the DTO and update only through a PR that quotes the API change. The decode-plus-assert shape catches the two classic breaks: a nullable flipped to non-null, and a list that became an object.

### Q55. Do I need a mocking framework for JVM tests?

Mostly no: a hand-rolled fake implementing the repository interface is a few lines, compile-checked, and reusable across suites. Mocks earn their keep for verifying interaction sequences; state faking is better with a fake holding a `MutableStateFlow` (R-AND-49). Constructor injection is what makes fakes cheap -- no statics, no locators to swap (R-AND-43).

```kotlin
class FakeArticleRepository : ArticleRepository {
    val saved = MutableStateFlow(emptyList<Article>())
    var refreshError: IOException? = null

    override fun observeSaved(): Flow<List<Article>> = saved
    override suspend fun refresh() = refreshError
        ?.let { throw it }
        ?: LoadResult.Success(Unit)
}
```

A fake that grew a dozen configurables is a mini-framework -- split it or mock it. The working split: state gets fakes, interactions get mocks, and neither appears in domain tests at all, because pure domain needs nothing injected but policies.

### Q56. What test evidence does the gate want for a new screen?

Per `../checklists/android-gate-checklists.md`: ViewModel tests for the state machine, a Compose test per critical interaction, a screenshot set per modeled state, and recomposition sanity for feed-scale lists -- recorded in the PR as links, not pasted logs. Evidence per item, one line each; the gate verifies existence and review verifies substance.

```text
- [x] C-04 ViewModel timeline tests      ArticleViewModelTest, 4 cases
- [x] C-06 Compose semantics test        ArticleScreenTest, save toggle flow
- [x] C-08 Screenshot set                ready/error/empty, dark, 1.3x
- [x] M-05 Recomposition counts          scroll trace numbers in PR description
```

A checklist row without a pointer is the anti-pattern the checklists call "trust me" evidence. The evidence lives in the repo and outlives the review -- a screenshot attached to a comment does not.

### Q57. What is the policy for flaky tests I cannot fix this week?

Quarantine with a ticket: move the test to a suite that runs nightly but does not gate PRs, with failure mode and owner recorded; the sprint budget is fix or delete (R-AND-54). Silent `@Ignore` is how suites rot -- the ignored test stops costing CI minutes and starts costing trust invisibly.

```kotlin
// Quarantine suite: runs nightly, never gates a PR
// Ticket: AND-1042 -- owner Dana -- failure: emulator timing on CI -- expires: end of sprint
@Test
fun selectionPersistsAcrossRotation() { ... }
```

Quarantine has an expiry: at sprint end the test is fixed, deleted, or escalated -- a quarantine queue that only grows is the team's test-debt ledger. Track the rate: more than a couple of quarantined tests at once means the fixture or emulator setup needs attention (Q51).

## 7. Performance (Q58-Q66)

### Q58. How do I diagnose an ANR step by step?

An ANR is the main thread blocked past a system threshold -- input dispatch, broadcast, or service timeout. Diagnose from the trace, not from memory: the `/data/anr` trace or the Play vitals cluster names the stack that held the main thread, and the fix is almost always moving work off main or releasing a lock (LAW-09).

1. Get the trace: `adb bugreport` for a local reproduction, or the Play Console ANR cluster for field cases.
2. Read the main thread stack first: "Input dispatching timed out" means touch events waited; "Broadcast of Intent" means receiver work on main.
3. Scan the stack for the usual suspects: disk I/O, `SharedPreferences.commit`, bitmap decode, JSON parsing, `synchronized` on a lock another thread holds.
4. Reproduce under StrictMode in debug -- main-thread disk and network surface immediately (R-AND-55).
5. Confirm with Perfetto: the main thread slice shows the blocking span and what it called into.
6. Fix at the boundary: suspend DAO calls, wrapped blocking SDKs (Q31), moved work via WorkManager -- never a sleep-shaped workaround.

Prevention is the same list run mechanically: StrictMode on in debug with findings triaged (R-AND-55), and the gate's M-08 item failing any main-thread I/O. Q83 covers the field-only variant that will not reproduce locally.

### Q59. How do I triage a janky screen?

Jank is missed frame deadlines; triage measures before it touches code. Frame metrics on the target device class (R-AND-59), then a Perfetto trace of a scripted scroll, then a recomposition count of the screen -- the three measurements localize jank to rendering, composition, or the main thread.

1. Define the scenario: "scroll 500 dp/s through the feed on the reference low-end device" -- jank without a scenario is a feeling.
2. Capture frame metrics (Macrobenchmark or `dumpsys gfxinfo`): p50/p90/p95/p99 and deadline misses.
3. Open the Perfetto trace and find the missed frames: inspect the RenderThread slice and the main thread slice that preceded it.
4. Composition fat? Enable compiler metrics and Layout Inspector recomposition counts -- unstable parameters and per-frame state reads (R-AND-15).
5. Rendering fat? Check LazyColumn item complexity, image decode sizes, overdraw.
6. Main thread busy outside UI? StrictMode and the trace for I/O or binder calls on main (LAW-09).

Fix, re-measure the same scenario, and record both numbers in the PR -- the gate's M-04/M-05 items want the delta, not the claim. Q84 covers the device-class variant where the reference device is too fast to show the problem.

### Q60. What are baseline profiles, and when do they pay off?

A baseline profile is a list of hot classes and methods shipped with the APK and compiled ahead of time, so first runs execute precompiled code instead of waiting for JIT. They pay off most on cold start and the first scroll of feed screens -- exactly the windows users perceive as a slow app (R-AND-56).

```text
1. :baselineprofile module -- Macrobenchmark journey: start, sign in, first feed scroll.
2. ./gradlew :app:generateBaselineProfile -- profile lands inside the release APK.
3. Verify with the startup benchmark: expect a double-digit percent win on cold start.
4. Regenerate on every release branch; a stale profile is dead weight, not harm.
```

Verify with the same macrobenchmark, not with a stopwatch: record p50 cold start before and after in the PR (R-AND-56). Profiles age with the code, so generation belongs to the release train, not to a one-off experiment.

### Q61. How do I measure cold startup honestly?

Define it as time from process start to the first frame the user can actually use, measure it on the reference device class with Macrobenchmark, and separate app-start (system-reported) from your first-meaningful-content point. Lab numbers give deltas; field vitals give the distribution -- both matter, neither is enough alone (R-AND-56).

1. Write a `StartupBenchmark`: run it in both `none` (JIT) and baseline-profile compilation modes.
2. Report `timeToInitialDisplay` and `timeToFullDisplay` -- require full display, not just the first frame.
3. Run on the low-end reference device; a flagship hides the problem you will ship (Q84).
4. Read the trace: content-provider init, DI graph construction, and sync work on the main thread before first frame are the usual costs.
5. Track the trend in CI per release; a regression gate beats a quarterly surprise.

Startup has a budget by rule (R-AND-56): state the number -- for example, two seconds to full display on the reference device -- measure it in CI, and treat every PR that moves it as a review topic. Q60's profile is the cheapest large win once the trace is clean.

### Q62. How do I find and confirm a memory leak?

LeakCanary finds and confirms leaks in debug: it watches destroyed activities, fragments, and ViewModels, dumps the heap, and prints the shortest path to the leaking reference. Reproduce the suspected path, read the leak trace top-down, and cut the reference at its owner -- not with nulls scattered around the codebase.

1. Install LeakCanary in debug only; reproduce the path twice -- some leaks need a second pass to settle.
2. Read the leak trace: the chain names the exact field holding the dead object.
3. Classify the holder: a static field, a scope capturing a screen (Q33), an observer never removed, a Handler with pending messages.
4. Fix at the owner: the scope cancels its work, the listener unregisters in `onDispose` or `onDestroy`.
5. Confirm the fix: the leak no longer reproduces; add a regression test if the path is cheap to drive.

In production, leaks appear as OOM clusters and rising retained size per session -- investigate with the same holder taxonomy (Q93 covers the production-only variant). Leak traces cite the exact field; there is always one owner to fix, so resist fixing three.

### Q63. My LazyColumn is slow -- what do I check, in order?

In order of hit rate: missing or unstable keys, heavy subtrees composed per row, images decoded at the wrong size, state read per frame instead of per item, and unstable item models forcing full recomposition (R-AND-57, R-AND-16).

1. Keys and `contentType` set and stable? Position-keyed lists shift on delete and break item reuse.
2. Measure recomposition counts during a scripted scroll: a row recomposing many times per second has an unstable parameter or a lambda capturing mutable state.
3. Images: Coil with explicit size constraints -- decoding at intrinsic size is the most common scroll killer (R-AND-58).
4. State read close to use (LAW-10): scroll position read at list level recomposes the list; read at item level, it recomposes the item.
5. Per-row formatting and parsing move into the model layer at load time, never per composition.
6. Re-measure the same scripted scenario and record the before/after frame metrics (R-AND-57).

The gate map's M-04/M-05 row points here plus Q59 for the full triage. Most list regressions end at items two and three -- unstable models and unsized images.

### Q64. How do I load images without hurting scroll or memory?

Coil with size constraints and automatic memory and disk caching: request the target size, let the cache hold decoded bitmaps, and never decode a network image on the main thread (R-AND-58). Crossfade and placeholders are UI decisions; sizing and caching are correctness decisions.

```kotlin
AsyncImage(
    model = item.thumbnailUrl,
    contentDescription = item.label,
    modifier = Modifier.size(96.dp),       // target size drives decode + cache
    contentScale = ContentScale.Crop,
)
```

Thumbnails get small targets; full-screen views get the container size -- decode cost is pixels, not bytes. The `ImageLoader` is built once app-wide with one cache policy (the one-client rule applies here too, R-AND-33), and per-screen loaders are a review finding.

### Q65. Which StrictMode findings block a release?

StrictMode in debug flags main-thread disk and network access, leaked closables, and resource leaks; findings are triaged, never silenced (R-AND-55). Main-thread I/O is a release blocker because it is the ANR class (Q58); leak-class findings block on evidence; penalty-log noise is a tuning item, not a defect.

```kotlin
if (BuildConfig.DEBUG) {
    StrictMode.setThreadPolicy(
        StrictMode.ThreadPolicy.Builder().detectAll().penaltyLog().build()
    )
    StrictMode.setVmPolicy(
        StrictMode.VmPolicy.Builder()
            .detectLeakedClosableObjects()
            .detectActivityLeaks()
            .penaltyLog()
            .build()
    )
}
```

The triage rule: every new finding gets a ticket in the same PR that introduced it, and suppressing the policy for one line requires a recorded exception comment (the rules catalog documents the format). Release builds run with the policies off but the discipline enforced by review.

### Q66. When do recomposition counts matter more than frame time?

Frame time tells you the user felt it; recomposition counts tell you why. A screen at 16 ms with thousands of recompositions per second is one model change away from jank -- count recompositions in review for feed-scale screens and fix unstable boundaries before they become frame-time regressions (R-AND-15, LAW-10).

```kotlin
// build.gradle.kts -- the metrics report is the PR evidence
composeCompiler {
    metricsDestination = layout.buildDirectory.dir("compose-metrics")
    reportsDestination = layout.buildDirectory.dir("compose-reports")
}
```

The rule of proportion: hundreds of recompositions for a scroll pass are normal; thousands per gesture mean state is read too wide, and the fix is hoisting reads to the leaf (LAW-10). A frame-time regression without a count regression points at rendering (Q59), not composition.

## 8. Security (Q67-Q73)

### Q67. Where do secrets live in an Android client?

Nowhere, for anything that matters. Keys that must stay secret live behind the backend, which signs or proxies requests; the app holds only public, non-secret configuration (R-AND-40, layer 1 of `../workflows/android-security-and-build-hardening.md`). Anything shipped in an APK -- code, resources, `BuildConfig` fields, NDK strings -- is extractable in minutes by anyone motivated.

```kotlin
// Wrong: secret-shaped constant shipped in the client
const val SIGNING_SECRET = "s3cr3t-..."          // R-AND-40: extractable from the APK

// Right: the backend issues short-lived tokens; the client stores only those
class TokenStore(private val encryptedPrefs: SharedPreferences) {
    fun current(): Token? = encryptedPrefs.getString(KEY, null)?.let(::Token)
}
```

If a third-party key must ship (a maps SDK, for example), restrict it by package name and signing certificate on the vendor console and treat rotation as routine maintenance, not an incident. The CI grep for secret-shaped constants runs on every merge (R-AND-40) -- findings block, not warn.

### Q68. How do I encrypt data at rest?

Sensitive values go into encrypted storage backed by the Android Keystore; tokens and PII stay out of plain `SharedPreferences` and out of backup (Q71). Bulk PII sits in the app's private database, encrypted at the file level when the threat model justifies it -- and at minimum, never store what you can re-fetch from the source of truth (layer 5 of the security workflow).

```kotlin
val masterKey = MasterKey.Builder(context)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build()

val authPrefs = EncryptedSharedPreferences.create(
    context,
    "auth_prefs",
    masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM,
)
```

The decision tree: re-fetchable data is not stored; tokens are encrypted and excluded from backup; anything else in private storage follows the backup exclusion list. Debug builds get the same treatment as release -- encryption is not a release-only flag, and a debug build that stores plaintext is a leaked device away from an incident.

### Q69. What is the exported-components checklist before release?

Every activity, service, receiver, and provider is exported only when the platform requires it, deep links validate their inputs before navigation (R-AND-22), and FileProvider exposes the narrowest path with per-call grants. Layer 6 of the security workflow owns the audit; the release checklist runs it every release, not once a year.

1. Manifest audit: grep for `exported="true"` and justify each with a comment, or flip it to `false`.
2. Deep links: validate arguments before navigation; unknown or hostile input routes to a safe screen (R-AND-22).
3. FileProvider: narrowest directory, no parent traversal, grants per call instead of blanket.
4. Receivers and services: signature-level permissions where the only consumer is your own app.
5. Device evidence: `adb shell dumpsys package <pkg>` confirms the exported set matches the audit.

Exported components are the app's public API to every other app on the device -- audit them like an API surface, not a config file. The gate's S-06/S-07 items fail on cleartext or backup findings; this audit is where both are prevented rather than discovered.

### Q70. How do I configure the network security config?

One XML file: cleartext off by default, trust anchors explicit, and debug overrides isolated to debug builds; the manifest wires it per variant (R-AND-36). The config is also where per-domain trust decisions live, which keeps the client honest about exactly which hosts it talks to and how.

```xml
<network-security-config>
    <base-config cleartextTrafficPermitted="false" />
    <domain-config cleartextTrafficPermitted="false">
        <domain includeSubdomains="true">api.collestro.example</domain>
    </domain-config>
    <debug-overrides>
        <trust-anchors>
            <certificates src="system" />
            <certificates src="user" />
        </trust-anchors>
    </debug-overrides>
</network-security-config>
```

Release must fail on cleartext attempts -- the workflow's release verification makes the `http://` request and expects the failure. Debug overrides that trust user certificates are how you proxy debug traffic with a tool like Charles without ever weakening the release build (R-AND-36).

### Q71. What do backup rules exclude, and why?

Tokens, PII, and anything that must not survive to a restored device or appear in a cloud backup -- excluded by exact path in data extraction rules for both cloud backup and device transfer. Restore is a trust boundary: another user's device can become the destination of your data, so the exclusion list is a security control, not a size optimization.

```xml
<data-extraction-rules>
    <cloud-backup>
        <exclude domain="sharedpref" path="auth_prefs.xml" />
        <exclude domain="file" path="cache/" />
        <exclude domain="database" path="sessions.db" />
    </cloud-backup>
    <device-transfer>
        <exclude domain="sharedpref" path="auth_prefs.xml" />
    </device-transfer>
</data-extraction-rules>
```

The gate's S-06/S-07 row points here: backup findings are review findings, and the fix is the exclusion list, never a warning. Test restore on a real device at least once per release train -- rules that have never been restored-from are rules never verified.

### Q72. How do I keep logs from leaking in release?

Logging is redacted by default and stripped in release: a build-time transform removes verbose levels, the network interceptor redacts headers and PII fields, and crash reports scrub message content (R-AND-41, layer 2 of the security workflow). Debug convenience never becomes release behavior by accident -- the default is silent.

```kotlin
object ReleaseTree : Timber.Tree() {
    override fun log(priority: Int, tag: String?, message: String, t: Throwable?) {
        if (priority >= Log.WARN) {
            crashReporter.breadcrumb(redact(message))   // redaction before anything leaves
        }
    }
}
```

Three checks on the release artifact: no `Log.d`/`Log.i` calls survive the build, any surviving log has bodies and `Authorization` headers redacted, and breadcrumbs carry no user content (R-AND-41). Q45 covers the debug-side setup that makes release stripping a no-op rather than a surprise.

### Q73. How do I harden against repackaging and cloning?

R8 with resource shrinking, signature verification at startup for critical flows, and attestation-backed decisions on the backend -- in that order of reliability (layers 2 and 3 of the security workflow). Client-side checks raise the bar; the backend deciding on evidence, such as Play Integrity verdicts, is the wall that actually holds.

```text
1. Release build: minifyEnabled + shrinkResources, minimal reviewed keeps (Q79).
2. Signature lock: at startup, compare the signing cert digest against the bundled value.
3. Backend: Play Integrity verdict gate on sensitive endpoints; deny unknown verdicts.
4. Detections are logged, not fatal -- false positives are the operational risk here.
5. Key rotation runs through the anti-cloning runbook, never ad hoc.
```

Client-only defenses get bypassed by determined attackers, so the durable pattern is backend-gated features with integrity evidence. The workflow documents the layers and the runbook; this FAQ answer only summarizes where the levers are.

## 9. Tooling and build (Q74-Q81)

### Q74. The build fails on kapt or Hilt -- where do I look first?

Kapt and Hilt failures are annotation-processing failures, so the real error hides above the first red line in the log. Read the full task output (`--info` or the build scan), find the first `error:` line that names a file, and treat it as the root -- every later error is cascade noise (R-AND-48).

1. Rerun the failing task alone: `./gradlew :app:kaptDebugKotlin --info`, and read the FIRST error with a file path.
2. Plain-Kotlin check: comment out the injection site; if the module still fails, the bug is not DI.
3. Common roots: a `@Module` missing `@InstallIn`, `@Bind` on a class instead of an interface method, a scoped binding requested from a narrower scope, `@HiltViewModel` in a module without a `@HiltAndroidApp` ancestor.
4. Stub-mismatch check: a recent Kotlin upgrade without matching kapt is the classic invisible cause -- verify versions against the compatibility matrix (Q85).
5. Verify at build time: the graph compiles or nothing does -- runtime binding errors mean a module escaped validation (R-AND-48, Topic 9 in the examples file).

Hilt's contract is fail-at-build, never fail-at-run; that contract is what makes the DI gate mechanical. Q86 covers the KSP migration that removes the kapt failure class entirely.

### Q75. Convention plugins or buildSrc -- how do I share build logic?

Convention plugins in a `build-logic` included build, applied per module: one place defines the Android, Compose, and JVM conventions, and modules opt in with three lines. Per-module Gradle copy-paste is the debt that makes module extraction expensive (workflow 8, R-AND-46) -- the conventions exist so extraction is configuration, not archaeology.

```kotlin
// build-logic/convention/src/main/kotlin/collestro.android.feature.gradle.kts
plugins {
    id("collestro.android.library")
    id("collestro.android.compose")
}

// :feature:article/build.gradle.kts -- the whole configuration
plugins {
    id("collestro.android.feature")
}
```

`buildSrc` works but recompiles on every edit; an included build with precompiled script plugins is the current shape. The version catalog (Q77) holds versions, conventions hold configuration, and neither holds feature-specific hacks -- if a convention needs a feature flag, the convention is wrong.

### Q76. How do I resolve a dependency conflict without forcing versions?

Diagnose with the dependency insights task, decide the alignment intentionally, and record it in one place -- a BOM or the version catalog -- instead of scattering `resolutionStrategy` hacks. Forced versions are deferred work with a timer: the conflict returns in a new shape on the next upgrade.

1. `./gradlew :app:dependencyInsight --dependency okhttp --configuration releaseRuntimeClasspath` names both paths to the artifact.
2. Bump up to the highest requirement -- old transitive versions under new libraries break first.
3. Align families through their BOM (Compose, Coroutines, OkHttp): one line pins the family coherently.
4. If a library conflicts forever, plan its replacement; forcing it only masks the abandonment.
5. Record the decision in the catalog comment so the next conflict starts from history, not from zero.

Duplicate-class errors are the same disease with two paths to one artifact; the insights task names both. The gate's D-06 row points here when a PR's build fails on the graph, and Q85 covers the upgrade-shaped version of the same failure.

### Q77. What belongs in the version catalog, and what stays local?

Versions, libraries, bundles, and plugins for everything shared across modules; the catalog is the project's single dependency vocabulary. One-off, single-module dependencies can stay local -- the cost of cataloging is justified by reuse, and everything reused twice is already shared.

```toml
[versions]
compose-bom = "2024.09.00"
okhttp = "4.12.0"

[libraries]
compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "compose-bom" }
okhttp = { group = "com.squareup.okhttp3", name = "okhttp", version.ref = "okhttp" }
okhttp-logging = { group = "com.squareup.okhttp3", name = "logging-interceptor", version.ref = "okhttp" }

[bundles]
compose-ui = ["compose-ui", "compose-material3", "compose-tooling-preview"]
```

Bundles encode the coherent sets -- `compose-ui` with tooling-preview, Room with its KSP compiler -- so modules cannot half-adopt a family. Upgrades happen in one file, and the diff of a version-bump PR is the audit trail (Q76's step five lives here).

### Q78. How do I speed up a slow build or CI pipeline?

Measure with a build scan before tuning anything: the report names configuration time, task execution, and cache hit rate. The highest-leverage switches, in order, are the configuration cache, parallel execution, honest module boundaries (Q3), and never re-running what the cache can restore.

```properties
# gradle.properties
org.gradle.configuration-cache=true
org.gradle.parallel=true
org.gradle.caching=true
org.gradle.jvmargs=-Xmx6g -XX:MaxMetaspaceSize=1g
kapt.correctErrorTypes=true
```

The anti-patterns are known by name: keeping kapt alive when KSP exists (Q86), modules that always change together but build separately, and CI jobs that clean before building -- a clean build is a cache denial attack on yourself. Take a scan pair (before and after each change) as evidence; tuning without scans is guessing.

### Q79. What does R8 break, and how do I stop it breaking the app?

R8 removes and renames code that is reachable only by reflection, so serialization adapters, Retrofit interfaces, and enum reflection break without rules. The discipline is minimal keeps, each with a comment naming the reflection source -- blanket keeps are review findings, not safety (R-AND-60).

```proguard
# Retrofit interface methods are reflective (R-AND-34 wiring)
-keep,allowobfuscation,allowshrinking class retrofit2.Response
-keep,allowobfuscation,allowshrinking class kotlin.coroutines.Continuation

# Moshi codegen needs no keeps; adapters are generated and referenced directly
# Every rule names its reflection source -- blanket keeps are review findings
```

Verify release by exercising the release build's flows, not just installing it: workflow 9's checklist runs sign-in, one core flow, and a synthetic crash to confirm the mapping upload (R-AND-60). Q82 covers the release-only crash triage when something still slips through, and Q88 covers mapping problems on the dashboard side.

### Q80. How do I choose compileSdk, targetSdk, and minSdk?

`compileSdk` is the latest stable SDK so you build against the newest APIs ahead of users; `targetSdk` is the Play policy version you declare, bumped through a planned workflow, never on deadline day; `minSdk` is a product decision priced in reach versus maintenance, reviewed yearly (LAW-14).

```kotlin
android {
    compileSdk = 35
    defaultConfig {
        targetSdk = 35        // Play policy floor -- plan, test, then bump
        minSdk = 24           // priced in reach vs maintenance; reviewed per year
    }
}
```

Newer-API code guards by SDK check, and each targetSdk bump comes with a documented audit of behavior changes (LAW-14) -- the changes are release notes you write before users write them for you. The gate's R-14 row and workflow 9 carry the bump checklist: permissions, foreground service types, back gesture, exact alarms.

### Q81. What does shipping a release build involve end to end?

The signed bundle from CI is the deliverable: version bumped, R8 on with mapping uploaded, logs stripped, cleartext blocked, export audit passed, and a smoke pass on the release variant (workflow 9, R-AND-60). "It works in debug" is not evidence -- release is a different program with different code paths.

1. Version and changelog entry in the release PR; versionCode strictly monotonic.
2. CI builds the signed AAB and uploads the mapping file to the crash dashboard in the same job (Q88).
3. Release verification: cold start, sign-in, one core flow, push received, deep link resolved.
4. Artifact audit: no debug-level logs in the artifact, cleartext attempt fails, exported set matches the audit (Q69).
5. Staged rollout with vitals watched at each stage; mapping-backed crash triage on day one (Q96).

Workflow 9 in `../workflows/android-feature-workflows.md` is the runbook; the workflow execution record is where each release's evidence lands. Every step that cannot produce evidence is a step that will be skipped under pressure -- that is why the record exists.

## 10. Troubleshooting (Q82-Q132)

### Q82. A crash happens only in release -- what do I check before blaming R8?

Release differs from debug in four dimensions: R8 shrinking, resource shrinking, log stripping, and build config flags. Bisect those before blaming the optimizer -- most "R8 broke it" turns out to be a debug-only dependency, a `BuildConfig` flag, or a keep rule genuinely missing (R-AND-60).

1. Reproduce on the release variant locally with the mapping uploaded; a deobfuscated trace is the first evidence.
2. Check `BuildConfig` gates: debug-only wiring (Q45's proxy, debug logging) removed a path release code still expects.
3. If the trace shows obfuscated frames, run retrace with the uploaded mapping before theorizing.
4. Set `minifyEnabled false` on a local release build: if it passes, the cause is a keep rule -- add the minimal rule with a comment naming the reflection source (Q79).
5. If it still crashes unminified, the cause is variant config: network security config, signing, resource shrinking, or a stripped resource.

Record the finding in the keeps comments and the release verification list -- release-only bugs recur by release train. The gate's R-05 row points here (R-AND-60).

### Q83. Play vitals reports an ANR that never reproduces locally -- how do I chase it?

Field ANRs differ from lab ANRs: slower devices, worse networks, background restrictions. Work from the vitals cluster metadata -- OS version, device class, app version -- to rebuild the environment, then read the ANR trace exactly as the local one (Q58) with the field variables in mind.

1. Cluster the vitals data by device class and Android version; a broad cluster is your bug, a single-device cluster is a device quirk.
2. Pull the ANR stack from the Play Console and identify which thread holds main.
3. Recreate the environment: same OS emulator profile, throttled network, restricted background, battery saver.
4. Classify the timeout: input dispatch, broadcast (10 s), service (20 s), foreground service -- each has different on-main obligations.
5. Suspect first-run-after-install and background-to-foreground paths; main-thread I/O that StrictMode never caught often shows only there.
6. If it still will not reproduce, fix by inspection: any main-thread I/O, lock, or heavy init in the stack is a defect regardless (LAW-09).

The two habits from the gate map apply double here: right device class, right build variant. Ship the fix and watch the same cluster -- its rate is the before/after metric.

### Q84. The app stutters only on low-end devices -- how do I triage?

The reference device class exists precisely for this: fast devices hide composition fat, decode costs, and startup work until users feel them. Triage on the low-end profile with the same measurements as Q59, plus the budget lens -- every per-frame cost multiplies on a four-core device with a 60 Hz panel.

1. Reproduce on the reference low-end device with the scripted scenario, not on a flagship.
2. Macrobenchmark frame metrics: compare p50 and p95 against the budget; the gap is the work to remove.
3. Perfetto on the device: missed frames and the slices preceding them -- usually bitmap decode, heavy row layout, or binder calls.
4. Check baseline profile coverage: low-end devices spend longer in JIT before profile heat -- Q60's win is biggest here.
5. Reduce per-frame work: smaller decode targets (Q64), lighter rows (Q63), fewer allocations per bind.
6. Re-measure and record the delta; device-class numbers go in the PR next to the lab numbers.

Device-class regressions found in the lab are cheap; found in vitals they cost a release. The gate's M-02 through M-05 items run on the reference class for exactly this reason.

### Q85. The build broke after an AGP or Android Studio upgrade -- what is the recovery order?

AGP upgrades move the contract: new DSL restrictions, removed flags, and Kotlin or compiler-plugin version requirements. The recovery order is pin first, read second, upgrade one axis at a time -- with the compatibility matrix open the whole time.

1. Pin back to the last working AGP and Studio pair to unblock the team; record the pair in the catalog.
2. Read the AGP release notes for the target version -- removed DSL and new requirements are listed there, not in forums.
3. Upgrade Kotlin and AGP in the order the matrix requires; KSP, kapt, and the Compose compiler follow Kotlin.
4. Fix DSL deprecations before they become removals -- warnings today are build breaks next upgrade.
5. One axis per PR: AGP, then Kotlin, then libraries -- bisecting a triple upgrade is a day, not an hour.

The version catalog records each pair bump with a date, so the next upgrade starts from history. CI runs the upgrade PR against the full test suite -- an upgrade that passes compile-only is not upgraded (Q76, Q112).

### Q86. How do I migrate kapt to KSP without stalling the sprint?

Migrate annotation processors module by module: Room and Hilt both support KSP, the work is mechanical per module, but the graph effects are not. Leaf modules first, app module last, kapt and KSP coexisting during the window -- never a big-bang flip.

1. Confirm KSP support and the version pair with Kotlin for every processor in use (Q85's matrix).
2. Migrate the lowest modules first: swap `kapt(...)` for `ksp(...)` in build files and run the module's tests.
3. Expect stricter errors: KSP reports binding problems earlier and more precisely -- each one is a real issue to fix, not noise (R-AND-48).
4. Keep generated outputs identical: Room's schema JSON must not change during migration -- diff it.
5. Remove kapt from the root last, then record the build-scan delta -- kapt removal is usually the largest single build win (Q78).

The per-module migration PR is small and reviewable; a monolithic one is neither. The payoff compounds: KSP is faster on codegen tasks and deletes the Java-stub failure class from Q74 entirely.

### Q87. Instrumented tests hang in CI instead of failing -- why?

A hung run is almost always the emulator, not the test: boot flakiness, adbd disconnection, a system dialog swallowing input, or a test waiting on an unregistered idling resource. Distinguish hang from failure first -- the fixes differ completely.

1. Check the log tail: "Tests on ... failed" means failure; silence after "Starting" means boot or connection.
2. Boot flakiness: pin the emulator image, wait for `sys.boot_completed`, and retry the boot step -- not the test.
3. Prefer Gradle Managed Devices where available: pinned emulator images and per-device reports kill the boot-flake class.
4. In-test hangs are usually an ANR in the app under test -- apply Q58 to the run's ANR trace.
5. Guard with a wall-clock timeout on the runner and attach the logcat excerpt on failure, so hangs become diagnosable failures.

Hangs are failures with worse logs -- treat their frequency as a CI health metric with a ticket. The gate's T-08/T-12 row covers flaky failures; this covers the stuck ones, and both trace back to emulator hygiene (Q51).

### Q88. The crash dashboard shows garbled stack traces -- what went wrong with mapping?

Obfuscated traces mean the mapping file for that build did not reach the dashboard: version mismatch, upload after release, or a build where minification changed after the upload. The fix is procedural -- mapping upload is a CI step in the same job as the build, keyed to versionCode (R-AND-60).

1. Confirm the build's versionCode and mapping hash in the CI log -- the artifact is traceable or it is not.
2. Upload the mapping in the same job that builds the release (Q81 step 2); a later manual upload is how versions drift.
3. For already-garbled traces: retrieve the exact mapping for that versionCode from the artifact archive, retrace locally, and paste the deobfuscated summary into the issue.
4. Guard: a CI step asserts the mapping upload succeeded before the artifact can deploy -- missing mapping blocks the release.
5. Verify with a synthetic staged crash; the workflow's evidence step deobfuscates it end to end.

Deobfuscation evidence per release is a gate item precisely because garbled traces cost triage speed for a whole release cycle. Keep mappings for every shipped versionCode indefinitely -- storage is cheap, blind traces are not.

### Q89. The build passes locally but fails only in CI -- what differs?

CI is a different machine: different JDK, different SDK licenses, different memory, and a cold cache. Enumerate the four differences before suspecting the code; most local-vs-CI failures are environment, not logic.

1. JDK: the toolchain version locally versus the CI image -- align both through the Gradle toolchain, not through JAVA_HOME luck.
2. Licenses and SDK components: CI needs `android-sdk` components accepted non-interactively; a missing platform or build-tools shows as a resolve failure.
3. Memory: CI hosts with less heap fail on `:app:dexBuilderDebug` and kapt tasks -- raise JVM args or split the task (Q78).
4. Cache: a cold CI cache builds more, exposing tasks that were silently `UP-TO-DATE` locally -- run `--rerun-tasks` locally to reproduce.
5. Time: CI timeouts that local runs never hit -- flaky-but-slow tasks are CI-failing tasks (Q87's hygiene applies).

Fix the environment in code: pinned toolchains and declared SDK components, not tribal knowledge about which machine works. The build must be reproducible from a clean checkout on any host -- that is the CI contract.

### Q90. Incremental builds produce stale or wrong output -- how do I clean up honestly?

A build that lies incrementally is worse than a slow build, because people trust it. The cause is almost always a task that does not declare its inputs or outputs, or codegen that writes outside its declared location -- not Gradle itself.

1. Reproduce with `--info` on the task: the log names why each task was skipped or considered up to date.
2. Look for undeclared inputs: files read at configuration time, codegen writing into `src/` or `build/` without `register`/`outputs`.
3. Check for `System.getenv` and clock reads inside tasks -- nondeterministic inputs defeat caching (R-AND-47's test rule applies to builds too).
4. Prefer `./gradlew :module:task --rerun` for one task over a full clean -- a full clean hides the culprit.
5. Fix by declaring inputs and outputs properly; then verify the fix by running the build twice and diffing outputs.

A daily `clean` in CI is a confession, not a fix -- it normalizes lying builds. The configuration cache (Q78) surfaces undeclared inputs loudly, which is one more reason to turn it on.

### Q91. A database migration failed in production -- what now?

A migration failure means users are stuck on a crashed or unopenable database -- treat it as a data-loss incident, not a build problem. The playbook is contain, diagnose with the schema evidence, and repair forward-only (R-AND-38).

1. Contain: halt the rollout if it is staged; a migration bug at 5% beats one at 100% (Q97).
2. Identify the failing version pair from crash reports -- `IllegalStateException: Migration didn't properly handle` names the table and column.
3. Read the shipped schema JSON for both versions; the diff between them is the intended migration, and the failure names where reality diverged.
4. Ship a corrective forward-only migration -- never destructive fallback, which deletes user data and converts a crash into a silent loss (R-AND-38).
5. Add the missing migration test (Q52) and the schema-export check to CI so the class of bug fails at build time next time.

Post-mortem the export step: most migration failures trace to a schema JSON that was not committed or a hand-written SQL that drifted from the Room definition. Topic 12 in the examples file shows the wiring that prevents both.

### Q92. The UI shows stale data after a write -- where does invalidation break?

Stale-after-write is an invalidation break, and it lives in one of three places: the write bypassed the store the UI reads, the store did not signal invalidation, or the UI cached a copy instead of observing the source (R-AND-07, LAW-03).

1. Confirm the write went through the same store the read observes -- a write through a different DAO or a direct HTTP cache write breaks the chain.
2. Room: the flow re-emits on table change; check the query is a Flow-returning DAO method, not a one-shot suspend read held in state.
3. DataStore or file-based state: confirm the write emits; a `runBlocking`-style read at startup (Q99) freezes a snapshot.
4. UI: confirm the screen observes a `StateFlow` derived from the store flow, not a copy captured in `remember` or a global (R-AND-10).
5. Add a test: write through the repository, assert the observed flow emits -- this is a JVM test once fakes are in place (Q55).

The single-writer law is the whole diagnosis: one durable fact, one owner, everything else a projection (LAW-03). Two screens, two caches, one bug -- Q5 shows the structural fix.

### Q93. The screen is stuck on Loading forever -- how do I find the starving source?

A sealed UI state that never leaves Loading means one combined source never emitted (Q32) or one launched job never completed. The diagnosis is subtraction: bisect the sources and the jobs until the screen loads, and the survivor is the culprit.

1. List the inputs to the state: every flow in a `combine`, every suspend call before the first emit.
2. Halve them: stub half the sources with immediate values; if the screen loads, the starving source is in that half.
3. Check the survivors for the usual starvation: a source with no initial value, a call with no deadline (R-AND-28), a cold flow nobody started (Q30).
4. Look for a swallowed exception: an empty `catch` that leaves the state machine in Loading (R-AND-27, R-AND-29).
5. Fix by contract: every combine source gets an initial value or a timeout; every network call gets a deadline; every failure maps into the sealed state.

A timeout test at the ViewModel level (Q48, virtual time) turns this bug class into a fast-failing CI failure instead of a user-reported spinner. Loading forever is always a missing failure path, not a missing success path.

### Q94. OOM crashes under memory pressure in production -- how do I investigate?

Production OOM is allocation pressure meeting a device with less headroom than your test device. Work from the crash dashboard's heap stats and the device families affected, then hunt the dominant allocator -- usually bitmaps, unbounded caches, or retained screens (Q62's taxonomy).

1. Cluster OOMs by device class and memory tier: a crash at 256 MB tells a different story than one at 3 GB.
2. Read the crash's heap dump stats if the dashboard provides them -- the dominant class list is the shortlist.
3. Audit bitmap paths: decode targets (Q64), thumbnail lists loading full-size images, unbounded image caches.
4. Audit caches: anything keyed by URL or id with no eviction is a leak-shaped cache -- bound it and document the bound.
5. Audit retention: screens held by scopes (Q33), listeners never removed (Q62), static references to ViewModels.
6. Confirm on the low-end device with a scripted heavy-flow session and `dumpsys meminfo` before and after.

The fix that matters is the unbounded thing -- everything else is tuning. Ship behind vitals: the OOM cluster rate is the before/after metric, and it moves within a release if the diagnosis was right.

### Q95. Push notifications arrive late or not at all -- how do I debug delivery?

Delivery has three legs -- the sender, the transport service, and your receiver -- and each leg fails differently. Debug one leg at a time with timestamps at each hop instead of staring at the device.

1. Sender evidence: log the send with a message id from the provider; confirm the send API returned success and record the timestamp.
2. Transport evidence: is the device's transport service alive? Battery optimization and OEM app-killers are the top real-world cause of "never arrived".
3. Receiver evidence: `onMessageReceived` logs with the same message id; if the transport delivered but the receiver did not run, look at process state and background limits.
4. Priority: high-priority pushes wake the device; normal priority can batch -- check the send-side priority before blaming the client.
5. Cold-start tap test (workflow 5's manual evidence): kill the app, send a staging push, tap the notification, confirm the right screen.

Channel audit belongs to the same session: the device Settings page shows channels with their intended importance (workflow 5 in `../workflows/android-feature-workflows.md`). Q98's duplicate-run analysis applies when the push triggers background work.

### Q96. A deep link opens the wrong screen -- how do I debug navigation arguments?

Wrong-screen deep links are almost always an argument type mismatch, a route pattern that is too greedy, or a link that validated too late (R-AND-22). Debug with the actual link string, not from memory of what it should be.

1. Print the incoming intent's data URI and the parsed route at the entry point -- the real URI beats the assumed one.
2. Check the route pattern for greedy segments: two routes that match the same shape resolve by declaration order, which is rarely the intent.
3. Validate arguments at the boundary: a malformed id routes to a safe screen, never crashes navigation (R-AND-22).
4. Confirm the App Links verification state with `adb shell pm get-app-links <pkg>` -- unverified domains fall back to the chooser and change the flow (workflow 6).
5. Add a navigation test: fire the link cold, assert the destination and its arguments (Q49's semantics matching).

The typed-route pattern (Q24) removes most of this class: arguments are typed, patterns are generated, and the mismatch fails at compile time instead of at the user's tap.

### Q97. Vitals spike after a staged rollout -- stop the rollout or continue?

Stop first, diagnose second: a rising cluster during a staged rollout is the fastest rollback window you will ever have. The decision rule is severity and slope, not absolute count.

1. Halt the staged rollout immediately if the cluster is a crash loop or an ANR cluster rising stage over stage (Q107 for the loop playbook).
2. Correlate the cluster with the release diff: new dependencies, new rules, new API usage -- the bisect is a code review, not a device hunt.
3. Check whether the spike is real or an artifact: mapping upload delays (Q88) can look like a crash wave.
4. If severity is moderate and the slope is flat, continue with the cluster as a release-gating ticket; if it is rising, halt.
5. Resume only after a fixed build passes the same vitals window -- the slope, not the intention, decides.

The staged rollout exists to make this decision cheap; skipping it to "ship faster" removes the brake and the steering. Workflow 9's last step and the execution record's rollback section are the runbook.

### Q98. A WorkManager job never runs or runs twice -- how do I debug scheduling?

Scheduling bugs split into constraints, unique-work policy, and process-death assumptions. Each has a mechanical check on the device rather than a guess.

1. Never runs: dump scheduled work with `adb shell dumpsys jobscheduler` (or the WorkManager inspection tool) -- if it is not queued, enqueue failed; if queued, read the constraint that is unsatisfied.
2. Constraint sanity: a `NetworkType.UNMETERED` constraint on a device with no Wi-Fi is a job that "never runs" for hours -- check the constraint against the test device's actual state.
3. Runs twice: check the unique name and policy -- `ExistingWorkPolicy.APPEND_OR_REPLACE` versus `KEEP` decide the outcome; two enqueue sites with no unique name run twice by definition.
4. Expedited work: API-dependent limits on expedited jobs mean throttling shows as delay, not absence -- read the logs for quota messages (workflow 8's foreground-type audit).
5. Unit-test the worker with `TestListenableWorkerBuilder` and virtual time (Q48); the scheduling wrapper gets one instrumented test (Q50).

Foreground service type audit for API 34+ belongs in the same pass: a long worker without a declared type is a crash, not a delay (workflow 8). Duplicate work is a single-writer violation wearing a scheduler (LAW-03).

### Q99. A cold start reads a stale default from storage -- why does the read happen too early?

Reading storage synchronously at startup forces a choice between blocking main (LAW-09) and reading a default before the real value lands. The fix is to make the read asynchronous and make consumers observe it, not to reorder startup lines.

1. Find the reader: a `SharedPreferences` or DataStore read on the main thread during init -- StrictMode usually flags it (Q65).
2. Replace the one-shot read with the flow: DataStore's `data` Flow observed by the consumer, so the real value arrives when it lands.
3. Model the not-yet-loaded case in the sealed state (R-AND-13) instead of papering over it with a default that lies.
4. If a synchronous value is truly required before first frame, move the write to the previous process lifetime and keep the read minimal -- and measure it (Q61).
5. Add a startup test that asserts the UI does not render a stale default: virtual time makes the async arrival deterministic (Q48).

The deeper rule is Q92's: the UI observes the source; a snapshot read is a projection pretending to be the truth. Defaults are for "no value ever stored", not for "value not read yet".

### Q100. The app size doubled after a release -- what grew?

Size regressions come with an audit trail: compare the two AABs with the size analysis tools before guessing. The usual suspects are a debug artifact shipped to release, an unchecked resource, or a dependency that pulled native libraries for every ABI.

1. Diff the AABs with `bundletool` or the size analysis in the Play Console -- the report names modules, ABIs, and resources by delta.
2. ABI check: a new native dependency ships all four ABIs by default; use ABI splits or the Play delivery to trim.
3. Resource check: `shrinkResources` still on (Q79), no full-size assets added, no debug-only media in release.
4. Dependency check: the new dependency's transitive set -- `dependencyInsight` names it (Q76); duplicates from family drift inflate too.
5. Codegen check: a new annotation processor that stopped shrinking (Q79's keeps) can undo R8's work wholesale.

Record the size budget in the release verification: the bundle size is a metric with a threshold, like startup (R-AND-56). A size spike that ships silently is a regression users feel on every install prompt.

### Q101. Crash rate is concentrated in one device family -- how do I proceed?

Device-family clusters usually mean an OEM-specific behavior: an aggressive background manager, a nonstandard permission flow, or a hardware-dependent path. Treat the family as an environment, then find the API the OEM behaves differently on.

1. Read the cluster's stack and OS version first: an OEM-specific ROM version tells you which behavior changed, not just which device broke.
2. Reproduce on an emulator profile for that family if the vendor provides one; otherwise the closest matching OS version is the environment.
3. Check the known OEM behavior classes: background process killing (Q95), non-standard `Context` wrappers, timing-sensitive `synchronized` paths, and camera or sensor quirks.
4. Defend generically: the fix that survives OEMs is a fallback path, not an OEM-specific branch -- branches rot with each ROM update.
5. Watch the cluster through the next release; OEM-specific clusters recur with ROM updates, so the family stays on the watchlist (LAW-14's audit habit).

The two gate habits apply: right device class, right build -- here the right device class is the one that is crashing. A fix verified only on a flagship is not a fix for the cluster that reported it.

### Q102. Users report lost state after the process died in background -- what broke?

Process death is LAW-04: any process can die between any two lines, and the UI must restore from saved state plus the source of truth. Lost state means something live-only was holding user data.

1. Test the path mechanically: `adb shell am kill <pkg>` with the app backgrounded, then reopen -- every screen's user state must survive.
2. Audit the screen's state for live-only holders: `remember` without saveable (Q12), ViewModel fields that belong in `SavedStateHandle`, in-memory selections.
3. Check the rehydration path: identifiers saved in saved state must rehydrate content from the repository (LAW-04), not expect the object to still be there.
4. Distinguish "state lost" from "refetch lost": if restore works but a spinner flashes, the fix is the grace period (Q28), not saved state.
5. Add the process-death step to the screen's manual evidence (workflow 2's restore evidence) -- it is one adb command, and it catches the whole class.

The rule the failure violates is always the same: identifiers and small primitives in saved state, everything else from the source of truth. A screen that fails `am kill` fails the gate's restore item, full stop.

### Q103. A Compose screen flashes blank when navigating to it -- what causes the flash?

A blank flash means the destination composed with an empty or loading state for a frame or more. The causes are a state that starts empty, a missing `initialValue` (Q32), or heavy composition on first entry -- each has a distinct fix.

1. Confirm which state renders first: log or preview the initial `UiState` -- if it is `Loading` with a blank branch, the flash is by construction.
2. Give the state machine a non-blank loading branch -- skeleton or cached content, never empty (R-AND-13).
3. Seed from the shared store: if the source is already loaded elsewhere, `replay = 1` or the repository's cache renders content immediately (Q30, Q42).
4. Measure composition cost on first entry (Q61's trace): a 200 ms composition is a perf fix, not a state fix.
5. Verify with the navigation test from Q96 step 5 -- assert the first displayed node is content, not blank.

Blank-until-loaded is a state-modeling bug wearing a performance costume: the flash disappears when the state machine has a real loading branch. Only fix composition cost after the state renders something.

### Q104. The test suite slowed down massively -- how do I find the regression?

Suites slow down by accumulation, usually a few tests that started sleeping, spinning, or building heavy fixtures. Measure first: per-test timings from the runner or CI split out the offenders, and the fix is usually deletion.

1. Get per-test durations (Gradle's test report or CI timings); sort descending -- the tail is the story.
2. Hunt the sleep-and-poll pattern: `Thread.sleep`, `runBlocking { delay }` without virtual time (Q48), retry loops -- replace with virtual time or semantics waits (Q49).
3. Hunt heavyweight fixtures: a test that boots Spring-style graphs or real databases where an in-memory or fake suffices (Q50, Q55).
4. Check for accidental integration tests: anything touching the network or a real file system moved to the right tier or got deleted (Q47).
5. Set a suite budget in CI with a visible number; without a number, the tail grows back within a quarter.

The pyramid is the budget: thousands of JVM microseconds, dozens of ViewModels, a handful of UI tests (R-AND-49). A slow suite is skipped by humans long before it is deleted on purpose.

### Q105. The emulator and the device disagree -- which one is right?

Neither is "right"; they are different environments, and the disagreement names the environment-dependent code. The device class decides for shipping questions; the emulator decides for reproducibility and automation.

1. Characterize the disagreement: timing, permissions, hardware feature, OEM behavior -- each has a different owner.
2. Timing disagreements: trust the reference device class for perf answers (Q59, Q84); the emulator's clock and GPU are not the product environment.
3. Permission and hardware disagreements: the device wins -- emulator quirks in biometrics, camera, or radios are test conveniences, not facts.
4. Reproducibility disagreements: the emulator wins -- pin the image, and the reproducing environment becomes the regression test (Q87's managed devices).
5. If a test passes on one and fails on the other, the test asserts on environment, not behavior -- make the environment explicit in the test setup (Q51).

The gate's habits compress to this answer: reproduce on the reference device class before trusting a measurement, reproduce on the release variant before trusting a behavior. Everything else is environment-specific noise until proven otherwise.

### Q106. Network calls succeed in debug but fail in release -- what changes?

Release changes the network stack in four ways: certificate trust, pinning, proxy absence, and cleartext policy. Debug conveniences are the usual culprits, and each one has a release-only failure mode (R-AND-36).

1. Cleartext: debug config may permit `http://`; release forbids it (Q70) -- any hard-coded `http://` in a data source fails only in release.
2. User certificates: debug overrides trust user-installed CAs (Q70's `debug-overrides`); release trusts system CAs only -- a corporate MITM proxy works in debug and fails in release by design.
3. Pinning: a pin on a rotating cert without a backup key (Q44) starts failing when the server rotates -- check the failure is a pin mismatch in the stack trace.
4. Proxy absence: debug wiring routes through an inspection proxy (Q45); release goes direct -- a firewall-only environment behaves differently.
5. Verify with the release artifact, not the debug one: the workflow's cleartext attempt and pin rotation checks are release-variant evidence.

The class rule: every debug-only network convenience must have a release story, or it will surface as a field incident (Q82's variant-config branch). Release network behavior is verified on the release artifact -- debug evidence is inadmissible.

### Q107. The crash trace has no Kotlin frames -- how do I read a native crash?

A crash with no Kotlin stack is a native crash: the tombstone names the signal, the faulting library, and the native backtrace. Read it as a three-question trace -- which signal, which library, which thread -- before assuming it is your bug.

1. Signal first: SIGSEGV and SIGABRT dominate -- SIGABRT often comes from an SDK's own assertion, SIGSEGV from memory misuse or a null pointer in JNI code.
2. Library second: the backtrace's top frames name the `.so` -- a vendor library is a vendor ticket with your reproduction steps, not a Kotlin bug hunt.
3. Thread third: the crashing thread and its state tell you whether it was your worker, a render thread, or an SDK callback thread.
4. Reproduce with the native debug symbols for your own libraries uploaded alongside the Java mapping -- native frames deobfuscate separately (R-AND-60).
5. Check the Play Console's native-crash cluster separately from the JVM one; they bucket differently and the device families differ (Q101).
6. If the fault is in your JNI boundary, the usual suspects are mismatched lifetimes -- a native pointer outliving its Java owner is Q62's leak with worse symptoms.

Native crashes are rarer but louder: users see them as hard closes, and vitals weights them heavily. The dashboard's library-level grouping (Q88's mapping discipline applies to debug symbols too) is the fastest route from cluster to owner.

### Q108. A crash loop after an update -- what is the first-hour playbook?

A crash loop means the app crashes before the user can act, and every launch retries the same broken path. The playbook is containment, then diagnosis, and the containment tools are rollout and not code.

1. Halt the staged rollout immediately; for a full rollout, ship the fix as fast as possible or pull the release from the channel.
2. Identify the crash site from the deobfuscated top frame (Q88) -- startup crash loops are almost always Application, DI graph, or first-screen init.
3. Check whether the loop is user-blocking or path-blocking: if one feature crashes on entry but the app opens, the severity class differs (Q97).
4. Reconcile what changed at startup: new initializer, new migration (Q91), new required permission, new foreground-service type (Q80's audit).
5. Ship the fix; verify the loop breaks on the crash-reported cohort before declaring the incident closed.

The durable lesson is the gate's startup-smoke item: cold start on the release artifact, on the reference device, every release (Q61). A crash loop that reaches users is a release-verification failure first and a code bug second.

### Q109. A startup crash happens on one OEM only -- how do I diagnose it?

OEM-specific startup crashes are usually an OEM-specific component: a different `Application` lifecycle order, a permission auto-grant, or a background restriction firing earlier. Diagnose from the stack's OEM fingerprints, then generalize the guard.

1. Read the stack for OEM classes: their presence tells you which OEM component fired and when relative to yours.
2. Check initialization order assumptions: providers, `Application.onCreate`, and first activity differ in order across OEMs -- never assume one order.
3. Check auto-granted permissions: some OEM ROMs pre-grant, which changes init paths that "request then use".
4. Guard generically: defensive initialization with an explicit fallback, not an OEM brand check -- brand checks rot with every ROM update (Q101).
5. Verify on the vendor's emulator profile or a real device of that family before closing; the cluster rate is the evidence (Q101, Q107).

The class rule is LAW-14: audit what the platform guarantees, guard what it does not. An OEM-only crash that survives one ROM update unexamined becomes three.

### Q110. Retrofit returns 200 but the body is null -- why?

A null body on success means the server answered with an empty body, or the envelope type hid it: `Response<T>` succeeds on 204 and 205 with a null body by contract. The fix is explicit emptiness handling, not a `!!`.

1. Check the endpoint's real responses: 204 No Content and 205 Reset Content arrive as successful `Response` with a null body -- model them.
2. Prefer `Unit` or a wrapper for body-less endpoints: `suspend fun logout(): Response<Unit>` makes emptiness a type, not a surprise.
3. For envelope APIs, make the envelope nullable-aware in the DTO (Q41) and map the null case into a domain result, never into a crash.
4. Test the wire shape: a contract fixture with the empty response decodes through the same path (Q54) -- the null body case belongs in the fixture set.
5. Map at the repository boundary (Q40): `null` body becomes a domain reason like `Reason.NoContent`, and the UI decides what empty means.

The anti-pattern this question prevents is `body()!!` -- the crash report it produces is always filed from production, never from review. Emptiness is a domain state; give it a name in the sealed result.

### Q111. A Room query returns nothing though the data exists -- what do I check?

Empty-result bugs live in four places: the where clause, the type converters, the thread you queried from, and the table you think you wrote to. Check them in order; the first three are mechanical.

1. The where clause: log the actual bound parameters -- a null filter argument silently matches nothing.
2. Type converters: a mismatched enum or timestamp round-trip (stored in UTC, queried in local time) filters out every row -- verify with a direct `SELECT` from the debug database.
3. The write path: confirm the upsert wrote the rows you expect; two DAOs for one table is the classic split-brain (Q92's single-writer rule).
4. Return type: a one-shot `suspend` read versus an observed `Flow` -- if the test reads once but the write lands after, the result is empty (Q48's virtual time fixes the ordering).
5. Contract-test the query: a fixture database with known rows and an assertion on the result set (Q50's in-memory Room tests) makes the case fail in CI instead of in a sprint review.

If the direct `SELECT` shows rows and the query still returns nothing, the converter is almost always the culprit. Topic 12 in the examples file shows the converter patterns that avoid the whole class.

### Q112. JVM tests fail only on CI -- what is environment-dependent?

JVM tests that pass locally and fail on CI are reading the environment: timezone, locale, file system, or parallelism. The fix is to make the environment explicit in the test, which also makes it reproducible on every machine.

1. Time: any test touching dates without an injected clock fails across zones -- inject the clock (R-AND-47) and pin the zone in the test.
2. Locale: number and date formatting differ between CI's POSIX locale and your dev machine -- pin `Locale` in the test or the formatter under test.
3. File system: case-sensitive paths on CI Linux versus case-insensitive locally -- use temp directories from the test framework, never relative paths.
4. Parallelism: tests sharing static state or files race under CI parallelism -- isolate state or serialize the offenders (Q51's sharing rule).
5. Order: tests that depended on execution order fail when the runner orders differently -- each test seeds its own world (Q51 step 4).

The general rule from R-AND-47: dispatchers, clocks, and random seeds are injected, and CI is just another caller. A test that needs the right machine is a flake that has not been caught yet.

### Q113. Lint fails the build after a dependency update -- what changed?

A dependency update can bring new lint checks, new transitive APIs that trigger existing checks, or a metadata change that switches a check on. The failure is usually informative -- read it as an audit, not as noise.

1. Read the check id and its baseline status: a new check id means the update shipped new rules; an old check firing means new code paths entered the graph.
2. Fix or suppress deliberately: real findings get fixed; false positives get a documented suppression with a reason, never a bare disable.
3. Check for a lint baseline: if the project uses one, regenerate it explicitly in the PR -- a silently regenerated baseline can hide real findings (Q90's lying-build rule applies).
4. Verify severity wiring: warnings-as-errors configs make the new warnings block; decide whether the new check deserves error level or warning level -- deliberately.
5. Record the decision in the PR: the lint config is a contract, and every change to it is reviewable (LAW-14's audit habit).

The productive reflex is the opposite of disabling: a new check that fires means the update taught the tool something new about your code. Q85's one-axis-per-PR rule keeps the cause identifiable.

### Q114. A Compose preview renders blank -- what is it telling me?

A blank preview is almost always a missing parameter value, a theme that only resolves at runtime, or a preview function calling the stateful slot. The preview is doing its job -- it found a state the screen cannot render standalone.

1. Check what you passed: a nullable or default-constructed `UiState` that maps to an empty branch renders empty -- pass a real modeled state (R-AND-19).
2. Check for runtime-only dependencies: `LocalContext` reads, `hiltViewModel()`, or platform services in the stateless part -- those belong in the slot (Q14, Q21).
3. Check the theme: wrap previews in the app theme explicitly; without it, colors and typography can resolve to nothing visible.
4. Check interactive mode errors in the panel -- an exception in a lambda or a bad `Saver` surfaces there first.
5. Fix the layering, not the preview: if the composable cannot render without the ViewModel, the slot/content split is broken (Q21's mechanical test).

Previews are the fastest feedback loop in the stack (LAW-12) -- a blank one is the loop reporting that the composable is not a pure function of its parameters. Fix the purity and the preview fixes itself.

### Q115. The APK installs on some devices but not others -- what gates installation?

Install-time gates are manifest and packaging properties: minSdk, ABI availability, split mismatches, and signature scheme support. The device that refuses tells you which gate fired if you read its installer output.

1. minSdk: the device below the floor refuses -- expected, and the store filters it; the interesting cases are the rest.
2. ABI: a sideloaded APK without the device's ABI fails to install; the Play delivery path should never hit it -- check what was actually distributed (Q100's ABI audit).
3. Signature scheme: older devices reject signatures they cannot verify -- the v2/v3/v4 scheme set must cover the supported floor.
4. Split mismatch: sideloading a single split of an AAB-built app fails on devices needing another split -- distribute bundles, not loose splits.
5. Installer output: `adb install -r` on the failing device prints the exact reason (`INSTALL_FAILED_...`) -- the reason names the gate, so read it first.

Store-distributed installs failing usually trace to packaging, not manifest; sideloaded failures trace to the opposite. Either way the device's installer log is the evidence -- guesses install nowhere.

### Q116. A scheduled exact alarm never fires -- why?

Exact alarms are permission-gated, OEM-throttled, and Doze-deferred; "never fired" is usually one of the three. Diagnose from the alarm manager's own state before touching code.

1. Permission: exact alarms need `SCHEDULE_EXACT_ALARM` or `USE_EXACT_ALARM` and, since API 33, user approval for the former -- check `canScheduleExactAlarms()` and the settings path you offer when it is denied (Q80's behavior-change audit).
2. OEM throttle: aggressive battery managers kill exact alarms on several OEMs -- test with the OEM's battery settings at their defaults, not with optimization disabled (Q101).
3. Doze: alarms defer in deep doze by design; if the feature tolerates deferral, do not schedule exact at all -- `setAndAllowWhileIdle` or WorkManager covers it.
4. Verify the registration: `adb shell dumpsys alarm` lists your pending alarms and their windows -- if the alarm is absent, registration failed, not the firing.
5. Design check: Q98's constraint logic applies -- if the user expectation survives "later", the job is not an exact alarm feature.

Exact alarms are the sharpest tool in the scheduling drawer: high guarantee, high user cost. The workflow's background-job runbook (workflow 7) carries the decision table between WorkManager, exact alarms, and push-triggered work.

### Q117. Back press closes the app instead of navigating -- what is misconfigured?

Back-to-exit instead of back-to-navigate means the back stack lost the previous destination: a popped root, a nav graph rebuilt per screen, or a `popUpTo` that removed history. The back stack state, not the gesture, is the bug.

1. Print the back stack on the failing screen (`NavController.currentBackStack` in debug) -- the missing entry names the break.
2. Check `popUpTo` usage: a `popUpTo(route) { inclusive = true }` on a forward navigation deletes the return path by definition.
3. Check launch behavior: recreating the activity on relaunch or a single-task manifest setup can start a fresh stack (Q80's behavior-change audit).
4. Check tabbed navigation: back from a tab should pop within the graph, not pop the graph -- nested graph boundaries decide this.
5. Test the path with the system gesture (Q22) and assert the expected destination in a navigation test (Q96 step 5).

The principle is Q4's: navigation structure lives in one place, so the back stack is inspectable and testable instead of emergent. A back stack that surprises the user is a stack that surprises the reviewer too.

### Q118. Adding a library breaks the build with duplicate-class errors -- the quick path?

Duplicate classes mean two dependency paths deliver one artifact, usually through family drift (two versions of the same library via different routes). The quick path is diagnose, align at the family level, and record (Q76).

1. Read the duplicate-class error: it names the artifact and both versions -- that is the diagnosis for most cases.
2. `dependencyInsight --dependency <name>` shows both pull paths; the deeper one is usually the stale one.
3. Align via the family BOM or the version catalog constraint rather than excluding one path -- exclusions rot silently (Q77).
4. If the family has no BOM, add a strict constraint on the artifact so every path resolves to one version -- deliberately, with a comment.
5. Re-run the full build, not just the failing module -- duplicate classes surface across the graph.

The failure to avoid is the fix that works: `exclude` on one path hides the conflict until the next dependency joins it. Alignment at the family level is the durable shape, and the catalog comment is the memory.

### Q119. The same bug keeps coming back -- how do I break the regression loop?

A recurring bug means the fix addressed the symptom, and nothing in the system remembers the lesson. Breaking the loop means converting the incident into one artifact that fails fast: a test, a rule, or a gate item.

1. Name the invariant the bug violated, in one sentence -- "refresh must not clear the cache", "cancellation must not be swallowed".
2. Write the test that fails without the fix: if the invariant is testable, this is a JVM test (Q48, Q55); if it is UI-visible, a Compose test (Q49).
3. If the invariant is mechanical but untestable in code, add or point to a rule in the catalog with a grep recipe (the rules catalog's section 13 pattern).
4. If the invariant is procedural, add it to the relevant workflow or gate checklist so the next review runs it (Q56's evidence shape).
5. Re-run the loop check: the next two PRs that touch the area should trip the new net if they regress -- if they do not trip it, the net is not wired.

One artifact per incident is the discipline; a postmortem without an artifact is a story, not a fix. The pack's structure exists exactly for this: tests, rules, and gates are where lessons accumulate instead of evaporating.

### Q120. Profiling shows nothing wrong, but users report slowness -- where is the gap?

Field slowness that the lab cannot reproduce is an environment gap: device class, network reality, thermal state, or process priority. The lab measures a scenario; the field is a distribution over scenarios -- find the scenario your lab skipped.

1. Segment the vitals or RUM data by device class, OS version, and network type -- the slow cohort is usually a tier, not a bug ticket.
2. Compare your lab scenario to the report: cold start from a notification, first run after install, background restore -- each is a different startup path (Q83's field variables).
3. Check thermal and battery saver states: throttled clocks halve your frame budget; labs do not run throttled (Q84's environment rebuild).
4. Check startup work that varies with data: a large cache, a large account, a long sync queue -- the heavy-user scenario is the one labs skip.
5. Add the missing scenario to the lab as a Macrobenchmark case; field reports drive lab coverage, which is how the gap closes over time.

The rule the gate map names twice applies here: reproduce on the reference device class and on the release variant -- and now also in the user's state, not just the tester's. Field slowness is a scenario gap until proven a code gap.

### Q121. Everything else failed -- what is the escalation and bisect procedure?

When diagnosis stalls, the procedure is bisect, minimize, timebox. Heroic debugging is a schedule risk; the procedure converts a mystery into either a culprit or a mitigation decision with evidence attached.

1. Stabilize the reproduction first: deterministic input, fixed device, scripted steps -- a flaky repro kills bisection (Q105's environment rule).
2. Bisect with `git bisect` across the release range using the repro script; each step is a build plus run, so script both.
3. Minimize in parallel: strip the repro to the smallest screen or module that still fails -- the minimizer usually finds the cause before the bisect lands.
4. Timebox explicitly: a day for a blocker, half a day for high severity; at the deadline, mitigate (rollback, flag off, hotfix) and keep investigating with the pressure off.
5. Escalate with evidence: bisect range, minimal repro, and what was excluded -- an escalation package, not a feeling.

Rollback is a decision, not a defeat: shipping users the previous build while investigating is almost always right for blockers. The execution record's rollback section is the template for the call.

### Q122. What goes into the incident record so the next person is faster?

The record is where diagnosis becomes organizational memory: symptoms, environment, diagnostic path, root cause, and the artifact that prevents recurrence. A record without the path taken teaches nobody anything.

1. Symptom and scope: what users saw, which cohort, which release -- links to the dashboard clusters (Q97, Q101).
2. Environment: device class, build variant, data shape -- the three variables that made it reproducible (Q105).
3. Diagnostic path: what was checked and excluded, in order -- including the dead ends, which save the next person hours.
4. Root cause in one sentence: the invariant violated (Q119 step 1).
5. The artifact: test, rule, or gate item that now fails fast, with a link (Q119 step 5).

The record lives next to the workflow execution records, not in a chat thread. The difference between a team that repeats incidents and one that does not is whether step three is ever written down.

### Q123. Data loss reports after an update -- lost write or sync conflict?

"Lost data" reports split into lost writes (data never reached the store), overwritten writes (two writers, one survived), and sync conflicts (two devices, one truth won). The diagnosis differs completely, so classify before touching code.

1. Reproduce the report's path: what did the user do, on which screen, with which connectivity -- the write path first (Q92's chain).
2. Lost write: check for a swallowed exception or a fire-and-forget write with no completion signal -- unacknowledged writes are unlogged losses (R-AND-32's wrapping rule).
3. Overwrite: check for two writers to one table -- the split-brain DAO or a global object (R-AND-10) -- and the last-write-wins semantics that made one side vanish.
4. Sync conflict: the server's resolution policy is the truth source; the client-side merge log (if any) names what conflicted and which side won.
5. Recover what is recoverable, then fix the writer discipline: one owner per fact, explicit conflict policy, and a test at the conflict boundary (Q55's fakes make this a JVM test).

The gate's offline-render evidence (workflow 3) exists to catch the lost-write half before release. The conflict half is a design decision -- Q42's repository spine and the sync workflow carry it.

### Q124. A feature flag is stuck on for some users -- how do I debug flag evaluation?

Stuck flags are evaluation-order or caching bugs: a flag read once and cached, a read before the config source is ready (Q99), or two flag systems disagreeing. Trace the read path for one affected user cohort.

1. Find the read: is the flag read per launch, per session, or per call? A cached read at startup explains "stuck since install".
2. Check the source readiness: a config fetch that lands after first read leaves the default in place for that session (Q92's observation rule).
3. Check for two sources: a remote config and a local default both writable -- two writers again (R-AND-10); one source of truth, one fallback policy.
4. Check cohort semantics: "stuck on for some users" is usually "stuck on for the cohort whose fetch never succeeded" -- connectivity, region, or a stale cached config with no TTL.
5. Fix with an explicit evaluation contract: flags are flows, defaults are documented, staleness has a bound, and the UI observes rather than snapshots.

Flags are state like any other: the single-source law applies to them too (LAW-03). A flag system without a staleness bound is a permanent A/B test nobody signed off on.

### Q125. An emulator image update broke CI tests -- what is the recovery path?

Image updates change the environment under the tests, and the failures are usually system behaviors, not app bugs. Treat it like the AGP upgrade (Q85): pin back, read the changelog, upgrade deliberately.

1. Pin the image version in CI configuration so "latest" is never the version under test -- the pin is the fix and the prevention.
2. Read the image's release notes for behavior changes: permission dialogs, animation defaults, locale, security prompts.
3. Fix tests that asserted environment details they did not set -- the update revealed undeclared assumptions (Q51 step 2, Q105).
4. Prefer Gradle Managed Devices or a pinned image reference so the environment is code, reviewed like code.
5. Re-enable updates on a schedule with the full suite in CI -- an environment that never updates rots into a bigger surprise later.

The general shape is Q85's: one axis per PR, full suite as the gate. Environment changes that ship silently are incidents with a changelog.

### Q126. The app opens on the wrong tab after restore -- what restored badly?

Wrong-tab-after-restore is a saved-state bug: the tab index was saved but the mapping from index to tab changed, or the save captured a transient state (Q102's taxonomy). The fix is to save meaning, not positions.

1. Identify what was saved: an index, an enum, an id -- indices break when the tab list changes between versions; ids survive (LAW-04's small-primitives rule).
2. Check for transient state in saved state: a "selected tab during a loading animation" is transient -- save the durable selection only.
3. Check the restore path: `SavedStateHandle` and `rememberSaveable` restore into defaults that must be validated -- an out-of-range index needs a fallback, not a crash.
4. Distinguish restore from relaunch: a cold relaunch with no saved state should open the default tab by design; only true restores preserve selection.
5. Test it: `am kill` with the tab selected, reopen, assert the tab (Q102 step 1) -- one adb command guards the class.

Saved state is a contract between versions: what you save today must mean the same thing after an update (LAW-04, LAW-14). Meaning survives versioning; positions do not.

### Q127. The release build logs nothing -- where did my logs go?

They went where the rules put them: verbose levels stripped at build time, surviving logs redacted and routed to breadcrumbs, nothing on logcat (R-AND-41). "No logs in release" is the success state; the question is whether you have the evidence you need without them.

1. Confirm the stripping is intended: the release transform removes debug-level logs (Q72); `Log.w` and above survive by design.
2. Check what replaced them: crash breadcrumbs carry the context (Q72's redacted path), vitals carry the performance story (Q97).
3. If a release investigation needs more, add targeted breadcrumbs behind a feature flag -- never re-enable verbose logging in release.
4. Verify evidence quality without logs: the workflow's release verification produces artifacts (cold start, smoke pass) that answer "did it work" better than logs would.
5. Debug the user's session through dashboards, not logcat: mapping-backed traces (Q88) and vitals clusters are the release debugging surface.

The reflex to check is "log it so we can debug later" -- in release, logs are a liability (R-AND-41), and evidence is a build-time artifact instead. Q45 and Q72 are the two halves of this design.

### Q128. Users are stuck on an old version -- how do I handle forced upgrade paths?

Stuck cohorts happen when a version blocks on a dead backend contract or a broken migration. The upgrade path is a product decision with a technical floor: know which versions you support and what forces the move.

1. Detect the stuck cohort: dashboard segmentation by app version shows the plateau -- and the version's backend dependency tells you when it hard-stops.
2. Decide the enforcement level: informational banner, soft block with update link, hard block for versions that cannot work (dead API, broken migration Q91).
3. Ship the block through a backend-controlled config so it can be tuned without a release -- a hard-coded min version is a one-way door.
4. Message honestly: the block screen states what broke and links the store; a silent crash-restart loop is the worst version of this screen (Q108).
5. Audit the min-version decision per release (Q80's yearly minSdk review covers the same trade on the other side).

The planning point is upstream: backend contracts need sunset windows that match app-version adoption, or every API removal becomes a forced-upgrade incident. The cohort graph is the input to that calendar.

### Q129. A worker's result is lost when the process dies mid-run -- how do I make background writes durable?

A worker whose output lives only in memory loses it to process death -- the run itself survives (WorkManager retries), but the result does not. Durability means writing results to durable storage inside the run, not returning them to memory.

1. Write incrementally: the worker persists partial results to the database as it goes, so a retry resumes instead of restarting (R-AND-07's store-as-truth rule).
2. Model resumability: idempotent steps or a progress column -- the retry path must distinguish "not started", "partially done", "done" (Q91's migration thinking).
3. Return values are for observation, not durability: `Result.success` and progress flows inform the UI; the database holds the state.
4. Test the death: kill the process mid-run in an instrumented test or by hand -- the resumed run must converge to the same end state.
5. Check the retry contract: backoff policy and constraints mean a retry may land hours later; the feature must tolerate that window or escalate to foreground work.

The general law is LAW-07's escape hatch from the other side: work that must survive runs in a scope that survives, and its state survives in storage. Memory is not a durability layer anywhere in the app.

### Q130. Two devices show different data after sync -- how do I triage the conflict?

Divergent devices are a conflict-resolution question: which side won, why, and whether the policy matches what the user was told. The triage is server-first, because the server arbitrates.

1. Identify the facts: both devices' last-sync times and the operations in flight -- the sync log (if any) or the server's change history names the conflict pair.
2. Read the resolution policy: last-write-wins, field-level merge, or user-prompted -- and confirm the losing device was told (the UI's conflict state is R-AND-13 territory).
3. Classify the expectation gap: users expect text to merge and toggles to pick a side; if the policy disagrees with the expectation, the policy is the bug (LAW-03's "one authoritative owner per fact").
4. Reproduce in a test: two fakes writing conflicting values into the merge boundary (Q55) -- the policy becomes a tested unit.
5. Recover the losing data if the policy allows: soft-delete columns and audit trails make "lost" recoverable; absence of both is a design finding.

Conflicts are not bugs; unannounced conflict outcomes are. The reference for the design is the offline-first composition in the rules (R-AND-39) and the sync workflow's conflict section.

### Q131. A screen breaks only with specific data sizes -- long text, huge lists, empty everything -- how do I test for that?

Data-shape bugs are the QA classics: long strings, empty lists, thousands of rows, RTL text, and 1.3x font scale. The fix is to make these shapes part of the modeled states rather than ad-hoc QA discoveries (R-AND-13, LAW-12).

1. Enumerate the shapes per screen: empty, one, typical, max (the API's real limit), malformed (the API's worst case), and the localization long-string.
2. Model the limits in the domain: if the API can return 10,000 rows, the state says so, and the list paginates (Q46) -- "works with 50 rows" is not a state, it is a hope.
3. Add the shapes to previews and screenshots (Q20, Q53): the max-shape preview catches overflow at a glance; the 1.3x screenshot catches truncation.
4. Add the shapes to contract tests (Q54): the malformed fixture decodes without crashing -- wire drift fails CI, not users.
5. Test the max shape on the reference low-end device (Q84): data size multiplies with device slowness, and the combination is the real user.

Data shape is a first-class dimension of every state model, equal to loading, error, and empty. A screen whose previews are all typical-shaped is a screen that has not been tested.

### Q132. The app hangs on exit -- the main thread is stuck in teardown -- why?

A hang on exit means teardown blocks: a synchronous close on the main thread, a waiting `runBlocking`, or a callback that never returns. The trace from the hang names the frame -- same discipline as the ANR (Q58).

1. Capture the hang's stack: an ANR trace, a debugger pause, or Perfetto -- the blocking frame is in `onDestroy`, `onCleared`, or process teardown.
2. Hunt synchronous teardown: `.close()` on a database or client on the main thread, `executor.shutdown()` awaited, `runBlocking` inside a callback (Q31's rule applies at teardown too).
3. Fix by making teardown asynchronous and non-blocking: scopes cancel, resources close on their own threads, and the process exit does not wait (LAW-07, LAW-09).
4. Check for a deadlock across teardown: a lock held by a background thread that teardown waits for -- the fix is ordering, not timeouts.
5. Test exit: finish the root activity in a test with StrictMode on (Q65) -- a teardown hang shows up as a strict-mode or ANR violation, not as a test failure.

Teardown is code like any other and gets the same thread discipline; "the app is exiting" is not an exemption from LAW-09. The hang usually disappears when the last `runBlocking` in the codebase does.

## 11. Where to go next

The FAQ is the shortest layer of the pack; the depth lives one relative link away in every direction.

- The laws: `../laws/android-architecture-laws.md` -- the reasons behind every answer here. LAW-01 through LAW-15 with the conflict table in section 3; when two answers seem to disagree, the law conflict table is the tiebreaker.
- The rules: `../rules/android-rule-catalog.md` -- the checkable contracts. Every answer above cites the rule it serves; section 13 of the catalog has the grep recipes that turn the mechanical rules into CI checks.
- The examples: `../examples/annotated-kotlin-examples.md` -- twelve annotated bad/good pairs. The topics named in the answers (Topic 1 through Topic 12) are the full demonstrations the FAQ summarizes.
- The gates: `../checklists/android-gate-checklists.md` -- section 19 maps every failing gate item to a diagnostic entry in this file; the map's rows are the fastest way into the troubleshooting group.
- The workflows: `../workflows/android-feature-workflows.md` and `../workflows/android-security-and-build-hardening.md` -- the runbooks behind the procedures summarized here, from new-screen end to end to the release train.
- The reference: `../references/android-compose-ui-states.md` -- the state catalog behind R-AND-13 and the state-modeling answers in the Compose group.
- The sources: `../sources/` -- the ecosystem, library, and platform references that anchor the version and API claims in the tooling answers.

When this FAQ and the rules disagree, the rules win and the FAQ gets a fix in the same PR -- that is how the pack stays one voice. New questions enter this file only with a citation: a rule, a law, a workflow, or a topic, so the FAQ grows as an index of the pack rather than as a second opinion.

## 12. Quick reference: symptom to starting point

The one-page index: find the symptom, start at the entry, follow its steps. Rows name the first entry to read, not the only one -- the group tables in the checklists' section 19 add the gate-item view of the same map.

| Symptom | Start at |
| --- | --- |
| Domain module pulls in Android classes | Q7 |
| Business logic needs the network | Q8 |
| Screen refetches on rotation | Q18, Q28 |
| Composable recomposes for nothing | Q15, Q66 |
| List rows animate the wrong item | Q16 |
| Snackbar or dialog fires twice | Q17 |
| Predictive back animation is gone | Q22 |
| Screen stuck on Loading | Q93, Q32 |
| Coroutine kept running after the screen died | Q33, Q5 |
| A flow refetches per collector | Q30 |
| Blocking call on the main thread | Q31, Q65 |
| Timeouts missing or requests hang forever | Q38 |
| Logged out under parallel requests | Q39 |
| Token or secret shipped in the client | Q67 |
| Cleartext or backup finding in review | Q70, Q71 |
| Logs leak in release | Q72, Q45 |
| Repackaging or cloning risk | Q73 |
| kapt or Hilt build failure | Q74, Q86 |
| Dependency version conflict | Q76, Q118 |
| Slow build or CI | Q78, Q104 |
| R8 broke the release | Q79, Q82 |
| SDK version choice | Q80 |
| Release shipping steps | Q81 |
| Release-only crash | Q82, Q106 |
| ANR, local or field | Q58, Q83 |
| Jank or scroll stutter | Q59, Q63, Q84 |
| Slow cold start | Q61, Q60 |
| Suspected memory leak | Q62, Q94 |
| Images hurt scroll or memory | Q64 |
| Flaky tests in CI | Q51, Q49, Q87 |
| Flaky test cannot be fixed this week | Q57, Q54 |
| Room migration failure | Q52, Q91 |
| Missing screenshot or preview coverage | Q53, Q20 |
| Wire change broke parsing | Q54, Q110 |
| Gate evidence unclear | Q56 |
| Garbled stack traces | Q88 |
| Build fails in CI only | Q89, Q112 |
| Incremental build lies | Q90 |
| Migration failed in production | Q91 |
| Stale data after a write | Q92, Q99 |
| OOM under pressure | Q94 |
| Push late or missing | Q95 |
| Deep link wrong screen | Q96, Q24 |
| Vitals spike mid-rollout | Q97 |
| WorkManager never runs or runs twice | Q98 |
| Stale default on cold start | Q99, Q92 |
| App size doubled | Q100 |
| Crash tied to one device family | Q101, Q109 |
| Lost state after process death | Q102, Q126 |
| Blank flash on navigation | Q103 |
| Emulator and device disagree | Q105 |
| Build broke after an AGP upgrade | Q85, Q113 |
| Crash loop after an update | Q108, Q97 |
| 200 but null body | Q110 |
| Room query returns nothing | Q111 |
| Preview renders blank | Q114 |
| APK refuses to install | Q115 |
| Exact alarm never fires | Q116 |
| Back press exits the app | Q117 |
| Duplicate class error | Q118 |
| The same bug keeps returning | Q119, Q122 |
| Field slowness, clean lab | Q120, Q105 |
| Everything else failed | Q121 |
| Flag stuck on | Q124 |
| Emulator image broke CI | Q125 |
| Worker result lost on process death | Q129 |
| Devices disagree after sync | Q130 |
| Breaks only with extreme data | Q131 |
| Hang on exit | Q132 |
| Timeouts missing on the client | Q38 |
| Retries duplicating orders | Q43 |
| Users stuck on an old version | Q128 |
| Update breaks existing installs | Q91, Q128 |

Two reading habits make this table work: reproduce on the reference device class and the release variant before trusting any diagnosis (Q105), and record the diagnostic path in the incident record (Q122) so the table keeps growing rows that are earned rather than guessed. When a symptom has no row yet, the fastest fix is to diagnose it once and add the row here -- the table is the FAQ's growth surface.

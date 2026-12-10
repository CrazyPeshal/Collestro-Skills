# Android Architecture Laws

Collestro Android — laws layer. Fifteen laws that govern how a Kotlin + Jetpack Compose app is structured, how state moves, how concurrency is scoped, and how the app behaves across the Android lifecycle. Laws are the non-negotiable statements in this knowledge base; rules, workflows, checklists, and examples all derive from them.

## Table of contents

- [1. How to use this file](#1-how-to-use-this-file)
- [2. Law index](#2-law-index)
- [3. Conflict resolution when laws collide](#3-conflict-resolution-when-laws-collide)
- [4. LAW-01 Unidirectional data flow](#4-law-01-unidirectional-data-flow)
- [5. LAW-02 State hoisting](#5-law-02-state-hoisting)
- [6. LAW-03 Single source of truth](#6-law-03-single-source-of-truth)
- [7. LAW-04 Process death](#7-law-04-process-death)
- [8. LAW-05 Lifecycle outlives components](#8-law-05-lifecycle-outlives-components)
- [9. LAW-06 Configuration change](#9-law-06-configuration-change)
- [10. LAW-07 Structured concurrency](#10-law-07-structured-concurrency)
- [11. LAW-08 Cancellation is cooperative](#11-law-08-cancellation-is-cooperative)
- [12. LAW-09 The main-thread law](#12-law-09-the-main-thread-law)
- [13. LAW-10 Composition locality](#13-law-10-composition-locality)
- [14. LAW-11 Stability](#14-law-11-stability)
- [15. LAW-12 Preview-driven design](#15-law-12-preview-driven-design)
- [16. LAW-13 Modularization thresholds](#16-law-13-modularization-thresholds)
- [17. LAW-14 Backward compatibility](#17-law-14-backward-compatibility)
- [18. LAW-15 Accessibility semantics](#18-law-15-accessibility-semantics)
- [19. Law application order and cross-references](#19-law-application-order-and-cross-references)
- [20. Law verification quick reference](#20-law-verification-quick-reference)
- [21. Where each law deepens](#21-where-each-law-deepens)
- [22. Worked cases: several laws applied together](#22-worked-cases-several-laws-applied-together)
- [23. Law enforcement automation](#23-law-enforcement-automation)
- [24. Summary of the laws layer](#24-summary-of-the-laws-layer)
- [25. Maintaining the laws layer](#25-maintaining-the-laws-layer)
- [26. Law decision cards](#26-law-decision-cards)

## 1. How to use this file

### 1.1 Purpose and scope

This file contains Android-specific laws: statements that hold for every Collestro Android project unless an explicit, recorded exception exists. They are written for a Kotlin + Jetpack Compose + coroutines/Flow codebase, which is the assumed baseline for the whole `collestro-android` skill. Where a law depends on a library detail, the deep reference files carry the detail and this file carries the principle.

Scope ends where another file begins:

- Server-side behavior, API contract design, and non-mobile clients are out of scope.
- Concrete library facts (OkHttp, Retrofit, Coil, Koin, Dagger, Paparazzi, Robolectric) live in `../sources/android-library-repos.md`.
- Sample-app and platform-repository facts live in `../sources/android-platform-repos.md`.
- Per-UI-state composition guidance lives in `../references/android-compose-ui-states.md`.
- Coroutines and Flow mechanics live in `coroutines-and-flow-depth.md` (same directory).
- Security and build hardening live in `../workflows/android-security-and-build-hardening.md`.

### 1.2 What a law is here

A law is a statement with a fixed evidentiary structure. It is not a style preference: each law exists because violating it produces a specific, repeatable failure mode (crash, leak, jank, lost state, inaccessible UI, or an untestable tangle). A law has:

1. A one-sentence statement, stated absolutely so that exceptions must be explicit.
2. An origin: where the constraint comes from (platform contract, framework design, or production experience).
3. A why-it-works rationale tied to a failure mode.
4. Application steps that convert the law into design decisions.
5. A good example and an anti-example, both compilable in spirit against Compose and coroutines.
6. Edge cases where the naive reading of the law needs adjustment.
7. Common mistakes seen in review.
8. Related laws and rules that chain with it.

### 1.3 How laws connect to the rest of the skill

- Every law maps to at least one numbered rule in `../rules/android-rule-catalog.md`. Rules are the checkable form; laws are the reason.
- Every law maps to at least one gate checklist in `../checklists/android-gate-checklists.md`. Gates ask "did you apply the law", with an evidence column.
- Workflows in `../workflows/android-feature-workflows.md` apply laws in sequence; they cite the law IDs at the decision points.
- Annotated code pairs in `../examples/annotated-kotlin-examples.md` demonstrate the good and anti-examples in more depth.

### 1.4 Reading order

New contributors read LAW-01 through LAW-09 in order: they describe the state and concurrency spine of the app. UI-focused contributors then read LAW-10 through LAW-15. Reviewers read section 3 (conflict resolution) plus the law index and jump directly to the law under question during review.

## 2. Law index

| ID | Law | One-line form | Primary failure mode it prevents |
| --- | --- | --- | --- |
| LAW-01 | Unidirectional data flow | State goes down, events go up, one writer. | Inconsistent UI state, untraceable mutation |
| LAW-02 | State hoisting | Lift state to the lowest common owner; leaves are stateless. | Reuse and preview/test dead ends |
| LAW-03 | Single source of truth | One authoritative owner per durable fact; everything else is a projection. | Divergent copies, stale screens |
| LAW-04 | Process death | Any process can die between any two lines. | Lost user state after restore |
| LAW-05 | Lifecycle outlives components | Scopes live longer than screens; scopes must not capture screens. | Memory leaks, stale-view crashes |
| LAW-06 | Configuration change | Recreate the UI, keep the state. | Data refetch, lost input, janky rotate |
| LAW-07 | Structured concurrency | No coroutine without a parent scope that cancels it. | Leaked background work, orphaned writes |
| LAW-08 | Cancellation is cooperative | Cancellation takes effect only where the code checks for it. | Zombie work, broken cancellation, swallowed interrupts |
| LAW-09 | The main-thread law | The main thread draws and dispatches; it never blocks. | ANR, jank, frozen UI |
| LAW-10 | Composition locality | Read state as close to its use as possible, ideally in lambdas. | Wide recomposition storms |
| LAW-11 | Stability | Composable parameters must be stable for skipping to work. | Full recomposition of unchanged trees |
| LAW-12 | Preview-driven design | Every state a screen can show must be previewable. | Late design feedback, untestable screens |
| LAW-13 | Modularization thresholds | Extract modules when a threshold is crossed, not on taste. | Build-time collapse or module sprawl |
| LAW-14 | Backward compatibility | Guard newer APIs; audit targetSdk behavior changes. | Crashes on old devices, regressions on new ones |
| LAW-15 | Accessibility semantics | Semantics are the API of the UI; ship complete role, label, state, actions. | Unusable app for assistive tech, untestable UI |

## 3. Conflict resolution when laws collide

### 3.1 Priority order

When two laws pull in opposite directions, apply this precedence:

1. **LAW-04 (process death) and LAW-05 (lifecycle outlives components) win.** They are platform contracts; violating them produces crashes and data loss that no design elegance justifies.
2. **LAW-09 (main-thread law) wins over performance micro-optimizations.** A blocking read is wrong even when it is "only 10 ms".
3. **LAW-01 through LAW-03 (data flow) win over convenience.** The single-writer discipline is what keeps every other property verifiable.
4. **LAW-07 and LAW-08 (concurrency) win over locality and stability optimizations.** A skipped recomposition is never worth a leaked coroutine.
5. **LAW-10 through LAW-15 are applied after correctness**, constrained by the laws above.

### 3.2 Common collisions and resolutions

| Collision | Resolution |
| --- | --- |
| LAW-02 (hoist to leaf) vs LAW-10 (read close to use) | Hoist ownership, not the read: the leaf receives a lambda or a deferred read; the owner keeps the write. |
| LAW-03 (DB is source of truth) vs LAW-09 (never block main) | Keep the DB as truth; make access async (`suspend` DAO, Flow). Never justify a main-thread read "because the DB is local". |
| LAW-04 (save everything) vs LAW-04 (saved state is small) | Save identifiers and small primitives in `SavedStateHandle`; rehydrate heavy content from the source of truth on restore. |
| LAW-07 (cancel with scope) vs "this upload must survive" | Work that must survive the screen does not run in the screen's scope: move it to an app-scoped repository, WorkManager, or a dedicated service per LAW-07's escape hatch. |
| LAW-10 (defer reads into lambdas) vs LAW-02 (stateless leaf needs values) | Prefer lambda-taking overloads on the leaf API; the stateless leaf stays stateless while the read stays deferred. |
| LAW-11 (stable params) vs honest modeling of mutable data | Fix the model (immutable copy, `ImmutableList`), never silence it with `@Immutable` on a mutable type. |
| LAW-13 (modularize) vs iteration speed on a small app | LAW-13's thresholds are part of the law; below threshold, stay single-module and keep package boundaries strict. |
| LAW-14 (guard new APIs) vs code cleanliness | The version check is part of the call site, not an afterthought; use small wrapper functions so call sites stay clean. |
| LAW-15 (full semantics) vs LAW-10 (minimal recomposition) | Semantics are set in the same composable that draws; do not add a wrapper composable solely for semantics. |
| Speed of LAW-12 previews vs CI time | Previews run on developer machines and in editor; only a curated subset becomes screenshot tests. |

### 3.3 Recording exceptions

An exception to a law is allowed only when:

1. The failure mode the law prevents is impossible in the specific context (state it concretely).
2. The exception is written in the pull request description and echoed in the code comment next to the violation, citing the law ID.
3. The exception has an expiry condition (for example, "until minSdk reaches 26").

Silent exceptions are review-blocking. The gate checklists in `../checklists/android-gate-checklists.md` ask for evidence per item precisely so exceptions surface during the gate instead of after release.

## 4. LAW-01 Unidirectional data flow

### 4.1 Statement

State flows down: the UI receives state as values and renders it. Events flow up: the UI sends user intent upward as function calls, never as in-place mutation. Every piece of screen state has exactly one writer, and that writer sits above the UI that displays it.

### 4.2 Origin

Derived from Elm and React architectures and adopted as the baseline of Google's Android architecture guidance: a `ViewModel` exposes an immutable UI state, the screen renders it, and user actions are callbacks the screen invokes. Compose's recomposition model makes this the natural fit: a composition is a function of state, so state must be the thing that changes.

### 4.3 Why it works

With one writer, every state change is attributable: you can log it, test it, and reproduce it. Screens become pure functions of `UiState`, so bugs reduce to "which state did we render" rather than "which of five writers mutated which flag". Recomposition correctness depends on this: Compose re-runs composition when the state it reads changes, which is only meaningful when state is the single representation of truth for the frame. Bidirectional or sideways mutation produces the classic failures: two widgets showing different values for the same fact, an event handled twice because two owners both reacted, and screens that cannot be tested without a live peer.

### 4.4 How to apply

1. Model each screen's state as a single immutable type (a `data class` or a `sealed interface`) — see `../references/android-compose-ui-states.md` for the state catalog.
2. Expose it from the `ViewModel` as `StateFlow<UiState>`; collect it in the screen with `collectAsStateWithLifecycle()`.
3. Define user intent as either discrete callback lambdas (`onRetry: () -> Unit`) or a sealed event interface handled in one place in the `ViewModel`.
4. The screen never holds the mutable version of the state; it receives values and functions.
5. Local, purely visual state (animation progress, text field text while typing) may live in the composable with `remember`, but it must not be a projection of ViewModel state; it is private state, not shared state.
6. One-shot events (navigation, snackbars, toasts) are events, not state: deliver them via a `Channel`/`SharedFlow` consumed once, and immediately mark them handled.

### 4.5 Good example

```kotlin
// ViewModel: the single writer of ProfileUiState.
class ProfileViewModel(
    private val observeProfile: ObserveProfileUseCase,
    private val refreshProfile: RefreshProfileUseCase,
) : ViewModel() {

    private val _uiState: StateFlow<ProfileUiState> = observeProfile()
        .map { profile -> ProfileUiState.Success(profile.toUiModel()) as ProfileUiState }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = ProfileUiState.Loading,
        )
    val uiState: StateFlow<ProfileUiState> = _uiState.asStateFlow()

    fun onRefresh() {
        viewModelScope.launch { refreshProfile() } // writes flow back down through the repository
    }
}

@Composable
fun ProfileRoute(
    viewModel: ProfileViewModel,
    onEditProfile: () -> Unit, // navigation event goes up, not sideways
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    ProfileScreen(
        state = state,           // state flows down
        onRefresh = viewModel::onRefresh,
        onEditProfile = onEditProfile,
    )
}
```

### 4.6 Anti-example

```kotlin
// BAD: three writers, sideways mutation, state scattered across owners.
class ProfileScreen : ComponentActivity() {
    private lateinit var adapter: ProfileAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        ProfileSessionCache.user?.let { adapter.submit(it) } // writer 1: screen reads a mutable singleton
        refreshButton.setOnClickListener {
            ProfileSessionCache.refresh { updated ->          // writer 2: callback mutates the singleton
                ProfileSessionCache.user = updated
                adapter.submit(updated)                        // screen also updates itself: writer 3
            }
        }
    }
}
```

The anti-example fails in review precisely: `ProfileSessionCache` is a second source of truth (violates LAW-03), the adapter and the cache can diverge (violates LAW-01), and nothing here survives process death (violates LAW-04).

### 4.7 Edge cases

- **Uncontrolled text fields.** Tracked text is local state in the leaf while the user types; on submit, the value goes up as an event. This is still unidirectional: the field owns a private scratch value, the ViewModel owns the committed value.
- **Animations.** Animation values are frame-local derived state; they stay local (LAW-10) and do not round-trip through the ViewModel.
- **High-frequency events.** Scroll offsets and drag deltas are state produced by the UI at high frequency. Keep them local; do not pump them into a ViewModel per frame.
- **Legacy screens.** During an incremental migration, a View-based screen can still follow the law by treating `ViewModel` state as the only writer and the View layer as read-only.

### 4.8 Common mistakes

- Exposing `MutableStateFlow` from the `ViewModel` instead of `.asStateFlow()`.
- Modeling events as `UiState` fields (`showToast: Boolean`) that must be manually reset and can replay after recomposition.
- Screens calling repositories directly, creating a second writer path.
- Mutating a shared mutable object that both the UI and the ViewModel read.

### 4.9 Related laws

LAW-02 (hoisting decides who owns each piece), LAW-03 (the writer must be the source of truth), LAW-04 (state must be restorable), LAW-10 (downstream reads stay local). Rules R-AND-02 and R-AND-11 are the checkable form; example topic 1 in `../examples/annotated-kotlin-examples.md` shows the contrast in full.

## 5. LAW-02 State hoisting

### 5.1 Statement

Every piece of state lives in the lowest common ancestor of all composables that need it, and no lower. Leaf composables are stateless: they take values in and send callbacks out.

### 5.2 Origin

The Compose state-hoisting pattern (`value: T, onValueChange: (T) -> Unit`), which itself descends from React's lifting state up. Compose makes stateless leaves cheap, so the pattern is the default rather than the exception.

### 5.3 Why it works

Stateless leaves are reusable: the same composable renders from any caller. They are previewable: a preview supplies values without a ViewModel. They are testable: a UI test drives state through callbacks instead of poking internals. And they keep state consistent: with one owner, two siblings cannot disagree about the same fact. The "lowest common ancestor" bound matters in the other direction too: hoisting state higher than needed widens recomposition scope (violates LAW-10) and pushes animation-frame state into slower layers.

### 5.4 How to apply

1. Ask for each state: who reads it and who writes it? If only one composable, keep it local with `remember`. If two or more, hoist to their common parent.
2. If the state outlives recomposition or configuration change, hoist further: `rememberSaveable` for UI-restorable state, the `ViewModel` for state that must survive configuration change and process death.
3. Give public, reusable composables a stateless signature; when convenient, also provide the stateful overload that wraps it with `remember`.
4. Write leaves as `(value, onValueChange)` pairs; never let a leaf fetch state from a singleton or a global.
5. When hoisting causes a wide invalidation, hoist the ownership but pass a deferred read (lambda) — see LAW-10.

### 5.5 Good example

```kotlin
// Stateless leaf: reusable, previewable, testable.
@Composable
fun QuantityStepper(
    quantity: Int,                       // state in
    onQuantityChange: (Int) -> Unit,     // events out
    modifier: Modifier = Modifier,
) {
    Row(modifier = modifier, verticalAlignment = Alignment.CenterVertically) {
        IconButton(onClick = { onQuantityChange((quantity - 1).coerceAtLeast(1)) }) {
            Icon(Icons.Default.Remove, contentDescription = stringResource(R.string.decrease))
        }
        Text(text = quantity.toString(), style = MaterialTheme.typography.titleMedium)
        IconButton(onClick = { onQuantityChange(quantity + 1) }) {
            Icon(Icons.Default.Add, contentDescription = stringResource(R.string.increase))
        }
    }
}

// Stateful convenience overload: owns the local state, delegates rendering.
@Composable
fun QuantityStepper(modifier: Modifier = Modifier) {
    var quantity by remember { mutableStateOf(1) }
    QuantityStepper(quantity = quantity, onQuantityChange = { quantity = it }, modifier = modifier)
}
```

### 5.6 Anti-example

```kotlin
// BAD: leaf reaches sideways into a global, two consumers diverge.
@Composable
fun QuantityStepper(modifier: Modifier = Modifier) {
    val quantity = CartStore.observable.quantity   // read from a mutable singleton
    Row(modifier = modifier) {
        IconButton(onClick = { CartStore.observable.decrement() }) { /* ... */ }
        Text(text = quantity.toString(), style = MaterialTheme.typography.titleMedium)
    }
}
```

This leaf cannot be previewed without initializing `CartStore`, cannot be unit-tested in isolation, and any second screen reading `CartStore` can disagree with this one about the quantity.

### 5.7 Edge cases

- **Scroll and list state.** `rememberLazyListState` lives with the list owner; if two widgets (list and a scroll-to-top button) share it, hoist it one level.
- **Animation state.** `animate*AsState` results are derived from a target value; hoist the target, keep the animated value local.
- **Passwords and sensitive scratch input.** Local state is acceptable until commit; avoid writing sensitive scratch text into savable state more than needed.
- **Hoisting to the ViewModel.** Do it when the state must survive configuration change or be shared across screens; do not do it for frame-rate state.

### 5.8 Common mistakes

- Hoisting everything to the `ViewModel`, making every keystroke a state emission.
- Keeping state in the leaf because hoisting "takes effort", then discovering a sibling needs it.
- Passing the whole `ViewModel` into a leaf instead of values and callbacks, which welds the leaf to one producer.
- Two overloads that drift: the stateful overload silently diverges from the stateless one.

### 5.9 Related laws

LAW-01 (the hoisted owner is the writer), LAW-10 (deferred reads keep hoisting cheap), LAW-11 (hoisted models must be stable), LAW-12 (stateless leaves are what make multi-state previews possible). Rule R-AND-14 is the checkable form.
## 6. LAW-03 Single source of truth

### 6.1 Statement

Every durable fact in the app has exactly one authoritative owner. Everything else that touches the fact holds a cache or a projection derived from that owner, and every write goes through the owner.

### 6.2 Origin

The "single source of truth" principle from Google's architecture guidance, realized concretely as: the local database (Room) is the source of truth for server-backed data, the repository owns the sync logic, and ViewModels hold projections. The principle predates Android (database normalization, Redux stores) but on Android it is sharpened by process death: memory is not durable, so an in-memory copy is by definition a cache, never the truth.

### 6.3 Why it works

Multiple owners produce divergence, and divergence is the root of a whole class of "ghost bugs": a screen shows data that the database does not have, a refresh silently overwrites one copy but not the other, and offline mode works for one screen and fails for another. With one owner, consistency is structural rather than enforced by discipline. It also makes offline-first trivial: the UI always renders the projection of the truth it has, and the truth gets updated whenever connectivity allows. Finally, it makes restore after process death free (LAW-04): rehydrating from the truth yields a correct screen without saving anything.

### 6.4 How to apply

1. Classify each fact: durable (user data, settings, cacheable server content) or ephemeral (in-flight form input, animation state, focused field).
2. Durable server-backed facts: owned by the local database. The repository is the only component that writes it, through a single write path.
3. Durable local facts (settings, flags): owned by DataStore. One `Repository` per domain, not per screen.
4. The `ViewModel` exposes a projection: a `Flow` derived from the repository. The ViewModel may cache the projection, not a private copy of the data.
5. Derived values (totals, filters, formatted labels) are computed at read time from the truth, not stored as parallel fields that must be kept in sync.
6. Two screens showing the same fact must observe the same source; if they need different shapes, they derive different projections from the same source.

### 6.5 Good example

```kotlin
class TaskRepository(
    private val taskDao: TaskDao,
    private val taskApi: TaskApi,
) {
    // The database is the source of truth; every reader observes this stream.
    fun observeTasks(): Flow<List<Task>> =
        taskDao.observeAll().map { rows -> rows.map(TaskEntity::toDomain) }

    // The single write path: fetch, merge, persist. Readers update via the DB stream.
    suspend fun refresh(): Result<Unit> = runCatching {
        val remote = taskApi.getTasks()
        taskDao.upsertAll(remote.map(TaskDto::toEntity))
    }
}

class TasksViewModel(private val repository: TaskRepository) : ViewModel() {
    // A projection, not a copy: caching means caching the Flow, never the list.
    val tasks: StateFlow<TasksUiState> = repository.observeTasks()
        .map { TasksUiState.Ready(it.map(Task::toUiModel)) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), TasksUiState.Loading)
}
```

### 6.6 Anti-example

```kotlin
// BAD: two owners, two write paths, guaranteed divergence.
class TaskRepository(private val api: TaskApi) {
    val memoryCache = mutableListOf<Task>()        // owner A: an in-memory list
    suspend fun refresh() { memoryCache.clear(); memoryCache += api.getTasks().map { it.toDomain() } }
}

class ArchivedTasksViewModel(private val api: TaskApi) : ViewModel() {  // owner B: bypasses the repository
    private val _tasks = MutableStateFlow<List<Task>>(emptyList())
    fun load() = viewModelScope.launch { _tasks.value = api.getTasks().map { it.toDomain() } }
}
```

Here a task archived in one screen still appears in another until both happen to refetch, and offline behavior depends on which owner was written last.

### 6.7 Edge cases

- **Form drafts.** Uncommitted input is ephemeral and lives in the `ViewModel` (`SavedStateHandle` for restore); it becomes durable only when submitted through the repository.
- **Pagination.** The database stores loaded pages; the pager owns the page tokens. Tokens are part of the truth if you must resume across process death.
- **Optimistic updates.** The optimistic change is applied through the same write path (to the truth), with a rollback write if the server rejects it; never via a parallel UI-only mutation.
- **Multiple devices.** The local truth is authoritative for display; conflict resolution with the server is a repository concern, not a UI concern.
- **Ephemeral caches that are legitimately caches** (image memory cache, decoded assets) are allowed, because nothing treats them as truth.

### 6.8 Common mistakes

- A `object SingletonCache` that screens write to directly, becoming a hidden second source of truth.
- Storing a fetched list in the `ViewModel` and also in the database, then merging them ad hoc.
- Two repositories owning overlapping tables with different sync logic.
- Deriving a value once and storing it (`isPremium = true`) instead of computing it from the truth on read.

### 6.9 Related laws

LAW-01 (the truth's writer is the only writer), LAW-04 (restore reads the truth), LAW-06 (configuration change does not invalidate the truth), LAW-07 (the write path runs in a structured scope). Rules R-AND-07 and R-AND-38; example topic 8 in `../examples/annotated-kotlin-examples.md`.

## 7. LAW-04 Process death

### 7.1 Statement

Any process can die between any two lines of code, and the app must behave correctly afterwards: state the user expects to persist is persisted, and state that is gone is either restored or gracefully re-obtained.

### 7.2 Origin

The Android platform contract: background processes are killed under memory pressure with no callback to the app, and the system may later restore the activity stack with saved instance state. This is not an edge case; it is the normal operating mode of a mobile OS. The framework provides `onSaveInstanceState`, `SavedStateHandle`, and `rememberSaveable` precisely because the default outcome is loss.

### 7.3 Why it works as a design law

Treating process death as guaranteed, rather than exceptional, forces the correct placement of every piece of state: identifiers and small primitives in saved state, content in the source of truth (LAW-03), transient scratch in memory with an explicit "it may vanish" label. Apps that internalize this law fail gracefully on restore (re-fetch, show retry) while apps that do not show blank screens, lose form input, crash on missing arguments, or worse: resurrect stale objects from process-lifetime singletons and show data that no longer matches the restored navigation stack.

### 7.4 How to apply

1. For every screen, write down what must survive process death: navigation arguments, scroll position, form drafts, in-progress selections. Each item gets a home: `SavedStateHandle`, `rememberSaveable`, or the database.
2. Navigation arguments go through `SavedStateHandle` in the `ViewModel`; never stash them in statics or in an `Application`-scoped object.
3. `rememberSaveable` for simple UI state; provide a custom `Saver` for non-parcelable types instead of dumping large objects.
4. Heavy content is never written into saved state; save the identifier and rehydrate from the repository on restore.
5. Treat every process-lifetime singleton as resettable: the app may be relaunched at any time, so `Application.onCreate` is not "first ever run", it is "every run".
6. In-flight work that must complete regardless of death goes to WorkManager; in-flight work tied to the screen is re-triggerable and the UI must render a retry path.
7. Test it: `adb shell am kill <package>` (or Studio's "Kill app and relaunch" in the Run configuration) after navigating deep into a screen and filling a form.

### 7.5 Good example

```kotlin
class CheckoutViewModel(
    savedStateHandle: SavedStateHandle,
    private val cartRepository: CartRepository,
) : ViewModel() {
    // Small, essential, restorable: identifiers and a draft field.
    val cartId: String = checkNotNull(savedStateHandle["cartId"])
    private val _note = savedStateHandle.getStateFlow(NOTE_KEY, "")
    val note: StateFlow<String> = _note.asStateFlow()

    fun onNoteChange(text: String) = savedStateHandle[NOTE_KEY] = text

    // Heavy content comes from the source of truth, not from saved state.
    val cart: StateFlow<CartUiState> = cartRepository.observeCart(cartId)
        .map { CartUiState.Ready(it.toUiModel()) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), CartUiState.Loading)

    private companion object { const val NOTE_KEY = "note" }
}

@Composable
fun CheckoutScreen(viewModel: CheckoutViewModel) {
    // Scroll position survives process death via rememberSaveable.
    val listState = rememberLazyListState() // LazyListState.Saver is applied by default
    val note by viewModel.note.collectAsStateWithLifecycle()
    LazyColumn(state = listState) { /* items rendering viewModel.cart */ }
}
```

### 7.6 Anti-example

```kotlin
// BAD: state lives where death can reach it, and restore relies on memory.
object CheckoutSession {
    var cartId: String? = null          // process-lifetime static: gone after death
    var draftNote: String? = null
}

class CheckoutActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val cartId = CheckoutSession.cartId ?: intent.getStringExtra("cartId") // works cold, broken on restore
        loadDraftIntoFields(CheckoutSession.draftNote)   // null after death: user input lost
    }
}
```

### 7.7 Edge cases

- **Large bitmaps or files.** Never in saved state (the binder transaction and the saved-state store have size limits); persist the file or the URI and restore the reference.
- **Restore with no data.** After death the database may still be empty (first sync never completed); the restored screen must show its loading or empty state, not crash.
- **Death during an optimistic write.** The truth holds the optimistic value; the retry/rollback path must run from restore, which is why optimistic writes belong to the repository, not the UI.
- **Multi-process apps.** Each process has its own singletons; the law applies per process.
- **`rememberSaveable` with custom types.** Use `autoSaver` with `@Parcelize` or an explicit `Saver`; an unsavable type throws at runtime, not at compile time.

### 7.8 Common mistakes

- Putting content objects into `SavedStateHandle` because it is convenient, then hitting `TransactionTooLargeException`.
- Assuming `rememberSaveable` covers nested custom classes without a `Saver`.
- Storing "current user" only in a process-lifetime singleton and then showing wrong data after restore.
- Never testing restore: the bug only reproduces on low-memory devices, so it reaches production unseen.

### 7.9 Related laws

LAW-03 (rehydration reads the truth), LAW-05 (process death is the extreme case of component lifetime), LAW-06 (configuration change is the mild case: same law, cheaper restore). Rules R-AND-09; workflow 1 (new screen) includes the restore verification step.

## 8. LAW-05 Lifecycle outlives components

### 8.1 Statement

UI components (activities, fragments, views, composables) live short, unpredictable lives. Any scope, callback, or stream that is shared or long-lived must not capture a UI component, and any work that must outlive a component must not run in that component's scope.

### 8.2 Origin

The oldest class of Android bugs: the static `Context` leak, the Handler posting to a destroyed view, the Rx subscription disposed on the wrong lifecycle, the `GlobalScope.launch` that touches a detached view. Lifecycle-aware coroutines (`viewModelScope`, `lifecycleScope`, `repeatOnLifecycle`) exist because this failure mode is universal.

### 8.3 Why it works

A shared scope (singleton, `GlobalScope`, an `Application`-level `CoroutineScope`) outlives every screen. The moment it captures an activity, a view, or a composable's state, it holds that component past its destruction: memory leaks accumulate on every navigation, and callbacks fire against destroyed components, producing crashes that reproduce rarely and randomly. Conversely, work running in a component's scope dies with the component; an upload launched in a fragment's scope dies with the fragment. Both directions of the mismatch are failures; the law fixes both by matching scope lifetime to work lifetime.

### 8.4 How to apply

1. Choose scope by work lifetime: screen-tied work in `viewModelScope`/`lifecycleScope`; app-tied work in a DI-provided `@ApplicationScope CoroutineScope`; system-deferred work in WorkManager.
2. Collect flows from the lifecycle only while visible: `repeatOnLifecycle(Lifecycle.State.STARTED)` in View code, `collectAsStateWithLifecycle()` in Compose.
3. Never pass an `Activity`, `Fragment`, `View`, or `Context` (other than application context) into a repository, singleton, or long-lived object.
4. Long-lived objects speak in callbacks, flows, and domain types; the UI layer bridges to components inside component-scoped code.
5. Guard callbacks that may arrive late: check `isActive` in coroutines and `lifecycle.currentState.isAtLeast` in View callbacks before touching a component.
6. In fragments, always use `viewLifecycleOwner` for view-bound observation, and clear view references in `onDestroyView`.

### 8.5 Good example

```kotlin
// Screen-tied collection: stops when the screen stops, resumes when it returns.
class OrdersFragment : Fragment() {
    private val viewModel: OrdersViewModel by viewModels()

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        viewLifecycleOwner.lifecycleScope.launch {
            viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
                launch { viewModel.uiState.collect { render(it) } }
                launch { viewModel.events.collect { handleEvent(it) } }
            }
        }
    }
}

// Work that must outlive the screen: app-scoped, no component captured.
@Singleton
class ReceiptUploader @Inject constructor(
    @ApplicationScope private val scope: CoroutineScope,
    private val api: ReceiptApi,
) {
    fun enqueue(receipt: Receipt) {
        scope.launch {           // survives navigation; captures only domain types
            api.upload(receipt.toDto())
        }
    }
}
```

### 8.6 Anti-example

```kotlin
// BAD: global scope captures the activity; work dies with the fragment.
object Analytics {
    fun track(view: Activity, event: String) {
        GlobalScope.launch {                       // scope outlives the activity
            delay(2_000)
            view.title = event                     // leaked activity, possibly destroyed
        }
    }
}

class UploadFragment : Fragment() {
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        lifecycleScope.launch { api.uploadHugeFile() }  // user navigates away: upload cancelled halfway
    }
}
```

### 8.7 Edge cases

- **Work that must survive the screen but not the process** (a short upload): app-scoped repository with its own scope, or `ProcessLifecycleOwner`-tied scope; for must-finish work use WorkManager (LAW-07 covers the decision).
- **Callbacks from SDKs that outlive the screen** (location updates, camera): unregister in the matching lifecycle callback or wrap with a lifecycle-aware flow.
- **Compose**: `LaunchedEffect` and `DisposableEffect` are the component-scoped tools; their lifetime is the composition, which can be shorter than the screen (item removal from a list).
- **App exit**: app-scoped coroutines die with the process anyway; durable work needs WorkManager, not just an app scope.

### 8.8 Common mistakes

- Collecting flows in `onCreate` without `repeatOnLifecycle`, so collection runs while the screen is in the background.
- Injecting an `Activity` context into a `@Singleton`.
- Using `viewLifecycleOwner.lifecycleScope` for work that must survive `onDestroyView`, or the reverse.
- Cancelling work that looks "stuck" by moving it to `GlobalScope` instead of choosing the right scope.

### 8.9 Related laws

LAW-07 (structured concurrency defines the scope options), LAW-08 (cancellation inside those scopes), LAW-04 (process death ends even app scopes). Rules R-AND-23, R-AND-26; example topic 4 in `../examples/annotated-kotlin-examples.md`.

## 9. LAW-06 Configuration change

### 9.1 Statement

A configuration change replaces UI components and keeps the process: the View/Composition layer is rebuilt, ViewModels and saved state persist, and data is not refetched. The app must be correct across rotation, dark-mode change, locale change, font-scale change, and window resize without special-casing any of them.

### 9.2 Origin

The Android recreation contract: any configuration change (declared or not) destroys and recreates activities and compositions. The `ViewModel` survives recreation exactly so that this transition is cheap. `android:configChanges` exists for the rare, measured exceptions, and its misuse is a documented anti-pattern.

### 9.3 Why it works

If state lives in the ViewModel (LAW-02, LAW-03), recreation is invisible: the new components observe the same state. If state lives in components, every configuration change loses it, and every screen needs bespoke repair code — which then breaks for the configuration change nobody tested (locale switch, fold unfold, split-screen resize). Refetch-on-rotate is the visible symptom: network calls double, animations restart, scroll jumps. Blocking recreation via `configChanges` trades the symptom for the disease: the app then handles every configuration change itself, and misses them.

### 9.4 How to apply

1. Assume recreation. Every screen is designed with the LAW-04 state placement, which makes recreation free: ViewModel state survives; `rememberSaveable` covers the rest.
2. Never fetch data in `onCreate`/composition unconditionally when the ViewModel already holds it; expose the cached projection (LAW-03) and let the UI render it.
3. Do not lock orientation or add `android:configChanges` as a fix; if used, document why per activity and test the manual path (theme change, locale change still recreate).
4. Test all screens under: rotate, split screen, dark mode toggle, system font scale, language change.
5. Keep resources adaptive: `dp`/`sp`, window-size classes, and `LocalConfiguration`-independent layouts; prefer `WindowWidthSizeClass` breakpoints over device detection.
6. Dialogs and overlays: state that controls them lives outside the component (ViewModel or saveable), so a recreation re-shows the correct dialog.

### 9.5 Good example

```kotlin
@Composable
fun ArticleRoute(viewModel: ArticleViewModel = hiltViewModel()) {
    // ViewModel survives recreation; collectAsStateWithLifecycle re-subscribes on the new composition.
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    ArticleScreen(state)
}

@Composable
fun ArticleScreen(state: ArticleUiState) {
    val density = LocalDensity.current
    val widthClass = WindowWidthSizeClass.fromWidth(density)   // breakpoint, not device detection
    when (widthClass) {
        WindowWidthSizeClass.Compact -> SinglePane(state)
        else -> TwoPane(state)
    }
}
```

### 9.6 Anti-example

```kotlin
// BAD: state and fetch tied to the component.
class ArticleActivity : AppCompatActivity() {
    private var article: Article? = null   // lost on every configuration change

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        api.getArticle(intent.getIntExtra("id", -1))
            .enqueue(callback { article = it; render() })   // refetches on rotate, doubles load
    }
}

// Also bad: masking the problem instead of fixing it.
// <activity android:name=".ArticleActivity" android:configChanges="orientation|screenSize" />
```

### 9.7 Edge cases

- **ViewModel lifetime**: a ViewModel survives configuration change but not back-stack entry pop; navigation-scoped state that must outlive the entry belongs to the repository (LAW-03).
- **Locale change while a coroutine is running**: strings must be resolved at render time (`stringResource`), not stored in state.
- **Font scale and display size**: layout must not depend on absolute pixel heights; test at 200% font.
- **Foldables and desktop windows**: posture and window size changes recreate composition continuously; heavy work in composition is punished on every resize.
- **`configChanges` legitimately used** (for example, a camera preview that must not restart): the handler must still apply the new configuration manually, and that path must be tested.

### 9.8 Common mistakes

- Storing UI state in activity fields and patching with `onSaveInstanceState` instead of moving it to the ViewModel.
- Re-fetching in composition because "the screen just appeared" — appearing includes recreation.
- Testing rotation only on the main flow, so secondary screens lose input or scroll.
- Using `LocalConfiguration.current.screenWidthDp` logic that duplicates size classes.

### 9.9 Related laws

LAW-04 (the general state-persistence law; configuration change is its cheap case), LAW-05 (component lifetime), LAW-03 (state outliving the screen). Rules R-AND-09 and R-AND-12; gate checklist "Compose UI gate".
## 10. LAW-07 Structured concurrency

### 10.1 Statement

Every coroutine has a parent scope whose lifetime matches the work: work tied to a screen runs in a screen-lifetime scope, work tied to the app runs in an app-lifetime scope, work that must outlive the process is delegated to WorkManager. There is no coroutine without an owner that cancels it.

### 10.2 Origin

The structured concurrency design of `kotlinx.coroutines`: coroutines form a tree of `Job`s; a parent does not complete before its children, errors propagate up unless supervised, and cancellation propagates down. Android adopted this into `viewModelScope`, `lifecycleScope`, and WorkManager's `CoroutineWorker`, making scope choice a first-class architecture decision.

### 10.3 Why it works

Unscoped work is unmanaged work: it leaks, it races with navigation, it writes to state after the screen that wanted it is gone, and its failures are unobserved. Structured scopes give three properties for free: lifetime (cancellation when the owner dies), error containment (a failed child fails its parent, or is contained by a supervisor you chose deliberately), and completion tracking (the parent finishes only when children finish). These properties are what make LAW-05 implementable: scope choice *is* the lifecycle-awareness.

### 10.4 How to apply

1. Inventory each piece of asynchronous work and assign its owner: `viewModelScope` for screen work, `lifecycleScope` for lifecycle-bound one-shots, DI `@ApplicationScope` for app-lifetime services, `CoroutineWorker` for deferrable/durable work.
2. `GlobalScope` and unscoped builders are forbidden in application code; the only root scopes are the ones DI constructs deliberately.
3. `async` is used when its result is awaited; a floating `async` without `await` hides exceptions until GC — never ship one.
4. Independent children use `supervisorScope` or a `SupervisorJob` parent so one failure does not cancel siblings; shared-fate children use the default parent failure propagation.
5. Time-bound work gets `withTimeout` (or `withTimeoutOrNull`) at the call site that knows the deadline.
6. Repository APIs are `suspend` or `Flow`; they never launch their own scope for a request the caller cares about — the caller's scope drives it.

### 10.5 Good example

```kotlin
@HiltViewModel
class ReportViewModel @Inject constructor(
    private val reportRepository: ReportRepository,
) : ViewModel() {
    // Screen-lifetime work in viewModelScope: cancelled automatically when cleared.
    fun generateReport(id: Long) {
        viewModelScope.launch {
            _uiState.value = ReportUiState.Generating
            val report = withTimeout(30_000) { reportRepository.generate(id) }
            _uiState.value = ReportUiState.Ready(report)
        }
    }
}

// App-lifetime, independent children: supervisor so one failing sender does not stop others.
@Singleton
class TelemetrySender @Inject constructor(
    @ApplicationScope scope: CoroutineScope,
    private val api: TelemetryApi,
) {
    private val supervisor = SupervisorJob(scope.coroutineContext[Job])   // children do not kill the scope
    private val senderScope = scope + supervisor + CoroutineName("telemetry")

    fun send(event: TelemetryEvent) {
        senderScope.launch {
            runCatching { api.post(event) }
                .onFailure { logNonFatal(it) }   // observed failure: never an unhandled exception
        }
    }
}
```

### 10.6 Anti-example

```kotlin
// BAD: floating async, unscoped launches, no timeouts, unobserved failures.
fun syncEverything(api: SyncApi) {
    GlobalScope.async { api.syncContacts() }   // never awaited: exception surfaces only as a thread default handler
    GlobalScope.launch { api.syncPhotos() }    // runs forever if the app process is reused for another task
    Thread { api.syncNotes() }.start()         // manual thread: no cancellation, no structure at all
}
```

### 10.7 Edge cases

- **Fire-and-forget telemetry**: allowed only through a deliberately constructed supervised, named, exception-handling scope (as above); the pattern is the same as the law, just with an explicit owner.
- **WorkManager**: its scope is structured too (`CoroutineWorker` cancels on stop conditions); do not escape it with `GlobalScope.launch` inside `doWork`.
- **Parallel decompose**: `coroutineScope { val a = async { ... }; val b = async { ... } }` keeps shared fate and cancels siblings on failure — the default is usually right.
- **Legacy callback APIs**: wrap with `suspendCancellableCoroutine` and `invokeOnCancellation`, preserving structure instead of spawning threads.

### 10.8 Common mistakes

- `viewModelScope.launch` inside a repository that is also called from a Worker, double-owner confusion.
- Using `async` for side effects because "it returns Deferred", never awaiting it.
- Assuming `launch` failures crash the app with a useful stack trace: without a handler they can vanish.
- Long work in `lifecycleScope` that should have been `viewModelScope` (dies on `onDestroyView` in fragments).

### 10.9 Related laws

LAW-05 (scope choice is the mechanism), LAW-08 (what cancellation means inside the scope). Full mechanics in `coroutines-and-flow-depth.md` sections 2-4; rules R-AND-23, R-AND-28, R-AND-31; example topic 5.

## 11. LAW-08 Cancellation is cooperative

### 11.1 Statement

Cancellation is a request, not a stop signal: it takes effect only where running code checks for it. Code must remain cooperative (via suspending calls, `ensureActive`, or `runInterruptible`), cleanup must run under `NonCancellable` when it must complete, and `CancellationException` must never be swallowed.

### 11.2 Origin

The `kotlinx.coroutines` cancellation contract: cancellation sets the `Job` state and resumes the coroutine with `CancellationException` at the next suspension or check point. Blocking code and CPU-bound loops that never suspend therefore never notice cancellation unless they are made cooperative deliberately.

### 11.3 Why it works

Uncooperative code converts cancellation into zombie work: a cancelled screen load keeps parsing and writing, a cancelled animation loop keeps burning frames, a cancelled search keeps hammering the network. Swallowed `CancellationException` is worse: it corrupts structure itself, because the coroutine pretends to have finished a normal failure instead of propagating the cancellation that its parent and siblings depend on. The catch-all `catch (e: Exception)` pattern — beloved by linters' silence — is precisely the bug factory here.

### 11.4 How to apply

1. Let suspension points do the checking: call `delay`, suspend I/O, and other suspending functions inside loops; do not write `while (true) { heavyNonSuspendingWork() }`.
2. In CPU-bound loops, call `ensureActive()` (or `yield()`) per iteration batch.
3. Wrap blocking legacy calls in `runInterruptible`, so `Thread.interrupt` reaches them on cancellation.
4. Never catch `CancellationException` without rethrowing; `catch (e: Exception)` around suspend calls must rethrow `CancellationException` first. Prefer `runCatching` only where you know it cannot wrap a cancelled coroutine, or use a helper that rethrows.
5. Cleanup that must run after cancellation (closing a resource, releasing a lock) runs in `finally { withContext(NonCancellable) { ... } }`.
6. After catching a cancellation, do not start new work in the same coroutine: the job is no longer active.

### 11.5 Good example

```kotlin
suspend fun scanDirectory(root: File, onFound: (File) -> Unit): Int {
    var count = 0
    val queue = ArrayDeque(listOf(root))
    while (queue.isNotEmpty()) {
        ensureActive()                          // cooperative check per batch
        val dir = queue.removeFirst()
        dir.listFiles()?.forEach { entry ->
            if (entry.isDirectory) queue += entry else { onFound(entry); count++ }
        }
        withContext(Dispatchers.IO) {           // suspension point: cancellation can land here
            indexMetadata(dir)
        }
    }
    return count
}

suspend fun withDatabase(operation: (Database) -> Unit) {
    val db = openDatabase()
    try {
        operation(db)
    } finally {
        withContext(NonCancellable) {           // closing must complete even when cancelled
            db.close()
        }
    }
}
```

### 11.6 Anti-example

```kotlin
// BAD: swallows cancellation, uncooperative loop, Thread.sleep in a coroutine.
suspend fun syncAll(api: SyncApi) {
    try {
        var page = 0
        while (true) {
            Thread.sleep(200)                   // never suspends: cancellation never lands
            val batch = api.syncPage(page++)    // OkHttp call is interruptible only by thread interrupt
            if (batch.isEmpty()) break
        }
    } catch (e: Exception) {
        log.warn("sync failed", e)              // CancellationException caught and buried: scope corrupt
    }
    startNextStage()                            // runs even though the caller cancelled
}
```

### 11.7 Edge cases

- **`runCatching` around suspend calls**: it catches `CancellationException` too. Inside coroutines use a helper (`suspendRunCatching` that rethrows cancellation) or explicit catch blocks.
- **`NonCancellable` is for cleanup and completion of critical writes**, not for dodging cancellation of regular work; abusing it recreates the zombie-work problem.
- **`withTimeout` throws `TimeoutCancellationException`**: a `CancellationException` subclass. If you catch it to map to a domain timeout error, rethrow any other cancellation. Catching it with `catch (e: Exception)` silently converts timeouts into cancellation swallowing in outer scopes.
- **Cancellation during `finally`**: the coroutine is already cancelled; further suspension (without `NonCancellable`) throws immediately.
- **Test dispatchers**: `runTest` skips delays; loops that rely on `delay` for pacing behave differently under virtual time — assert on emitted values, not wall-clock pacing.

### 11.8 Common mistakes

- `catch (e: Exception)` in ViewModels mapping everything to an error state, including cancellation, so navigation-away logs spurious errors.
- Assuming cancelling the Job stops a mid-parse CPU loop.
- Cleanup in `finally` that suspends without `NonCancellable` and silently never runs.
- Wrapping a callback API with `suspendCancellableCoroutine` but forgetting `invokeOnCancellation`, leaking the registration.

### 11.9 Related laws

LAW-07 (who cancels whom), LAW-09 (the main thread never waits on uncooperative work). Deep mechanics, exception hierarchy, and test implications in `coroutines-and-flow-depth.md` sections 4-5; rules R-AND-27 and R-AND-32; example topic 4.

## 12. LAW-09 The main-thread law

### 12.1 Statement

The main thread performs layout, drawing, input dispatch, and lifecycle callbacks — nothing else. Any work that blocks (file, network, database, lock, heavy parse, bitmap decode) runs on a worker dispatcher; any work that touches UI runs on the main dispatcher; and no code ever blocks the main thread with `runBlocking`, `Thread.sleep`, or synchronous I/O.

### 12.2 Origin

The Android threading contract: one main thread owns the frame pipeline. The frame budget is 16 ms at 60 Hz and 8 ms at 120 Hz; an ANR fires at roughly 5 s of input dispatch delay (less for foreground services' callbacks, 10 s for broadcasts). StrictMode flags disk and network violations on the main thread; Compose adds a suspicion check for heavy work in composition.

### 12.3 Why it works

Every blocking call on the main thread steals from the frame budget and from input responsiveness. The failure is cumulative and location-dependent: a 20 ms main-thread write is invisible once, a stutter twice a second under load, and an ANR during cold start with disk contention. Because blocking is contagious (a library call that internally takes a lock you cannot see), the only enforceable rule is absolute: blocking goes to workers, chosen deliberately (LAW-07), and crossing back to main is explicit (`withContext(Dispatchers.Main)` or a UI-checked callback).

### 12.4 How to apply

1. Repository and data-source methods that do I/O are `suspend` and internally `withContext(Dispatchers.IO)` (or use libraries that are natively non-blocking and documented so, like Room's suspend DAOs).
2. CPU-bound work (parsing, diffing, encoding) runs on `Dispatchers.Default`; only the result crosses back.
3. Dispatchers are injected with qualifiers, never hardcoded at every call site, so tests can swap them.
4. StrictMode is enabled in debug builds (thread and VM policies) and violations are treated as build failures in CI where feasible.
5. Never `runBlocking` on the main thread; the only sanctioned `runBlocking` is in test setup on worker threads or JVM unit tests.
6. Composition stays light: no I/O, no parsing, no bitmap decode in the composable body; side effects belong in `LaunchedEffect` and heavy computation in the ViewModel.

### 12.5 Good example

```kotlin
class DocumentRepository @Inject constructor(
    @Dispatcher(Dispatchers.IO) private val ioDispatcher: CoroutineDispatcher,
    private val documentDao: DocumentDao,       // Room suspend DAO: off-main by design
) {
    // I/O and parsing both off the main thread; only the typed result crosses back.
    suspend fun importDocument(uri: Uri): Document {
        val bytes = withContext(ioDispatcher) { contentResolver.readBytes(uri) }
        val parsed = withContext(Dispatchers.Default) { DocumentParser.parse(bytes) }
        documentDao.insert(parsed.toEntity())
        return parsed
    }
}
```

### 12.6 Anti-example

```kotlin
// BAD: blocking work in composition and on the main thread.
@Composable
fun DocumentScreen(docId: String) {
    val json = File(context.filesDir, "$docId.json").readText()   // disk read during composition
    val doc = Json.decodeFromString<Document>(json)               // CPU-bound parse on main
    val bitmap = BitmapFactory.decodeFile(doc.coverPath)          // decode on main: guaranteed jank
    DocumentView(doc, bitmap)
}
```

### 12.7 Edge cases

- **Trivially small reads** (a preference, a 2 KB file) may measure fine, but they are still violations; the cost is load-dependent and the rule is cheaper than measuring every call site.
- **SharedPreferences `apply()`** is asynchronous but still performs the write scheduling on main and can inflate under contention; prefer DataStore for anything beyond a handful of keys.
- **Compose**: `remember { heavyComputation() }` caches per composition but still runs on main on first composition; heavy work belongs in the ViewModel or a `produceState`/`LaunchedEffect` on a worker dispatcher.
- **System callbacks** (`onDraw`, `onMeasure`, RecyclerView adapters) run on main by contract; they must be allocation-light and never block.
- **Threads vs dispatchers**: raw `Thread` has no cancellation or structure; always prefer dispatchers inside coroutine scopes (LAW-07).

### 12.8 Common mistakes

- Assuming "the DB is local so it is fast": SQLite on cold storage under I/O contention is a classic ANR source.
- Moving work to `Dispatchers.IO` but then calling `runBlocking` to get the result synchronously.
- Logging with `Log.d` a large string built from parsing, on main, per frame.
- Skipping StrictMode because "it logs noise"; the noise is the bug list.

### 12.9 Related laws

LAW-07 (dispatcher assignment), LAW-08 (cooperative work on workers), LAW-10 (composition stays light). Rules R-AND-24, R-AND-32, R-AND-55; performance gate in `../checklists/android-gate-checklists.md`; deep dispatcher guidance in `coroutines-and-flow-depth.md` section 6.

## 13. LAW-10 Composition locality

### 13.1 Statement

Recomposition is scoped to the smallest enclosing restartable function. State reads must happen as close as possible to where the value is used — ideally inside lambdas deferred to the draw or layout phase — so that a high-frequency change invalidates the minimum possible subtree.

### 13.2 Origin

The Compose runtime's restart-group model: the compiler splits composables into restartable groups, and a state read inside a group schedules only that group's recomposition. The documented "defer reads" technique (`Modifier.offset { ... }`, lambda-based `color`, reading `State` in draw phase) exploits the phase model: reads deferred into lambdas run at layout/draw without re-running composition.

### 13.3 Why it works

A state read at the top of a big screen body makes every state change of that value recompose the whole screen, including subtrees whose output cannot change. The cost scales with tree size: what is a 2 ms recomposition on a flag screen is a 15 ms one on a feed, dropping frames on low-end devices. Deferring reads converts "recompose the screen" into "re-draw one node", which is typically an order of magnitude cheaper. This law is the performance complement of LAW-02: hoist ownership, but do not let ownership force a high read point.

### 13.4 How to apply

1. Keep `Screen` composables thin: they wire state to children; the bodies of children do the reading.
2. Pass state down as lambdas when the value changes at high frequency (`offset = { dragState.offset }`) or as direct values when it changes rarely.
3. Split composables so that the restart group boundary lies between "rarely changes" and "changes often" parts.
4. Use `derivedStateOf` when reading a frequently-updated state to compute a rarely-changing flag, so recomposition fires only when the derived result changes.
5. In `LazyColumn` items, prefer passing lambdas that read state at item scope over capturing eagerly-read values at screen scope.
6. Measure before and after: Layout Inspector recomposition counts, or `compose compiler metrics` — never tune by intuition alone.

### 13.5 Good example

```kotlin
@Composable
fun PlayerScreen(playerState: PlayerState) {
    Column {
        // Rarely changes: reads the value eagerly, recomposes only on track change.
        TrackHeader(playerState.currentTrack)

        // Changes per frame: the read is deferred into the offset lambda,
        // so the progress bar moves without recomposing the screen.
        SeekBar(
            position = { playerState.positionMs },
            duration = playerState.durationMs,
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

@Composable
fun SeekBar(
    position: () -> Long,        // deferred read: draw-phase access
    duration: Long,
    modifier: Modifier = Modifier,
) {
    Box(
        modifier
            .height(4.dp)
            .clip(MaterialTheme.shapes.small)
            .drawBehind {
                val fraction = if (duration > 0) position().toFloat() / duration else 0f
                drawRect(progressColor, size = Size(size.width * fraction, size.height))
            },
    )
}
```

### 13.6 Anti-example

```kotlin
// BAD: per-frame state read at the screen root recomposes everything.
@Composable
fun PlayerScreen(playerState: PlayerState) {
    val positionMs = playerState.positionMs   // read per frame at the top
    Column {
        TrackHeader(playerState.currentTrack) // recomposes every frame although unchanged
        SeekBar(positionMs, playerState.durationMs, Modifier.fillMaxWidth())
        LyricsPanel(playerState.lyrics)       // heavy subtree recomposes every frame
    }
}
```

### 13.7 Edge cases

- **Deferred reads and skipping interact**: a lambda that captures an unstable object may still invalidate; the lambda defers the read, not the capture.
- **`derivedStateOf` overhead**: it allocates and registers a derived state; use it for computations that actually reduce change frequency, not for simple passthroughs.
- **Measure phase reads** (`Modifier.layout { }`) defer to layout, not just draw; pick the latest phase that still yields correct visuals.
- **Very fine splitting** (one composable per node) hurts readability and adds group overhead; split where change frequency differs, not indiscriminately.
- **Keys**: stable `key(item.id)` in lazy lists complements locality by enabling correct item reuse.

### 13.8 Common mistakes

- Reading an animation state at screen root "because the ViewModel exposes it" — hoist the target, keep the animated value and its read local (LAW-02).
- Believing recomposition is free because composables are functions: unmeasured, wide recomposition is the top Compose jank cause.
- Wrapping every read in `derivedStateOf` as cargo cult, adding allocations without reducing invalidations.
- Ignoring `contentType` and `key` in lazy lists, so locality gains are lost to wrong item reuse.

### 13.9 Related laws

LAW-02 (ownership vs read point), LAW-11 (stability decides whether even correctly-scoped recomposition can be skipped), LAW-09 (frame budget). Rules R-AND-16, R-AND-57; performance gate; example topic 3.
## 14. LAW-11 Stability

### 14.1 Statement

Composable parameters must be stable: either truly immutable (all `val` fields of stable types), contract-marked (`@Immutable`, `@Stable`) when the contract genuinely holds, or wrapped so that unstable types do not appear at composable boundaries. Unstable parameters disable skipping and turn every parent recomposition into a child recomposition.

### 14.2 Origin

The Compose compiler's skipping mechanism: a restartable composable can be skipped when its inputs are "equal to" previous inputs, which requires the compiler to know equality is meaningful — that is stability. The compiler infers stability (primitives, `String`, `data class` of stable `val`s, lambdas, `State`), and the annotations plus the stability configuration file extend it. `List`, `Map`, and other interfaces are inferred unstable because an implementation could mutate under the hood.

### 14.3 Why it works

Skipping is the primary cost control after LAW-10. When a parameter is unstable, the runtime cannot trust equality, so every recomposition of the parent re-executes the child even if its visual output is identical. The effect compounds: one unstable parameter in a widely-used component (a `List` passed to a feed row) can recompose thousands of rows on every state change. The law also has a correctness shadow: lying with `@Immutable` on a mutable class breaks recomposition correctness itself — the UI misses updates — because the runtime believes a promise the code does not keep.

### 14.4 How to apply

1. UI models are `data class` with `val` fields of stable types; expose collections as `ImmutableList`/`PersistentList` (kotlinx.collections.immutable) at composable boundaries.
2. Enable the Compose compiler metrics in CI (`-P plugin:androidx.compose.compiler.plugins.kotlin:metricsDestination`) and treat "unstable parameter" findings in shared components as review findings.
3. For third-party types that are genuinely immutable, add them to the stability configuration file (`stabilityConfigurationPath`) instead of annotating call sites.
4. Prefer `State<T>`/`StateFlow` parameters or deferred lambda reads for frequently-changing values (LAW-10); stability of the flow object itself is fine.
5. Never annotate a mutable class with `@Immutable`/`@Stable` to silence the compiler; fix the mutability or pass a snapshot of the data.
6. Lambdas: memoize captures deliberately; a lambda recreated per recomposition with changing captures can churn, but Compose treats lambdas as stable when captures are stable — pass method references where possible.

### 14.5 Good example

```kotlin
@Immutable
data class FeedItemUi(
    val id: String,
    val title: String,
    val authorName: String,
    val avatarUrl: String?,
    val likeCount: Int,
    val liked: Boolean,
    val actions: ImmutableList<FeedAction>,   // persistent list: stable by type
)

@Composable
fun FeedRow(
    item: FeedItemUi,                          // stable: skippable
    onLike: (String) -> Unit,                  // stable lambda when capture is stable
    modifier: Modifier = Modifier,
) {
    Row(modifier = modifier) { /* renders item fields */ }
}
```

### 14.6 Anti-example

```kotlin
// BAD: unstable parameter shape at a hot boundary.
data class FeedItemUi(                       // interface List: inferred unstable
    val id: String,
    val title: String,
    val actions: List<FeedAction>,           // could be an ArrayList: compiler cannot trust it
    var impressions: Int = 0,                // var field: unstable even if the rest is val
)

@Composable
fun FeedRow(item: FeedItemUi, onLike: (String) -> Unit) {
    // Every parent recomposition re-runs this row: skipping disabled.
    Row { /* ... */ }
}
```

### 14.7 Edge cases

- **Strong-skipping mode** (K2 compiler): improves skipping for lambdas and allows skipping with unstable parameters under conditions, but stability remains the cheap default; do not rely on the mode as an excuse.
- **Locally-created unstable objects** (constructed inside composition) are fine: skipping is about comparing inputs across recompositions.
- **`java.util.Date`, `Bundle`, `Application`**: unstable; wrap or convert to stable domain types at the boundary.
- **`@Stable` vs `@Immutable`**: `@Stable` means "observable mutation with a consistent notification contract" (like `MutableState`); `@Immutable` means the value never changes. Choose per the real contract.
- **Stability config file**: version it and review it like code; stale entries silently disable skipping for the types they list.

### 14.8 Common mistakes

- Annotating a class with `@Immutable` because the review flagged it, while its fields are `var`.
- Treating stability as a lint-only nuisance; it is the difference between a 2 ms and a 12 ms recomposition on a feed.
- Passing `ViewModel` instances into composables (unstable, untestable) instead of state.
- Copying unstable `List` fields around five layers "temporarily" — the boundary never gets fixed.

### 14.9 Related laws

LAW-10 (locality bounds the scope; stability bounds the cost within it), LAW-02 (stateless leaves need stable inputs to be skippable), LAW-12 (previews of stable models). Rules R-AND-15; performance gate; example topic 2.

## 15. LAW-12 Preview-driven design

### 15.1 Statement

Every non-trivial composable renders correctly in `@Preview` for each meaningful UI state it can show, because previews are the fastest design-verification loop and a structural proxy for testability: if a composable cannot be previewed, it cannot be tested cheaply either.

### 15.2 Origin

Compose tooling design: `@Preview` renders composables in the IDE without a device, driven purely by parameters. The Compose samples, the Now in Android repository, and screenshot-testing tools (Paparazzi, Roborazzi) all treat multi-state previews as a first-class deliverable. The discipline descends from design systems: a component's states are part of its API.

### 15.3 Why it works

A screen whose states (loading, empty, error, success variants) all render from a single stateless composable is by construction decoupled from ViewModels, databases, and network. Preview-first development therefore enforces LAW-02 and LAW-11 without extra effort: previews fail to compile or render when state is welded to the environment. It also shortens the feedback loop from minutes (build, install, navigate, mock server state) to seconds, which moves state-coverage bugs (missing error handling, missing empty state) from design review to authoring time.

### 15.4 How to apply

1. Design the stateless composable first; previews come with the code, not after it.
2. Provide a `PreviewParameterProvider` per screen that yields each meaningful state; render all of them via `@PreviewParameter` or a multi-preview annotation.
3. Add environment variants where they matter: light/dark, font scale 1.0/2.0, RTL; keep the set curated so the preview pane stays usable.
4. Previews are code: they compile in CI and break the build when the API drifts.
5. Convert a curated subset of previews into screenshot tests (Paparazzi/Roborazzi) so a pixel regression fails CI, not design review.
6. Previews must not require a ViewModel, a Hilt graph, or a database: if they do, the composable is welded and LAW-02 is violated.

### 15.5 Good example

```kotlin
class ProfilePreviewProvider : PreviewParameterProvider<ProfileUiState> {
    override val values = sequenceOf(
        ProfileUiState.Loading,
        ProfileUiState.Error(message = "Could not load profile", isRetryable = true),
        ProfileUiState.Empty(isEditable = true),
        ProfileUiState.Success(
            profile = ProfileUi(name = "Ada", avatarUrl = null, badgeCount = 3),
            isRefreshing = false,
        ),
    )
}

@Preview(name = "Profile states", fontScale = 1.0f)
@Preview(name = "Profile 200% font", fontScale = 2.0f, uiMode = UI_MODE_NIGHT_YES)
@Composable
fun ProfileScreenPreview(@PreviewParameter(ProfilePreviewProvider::class) state: ProfileUiState) {
    AppTheme {
        ProfileScreen(
            state = state,
            onRefresh = {},
            onEditProfile = {},
        )
    }
}
```

### 15.6 Anti-example

```kotlin
// BAD: preview requires a live ViewModel; renders nothing without the app's graph.
@Preview
@Composable
fun ProfileScreenPreview() {
    val vm: ProfileViewModel = viewModel()          // no ViewModelStoreOwner in preview: fails
    ProfileScreen(vm.uiState.collectAsState().value, onRefresh = vm::onRefresh, onEditProfile = {})
}
```

### 15.7 Edge cases

- **Side effects do not run in previews** in a meaningful way: `LaunchedEffect` bodies must not be load-bearing for the first frame; initial visuals must come from parameters.
- **Images**: previews handle resource drawables; network images need placeholder rendering — design the placeholder as part of the state, which also improves real loading.
- **Scrollable content**: give previews a bounded height so they render instead of clipping to nothing.
- **Platform differences**: `LocalInspectionMode` lets code branches (analytics, permissions) detect preview context; the branch must produce a realistic first frame, not skip content.
- **RTL previews** catch layout mirroring bugs that screenshots-on-default miss.

### 15.8 Common mistakes

- One preview per screen (usually "success"), leaving loading, error, and empty states discovered in production.
- Previews that drift: someone changes the composable signature and deletes previews instead of updating them.
- Hardcoding strings in previews that later mask missing `stringResource` wiring — previews validate structure, final strings come from resources.
- Treating preview failures as tooling noise and deleting the files.

### 15.9 Related laws

LAW-02 (stateless leaves are what previews require), LAW-11 (stable models keep previews deterministic), LAW-15 (semantics visible in structure). Rules R-AND-19, R-AND-53; the Compose UI gate in `../checklists/android-gate-checklists.md`; Paparazzi facts in `../sources/android-library-repos.md`.

## 16. LAW-13 Modularization thresholds

### 16.1 Statement

A feature module is extracted only when a measurable threshold is crossed — build time, team size, or isolated change frequency — and never on aesthetic preference. Core capability modules (data, domain, design system, navigation contracts) are extracted first; feature modules follow only when the thresholds justify them.

### 16.2 Origin

The modularization practice of large Google samples (Now in Android) and Gradle build-performance engineering: parallel builds, build caching, and enforced visibility are real benefits, but each module adds setup, convention-plugin work, and API-surface maintenance. The balance point is measurable, which is why the law is phrased as thresholds rather than taste.

### 16.3 Why it works

Below the thresholds, modularization is negative value: build logic grows, `:app` becomes a shell of indirection, and developers navigate five modules to change one screen. Above the thresholds, the monolith fails differently: full builds dominate iteration time, `implementation` boundaries erode because everything is visible, and merge conflicts concentrate in the same files. Thresholds turn the decision into arithmetic instead of an argument. Enforced module boundaries also make LAW-01 and LAW-03 structural: a feature cannot import another feature's ViewModel when the dependency graph forbids it.

### 16.4 How to apply

1. Start single-module with strict package boundaries; measure build time from day one (Gradle build scans or `--profile`).
2. Extract core modules first, in this order: `:core:designsystem` (theme, shared components), `:core:domain` (pure Kotlin), `:core:data` (repositories, data sources), `:core:network`, `:core:database`, plus `:core:testing`.
3. Extract `:feature:<name>` when at least one threshold holds: full build exceeds roughly 2-3 minutes; a feature is owned by a distinct team; or the feature's change frequency is high while the rest of the app is stable.
4. Feature modules depend on core modules only; navigation between features goes through a navigation contract (routes in a `:core:navigation` or feature-exposed API), never through another feature's internals.
5. Share build logic via convention plugins; a second module without conventions is the point where costs exceed benefits.
6. Enforce the graph in CI: dependency analysis (or Konsist-style architecture tests) fails on forbidden edges such as feature-to-feature or data-to-UI.

### 16.5 Good example

```text
:app                     // orchestrates: nav host, DI aggregation, minimal logic
:core:designsystem       // theme, typography, shared composables
:core:domain             // pure Kotlin: models, use cases (no Android deps)
:core:data               // repositories; depends on :core:network and :core:database
:core:network            // Retrofit/OkHttp wiring
:core:database           // Room wiring
:core:navigation         // route contracts shared across features
:feature:checkout        // depends on :core:*, never on :feature:*
:feature:orders          // depends on :core:*, navigates to checkout via contract
```

### 16.6 Anti-example

```text
// BAD: forty modules for a three-screen app; features import each other.
:feature:checkout  -> implementation(project(":feature:orders"))     // forbidden edge
:feature:orders    -> implementation(project(":feature:checkout"))
:app               // must depend on both plus every internal type they leak
```

Feature-to-feature edges recreate the monolith's coupling with the monolith's none of the build benefits, and any refactor ripples through the whole graph.

### 16.7 Edge cases

- **Kapt/Hilt aggregation cost**: annotation processing across many modules can add build time; prefer KSP and measure after each extraction.
- **Dynamic features** (Play Feature Delivery) impose module boundaries regardless of thresholds; that is an external constraint, recorded in the decision log.
- **Test fixtures**: shared test data belongs in `:core:testing`, not duplicated per feature.
- **Resource conflicts**: convention plugins enforce consistent resource prefixes; unenforced, module extraction surfaces as merge conflicts in generated resources.
- **Very small apps**: a two-screen utility app with a two-minute build never crosses any threshold; single-module is the correct end state, not an immaturity.

### 16.8 Common mistakes

- Extracting features before core, so features duplicate data access and design components.
- A module whose only content is re-exports of another module.
- Losing build caching with unstable module APIs (types change on every edit of the feature).
- Confusing modularization with layering: modules by feature, with layering inside each module and core modules by capability.

### 16.9 Related laws

LAW-03 (single write path is easier to enforce across module boundaries), LAW-14 (minSdk decisions apply per module consistently). Rules R-AND-01, R-AND-06; workflow 8 (feature module extraction); the platform repos file's Now in Android section.

## 17. LAW-14 Backward compatibility

### 17.1 Statement

`minSdk` defines the API surface you may call without a guard; `targetSdk` defines the platform behaviors that apply to you. Code may never call an API newer than `minSdk` without a version check with a working fallback, and `targetSdk` is raised only after auditing that release's behavior-change list.

### 17.2 Origin

Android SDK semantics: a device at API level N simply does not have classes and methods introduced later, producing `NoSuchMethodError`/`NoClassDefFoundError` at runtime; Lint's `NewApi` check catches direct calls but not reflective or indirect ones. Separately, each `targetSdk` level switches on behavior changes (runtime permissions, notification permission, foreground-service types, photo picker defaults, edge-to-edge enforcement) that the app must implement, not merely compile against.

### 17.3 Why it works

The two directions fail differently. Unguarded new APIs crash exactly the users on old devices — often the loyal long-tail the dashboard underrepresents because the app crashed before reporting. An unreviewed `targetSdk` bump passes local testing and breaks on the store rollout: notifications silently stop, foreground services crash, deep-link permissions change. Making the guard part of the call site and the behavior audit part of the bump keeps both failure classes out. It also keeps the compatibility matrix honest: `minSdk` is a business decision (device fleet, cost of supporting old code paths), `targetSdk` is a compliance decision (store requirements), and the two are decided independently.

### 17.4 How to apply

1. Choose `minSdk` from analytics (distribution of devices over the last two releases) and the cost of fallback paths; record the decision and revisit quarterly.
2. Guard every API above `minSdk` with `if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.X)` at the call site, inside small wrapper functions so call sites stay readable; Lint must pass with zero suppressions of `NewApi`.
3. Provide working fallbacks, not stubs: the old path must be feature-complete for the old behavior.
4. Raise `targetSdk` one level at a time, reading that level's behavior-changes page and writing the audit into the PR: which changes apply, what code changed, what was tested.
5. Test on the extremes: a device/emulator at `minSdk` and one at the latest API, in CI where possible.
6. Use desugaring (core library desugaring for `java.time` and streams) to narrow the gap, but verify R8 desugaring is enabled per module and measure its effect on startup.

### 17.5 Good example

```kotlin
// One wrapper, two complete paths, no raw API at unguarded call sites.
fun Bundle.getSerializableExtraCompat(key: String): Serializable? =
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        getSerializable(key, Serializable::class.java)
    } else {
        @Suppress("DEPRECATION")
        getSerializable(key)
    }

// Behavior gated by targetSdk, not guessed.
fun requestNotificationPermissionIfNeeded(activity: Activity) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
        activity.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) !=
        PackageManager.PERMISSION_GRANTED
    ) {
        activity.requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), REQ)
    }
}
```

### 17.6 Anti-example

```kotlin
// BAD: API 33 method called with minSdk 24; crashes on older devices at runtime.
val extras = intent.getSerializableExtra("payload", Payload::class.java)

// BAD: silencing lint instead of guarding.
@RequiresApi(Build.VERSION_CODES.TIRAMISU)
fun readPayload(intent: Intent): Payload = intent.getSerializableExtra("payload", Payload::class.java)
// The annotation documents the constraint but nothing enforces it at the call site.
```

### 17.7 Edge cases

- **Behavior changes that need no guard but need code**: notification runtime permission (API 33) compiles fine on old targets and simply never grants on new ones unless requested.
- **Multi-platform expectations**: the same guard family applies to Wear and TV where minSdk differs per form factor.
- **Libraries with their own minSdk**: a library requiring API 26 silently raises the effective minSdk of whichever module includes it; check the manifest merger report.
- **`@ChecksSdkInt`-annotated helpers** let Lint verify constant-version branches; keep checks literal (`Build.VERSION.SDK_INT >= Build.VERSION_CODES.X`), not behind opaque booleans.
- **PendingIntent mutability, exported-component declarations** are behavior changes tied to target levels and audited by the security gate (`../workflows/android-security-and-build-hardening.md`).

### 17.8 Common mistakes

- Raising `targetSdk` to the newest level "because the store asked" without reading the changes, then debugging crashes that only appear on the new API level.
- Suppression annotations instead of guards, leaving a crash path reachable from old devices.
- Choosing `minSdk` once at project start and never revisiting as the fleet changes.
- Testing only on the flagship device: the matrix must include the minSdk floor.

### 17.9 Related laws

LAW-06 (behavior changes interact with recreation and permissions), LAW-15 (a11y behavior differs by API level). Rules R-AND-22... actually the checkable form is R-AND-14-adjacent; the catalog's release and security rules carry it (R-AND-36, R-AND-60); workflow 9 (release setup).

## 18. LAW-15 Accessibility semantics

### 18.1 Statement

Every interactive element exposes complete, correct semantics — role, label, state, and available actions — because the semantics tree is the shared API consumed by TalkBack, switch access, and Compose UI tests alike. Accessibility is part of the component contract, verified at the same gate as tests, not a polish phase.

### 18.2 Origin

Compose's semantics tree: every composable exposes semantics that accessibility services and UI tests read through the same tree (`SemanticsNodeInteraction`, `onNodeWithText`, `hasClickAction`). The contract descends from the platform accessibility APIs and the Material accessibility guidance (touch targets, contrast), and from legal accessibility baselines (WCAG-derived requirements) that store-published apps are increasingly held to.

### 18.3 Why it works

Semantics-first design converts accessibility from retrofit to structure. A `Role.Button` with a label and a state description is simultaneously: usable by TalkBack, testable via `onNode(hasClickAction()).assert...`, and maintainable, because the label lives with the component. The inverse shows why it is a law: a custom-drawn control with no semantics is invisible to assistive tech and untestable by semantics matchers, so the same defect fails twice — in production for users and in CI for the team. Material guidance exists because small violations (44-48 dp targets, contrast) are the most common and cheapest-to-fix accessibility failures.

### 18.4 How to apply

1. Interactive elements: `Modifier.clickable(role = Role.X)` plus an explicit label (`contentDescription` for icon-only controls; text content is its own label).
2. Stateful controls: `stateDescription` (and `toggleable`/`selectable` helpers) so TalkBack announces "on/off/checked".
3. Section titles get `semantics { heading() }`; grouped interactive rows use `mergeDescendants` so one announcement covers the row, with `clearAndSetSemantics` only for decorative composites.
4. Decorative imagery gets `contentDescription = null` — presence without meaning is noise; meaningful imagery gets a description that states function, not appearance.
5. Touch targets: `Modifier.sizeIn(minWidth = 48.dp, minHeight = 48.dp)` (or `minimumInteractiveComponentSize` behavior) for every icon button and small control; spacing rules per Material.
6. Custom drawn controls: author semantics explicitly (`customActions` for drag/swipe gestures) since nothing is inferred from Canvas.
7. Verify with TalkBack on a device plus semantics-based UI tests (`onNodeWithText(...).assert(hasRole(Role.Button))`), and contrast in design review.

### 18.5 Good example

```kotlin
@Composable
fun MuteToggle(muted: Boolean, onToggle: (Boolean) -> Unit, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .sizeIn(minWidth = 48.dp, minHeight = 48.dp)
            .toggleable(
                value = muted,
                role = Role.Switch,
                onValueChange = onToggle,
            ),
        contentAlignment = Alignment.Center,
    ) {
        Icon(
            imageVector = if (muted) Icons.Default.VolumeOff else Icons.Default.VolumeUp,
            contentDescription = null,   // label comes from the row semantics, not the icon
        )
        // State announced by toggleable's built-in stateDescription.
    }
}
```

### 18.6 Anti-example

```kotlin
// BAD: invisible to TalkBack, untestable by semantics, undersized target.
@Composable
fun MuteToggle(muted: Boolean, onToggle: (Boolean) -> Unit) {
    Canvas(Modifier.size(24.dp).pointerInput(Unit) {
        detectTapGestures { onToggle(!muted) }
    }) {
        drawMuteIcon(size, muted)
    }
}
```

A custom Canvas with a gesture detector has no role, no label, no state, and a 24 dp target: three violations of one law.

### 18.7 Edge cases

- **Text as label duplication**: a `Button { Icon(cd = "Save"); Text("Save") }` makes TalkBack read "Save" twice; set the icon's description to `null` and let the text carry the label.
- **Custom swipe/drag actions**: expose `customActions` in semantics so switch-access users can perform them; a gesture-only interaction is inaccessible by definition.
- **Password fields**: semantics must not expose the literal text; use the platform text-field semantics rather than a custom description.
- **Live regions**: counters and timers that change while TalkBack runs need `liveRegion` semantics to be announced; otherwise the change is silent.
- **Traversal order**: `isTraversalGroup` plus ordering keeps TalkBack's sweep aligned with visual order in complex layouts.

### 18.8 Common mistakes

- Adding `contentDescription` to every icon including decorative ones, drowning useful announcements.
- Shipping gesture-only controls without accessibility actions.
- Testing accessibility only via screenshots, never TalkBack or semantics assertions.
- Treating 48 dp as a design constraint rather than a review check; it belongs in the Compose UI gate.

### 18.9 Related laws

LAW-12 (previews show structure that carries semantics), LAW-10 (semantics set at the drawing composable), LAW-14 (a11y APIs differ by level). Rules R-AND-18, R-AND-51; the state-catalog file `../references/android-compose-ui-states.md` section on touch targets and contrast; the Compose UI gate.

## 19. Law application order and cross-references

### 19.1 Application order for a new screen or feature

1. LAW-01 and LAW-02: define the state type, its single writer, and ownership placement.
2. LAW-03: decide what is durable and where the truth lives.
3. LAW-04 and LAW-06: place state so process death and configuration change are handled by construction.
4. LAW-07 and LAW-08: assign scopes and cancellation behavior for the feature's work.
5. LAW-09: confirm no blocking path exists on the main thread.
6. LAW-10 and LAW-11: shape composables for locality and stability.
7. LAW-12: write previews per state.
8. LAW-15: add semantics as part of the component API.
9. LAW-13 and LAW-14: check modularization and compatibility implications at review time.

### 19.2 Law-to-skill cross-reference matrix

| Law | Rules | Gate | Workflow | Example topic |
| --- | --- | --- | --- | --- |
| LAW-01 | R-AND-02, R-AND-11 | Architecture gate | 1 | 1, 6 |
| LAW-02 | R-AND-14 | Compose UI gate | 1, 4 | 2 |
| LAW-03 | R-AND-07, R-AND-38 | Architecture gate | 1, 3 | 8, 12 |
| LAW-04 | R-AND-09 | Architecture gate | 1, 6 | 10 |
| LAW-05 | R-AND-23, R-AND-26 | Concurrency gate | 2, 7 | 4, 5 |
| LAW-06 | R-AND-12 | Compose UI gate | 1, 4 | 2 |
| LAW-07 | R-AND-23, R-AND-28, R-AND-31 | Concurrency gate | 2, 7 | 5, 6 |
| LAW-08 | R-AND-27, R-AND-32 | Concurrency gate | 2 | 4 |
| LAW-09 | R-AND-24, R-AND-55 | Performance gate | 2, 3 | 8 |
| LAW-10 | R-AND-16, R-AND-57 | Performance gate | 4 | 3 |
| LAW-11 | R-AND-15 | Performance gate | 4 | 2 |
| LAW-12 | R-AND-19, R-AND-53 | Compose UI gate | 1, 4 | 2, 11 |
| LAW-13 | R-AND-01, R-AND-06 | Architecture gate | 8 | 9 |
| LAW-14 | R-AND-36, R-AND-60 | Release gate | 9 | 12 |
| LAW-15 | R-AND-18, R-AND-51 | Compose UI gate | 1 | 11 |

### 19.3 Adoption checklist for an existing codebase

- [ ] Audit screens against LAW-01/02: who writes each state?
- [ ] Audit durable facts against LAW-03: any second source of truth?
- [ ] Run `adb shell am kill` restore tests for the top five screens (LAW-04).
- [ ] Grep for `GlobalScope` and `runBlocking` (LAW-07/08/09).
- [ ] Enable StrictMode in debug and collect one week of findings (LAW-09).
- [ ] Run Compose compiler metrics and list unstable hot boundaries (LAW-11).
- [ ] Inventory previews per screen state (LAW-12).
- [ ] Record minSdk/targetSdk decision and the last behavior-change audit (LAW-14).
- [ ] Walk the top three flows with TalkBack (LAW-15).

Exceptions found during adoption are recorded per section 3.3 and tracked with expiry conditions.
### 19.4 Failure-mode index (law found by symptom)

Reviewers and on-call engineers reach this file by symptom. Each row names the law whose violation produces the observed failure.

| Symptom | Most likely violated law | First verification step |
| --- | --- | --- |
| Two widgets show different values for the same fact | LAW-01 or LAW-03 | Trace writers of the value; count owners. |
| Screen blank or crashed after restore from background | LAW-04 | Run `adb shell am kill`, relaunch, inspect. |
| Upload or sync stops when the user navigates away | LAW-05 or LAW-07 | Check which scope launched the work. |
| App keeps working after "cancel": requests continue | LAW-08 | Inspect catch blocks and loop suspension points. |
| ANR in `main` with `ReadFileSync`/`SQLite` in the trace | LAW-09 | StrictMode + trace of the blocking call site. |
| Whole screen recomposes on every animation frame | LAW-10 | Layout Inspector recomposition counts. |
| Feed rows recompose although nothing changed | LAW-11 | Compose compiler metrics: unstable params. |
| Error/empty state missing, found by QA in design review | LAW-12 | Count previews per state. |
| Full build over five minutes; features import each other | LAW-13 | Dependency graph + build scan. |
| `NoSuchMethodError` reports from old devices | LAW-14 | Lint NewApi suppressions audit. |
| TalkBack reads nothing or reads twice on a control | LAW-15 | Walk the flow with TalkBack. |
| ViewModel tests hang or fail with real dispatchers | LAW-07 | Check injected dispatchers and test scope. |
| Requests hang indefinitely on a bad network | LAW-07/R-AND-28 | Check OkHttp timeout configuration. |
| Duplicate rows after refresh on two screens | LAW-03 | Check for a second write path. |
| Dialog disappears after rotation | LAW-06/LAW-04 | Where is the dialog's controlling state? |

### 19.5 Glossary of terms used by the laws

- **UI state**: the complete description of what a screen renders at a moment; modeled as one immutable type per screen.
- **Event / intent**: a one-shot user or system action that a stateful owner consumes exactly once.
- **Source of truth**: the owner whose value is authoritative for a fact; on Android typically Room or DataStore behind a repository.
- **Projection**: a derived, possibly re-shaped view of the truth, computed at read time, never stored as a parallel copy.
- **Process death**: the OS destroying the process without a callback; the restore path must still be correct.
- **Configuration change**: component recreation while the process survives (rotation, theme, locale, font scale, window resize).
- **Structured scope**: a `CoroutineScope` whose lifetime is matched to the work and whose jobs are cancelled with it.
- **Cooperative cancellation**: cancellation that takes effect at suspension points, `ensureActive` checks, or interruptible blocking calls.
- **Stable parameter**: a composable input the compiler trusts for equality across recompositions.
- **Restart group**: the compiler-generated scope of recomposition; state reads inside it schedule its recomposition.
- **Deferred read**: a state read moved into a lambda executed at layout or draw phase, avoiding composition re-runs.
- **Preview**: an IDE-rendered, parameter-driven instantiation of a composable for one state and environment.
- **Threshold**: the measurable condition that justifies a structural change such as module extraction.
- **Version guard**: a `Build.VERSION.SDK_INT` check with a complete fallback, required for APIs above minSdk.
- **Semantics**: the machine-readable description of a composable (role, label, state, actions) shared by accessibility services and tests.

## 20. Law verification quick reference

Each law has a mechanical verification that fits CI or a pre-merge manual pass. These are the fast checks; the gate checklists formalize them with evidence.

### 20.1 LAW-01 verification

- Grep screens for direct repository/data-layer usage: `rg "Repository" --glob "**/ui/**"` should return only route/ViewModel wiring.
- ViewModel review: no public `MutableStateFlow`; `asStateFlow()` at the boundary.
- One-shot events are consumed via `Channel.receiveAsFlow()` or `SharedFlow` with replay zero, not boolean state fields.

### 20.2 LAW-02 verification

- Leaf composables take `value`/`onValueChange` pairs or data + callbacks; grep leaf files for `viewModel` references (must be zero).
- Public composables have a stateless signature; stateful overloads wrap them.

### 20.3 LAW-03 verification

- Count writers per table/setting: repository write methods only; `rg "Dao\\." --glob "**/ui/**"` and `rg "DataStore" --glob "**/ui/**"` return nothing.
- No `object ...Cache` with mutable fields in app code.

### 20.4 LAW-04 verification

- Restore test per critical screen: navigate deep, input data, `adb shell am kill <package>`, relaunch from Recents, compare state.
- `SavedStateHandle` holds identifiers/primitives only; sizes checked via review, `rememberSaveable` types have Savers.

### 20.5 LAW-05 verification

- `rg "GlobalScope"` returns nothing in app modules.
- Collection from Views uses `repeatOnLifecycle(STARTED)`; Compose uses `collectAsStateWithLifecycle`.
- No `Activity`/`View`/`Fragment` types in repository or singleton constructors.

### 20.6 LAW-06 verification

- Rotate/split-screen/locale test in the screen checklist; CI emulator test for the top screens.
- `rg "configChanges"` in the manifest: every occurrence has a documented justification comment.

### 20.7 LAW-07 verification

- Every `launch`/`async` is lexically inside a named scope (`viewModelScope`, `lifecycleScope`, `@ApplicationScope`, worker scope); no bare `CoroutineScope(...)` outside DI.
- `async` occurrences all have matching `await` in the same function.

### 20.8 LAW-08 verification

- `rg "catch \\(e: Exception\\)"` inside suspend functions reviewed for `CancellationException` rethrow; a lint/Konsist rule is preferred.
- CPU loops contain `ensureActive()` or a suspension point per batch.

### 20.9 LAW-09 verification

- StrictMode enabled in the debug Application class; violations logged and triaged.
- `rg "runBlocking"` returns matches only under `**/test/**` or documented worker-thread setup.
- Repository I/O methods are `suspend` and wrap work in `withContext(Dispatchers.IO)` or use non-blocking libraries.

### 20.10 LAW-10 verification

- Layout Inspector recomposition counts on the top three screens during a scripted interaction; no whole-screen recomposition on per-frame state.
- High-frequency values cross boundaries as lambdas or `State`, not eagerly-read values.

### 20.11 LAW-11 verification

- Compose compiler metrics report per module; shared components show zero unstable parameters, or the stability configuration file justifies each entry.
- `rg "@Immutable"` annotated classes reviewed for `var` fields (must be none).

### 20.12 LAW-12 verification

- Preview count per screen equals the number of meaningful states (loading, empty, error, success variants); previews compile in CI.
- No preview instantiates a ViewModel or Hilt graph.

### 20.13 LAW-13 verification

- Dependency graph exported in CI; forbidden edges (feature-to-feature, data-to-ui) fail the build.
- Build scan history tracked; module extraction decisions recorded with the threshold numbers that triggered them.

### 20.14 LAW-14 verification

- Lint `NewApi` has zero suppressions in app modules.
- Each `targetSdk` bump PR contains the behavior-change audit list and emulator tests at minSdk and latest.

### 20.15 LAW-15 verification

- Semantics-based UI tests assert roles and states for the top flows.
- Manual TalkBack pass recorded per release for critical flows; touch-target check on icon buttons.

## 21. Where each law deepens

The laws stay principle-level by design. The depth lives in sibling files:

- State and concurrency mechanics: `../references/coroutines-and-flow-depth.md` (scopes, exceptions, cancellation, Flow policies, testing).
- UI-state catalog and per-state composition: `../references/android-compose-ui-states.md` (the 35-state mapping, offline and conflict states, contrast and touch targets).
- Checkable rules: `../rules/android-rule-catalog.md` (R-AND-01 through R-AND-60 with verification methods).
- Gate evidence: `../checklists/android-gate-checklists.md` (pass/fail/N-A marking with expected evidence per gate).
- Sequenced application: `../workflows/android-feature-workflows.md` (nine end-to-end workflows citing law IDs at decision points).
- Contrast code: `../examples/annotated-kotlin-examples.md` (twelve annotated good/bad pairs).
- Library facts: `../sources/android-library-repos.md` and `../sources/android-platform-repos.md`.
- Security specifics: `../workflows/android-security-and-build-hardening.md` (LAW-14's store-facing items and LAW-09's release logging rules land there).
## 22. Worked cases: several laws applied together

Laws are easiest to internalize on concrete features. Each case below walks a realistic task, names the laws applied at each decision, and shows the resulting code shape. These cases are worked illustrations, not templates to copy blind.

### 22.1 Case A: offline-first notes screen

**Task.** A notes screen listing the user's notes, editable offline, syncing when connectivity returns.

**Decision 1 — data flow (LAW-01, LAW-02).** One `NotesUiState`, one writer (the ViewModel), leaves stateless. The screen receives state and four callbacks: `onNoteClick`, `onCreateNote`, `onNoteEdited`, `onRetrySync`.

**Decision 2 — truth placement (LAW-03).** Room is the source of truth. The remote API never feeds the UI directly; sync writes through the repository into Room, and every screen observes the Room stream. Offline edits write locally immediately (optimistic by construction) and a sync worker pushes pending changes.

**Decision 3 — restore and configuration change (LAW-04, LAW-06).** The selected note id lives in navigation arguments read through `SavedStateHandle`. The draft text of the open editor is a `SavedStateHandle` field. The list scroll position is `rememberLazyListState`. Content itself is rehydrated from Room on restore, so saved state stays small.

**Decision 4 — scopes (LAW-07, LAW-08).** Screen reads are collected with `collectAsStateWithLifecycle`. Sync is a `CoroutineWorker` (survives process death and app exit). The editor's save call runs in `viewModelScope` with a `withTimeout`, mapping `TimeoutCancellationException` to a retryable error state and rethrowing any other cancellation.

**Decision 5 — threading (LAW-09).** Room suspend DAOs; JSON encode of the sync payload on `Dispatchers.Default`; nothing blocks main.

```kotlin
// Domain state, immutable (LAW-11 shape).
data class NotesUiState(
    val notes: ImmutableList<NoteUi> = persistentListOf(),
    val isSyncing: Boolean = false,
    val offline: Boolean = false,
    val pendingSyncCount: Int = 0,
)

@HiltViewModel
class NotesViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val noteRepository: NoteRepository,
) : ViewModel() {
    private val selectedNoteId: String = checkNotNull(savedStateHandle["noteId"])

    // Projection of the truth (LAW-03), cached as a Flow, not as a copy.
    val uiState: StateFlow<NotesUiState> = combine(
        noteRepository.observeNotes(),
        noteRepository.observeSyncStatus(),
    ) { notes, sync ->
        NotesUiState(
            notes = notes.map(Note::toUi).toImmutableList(),
            isSyncing = sync.isRunning,
            offline = sync.isOffline,
            pendingSyncCount = sync.pendingCount,
        )
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), NotesUiState())

    fun onNoteEdited(text: String) {
        viewModelScope.launch {
            // Local write is immediate and authoritative for display (LAW-03).
            noteRepository.saveDraft(selectedNoteId, text)
        }
    }

    fun onRetrySync() { noteRepository.requestSync() }   // delegates to the worker
}
```

**Restore verification.** Deep-link into a note, type a draft, `adb shell am kill <package>`, relaunch from Recents: note list rehydrates from Room, draft restores from `SavedStateHandle`, the sync worker resumes (WorkManager). All three behaviors are the LAW-04 test, and each maps to one state home decided above.

**Common failure points in this case.** Writing the API response straight into the UI (second source of truth); storing the draft only in a `TextField` local state (lost on process death); launching sync from the screen scope (dies with the screen).

### 22.2 Case B: media feed performance rescue

**Task.** A social feed screen drops frames while playing an animated progress bar per row and scrolling on a mid-range device. Profiling shows whole-screen recomposition per frame and unstable row models.

**Diagnosis (LAW-10, LAW-11).** The screen root read `playerState.positionMs` (a per-frame value) to pass into each row; row models used `List` and a `var` field, so the compiler marked them unstable and skipping was off.

**Fix 1 — locality.** The per-frame position read moved into a deferred lambda inside the seek bar, which reads it in the draw phase (`drawBehind`). Track changes (rare) still recompose the header eagerly. Lyrics subtree stops recomposing per frame.

**Fix 2 — stability.** Row models became `data class` with `val` fields and `ImmutableList` collections. A third-party `java.util.Date` field was converted to a stable epoch millis `Long` at the boundary.

**Fix 3 — verification.** Layout Inspector recomposition counts before/after; Compose compiler metrics show zero unstable parameters on the row boundary; JankStats p95 frame time on the target device drops below budget.

```kotlin
// Stable row model (LAW-11).
@Immutable
data class FeedRowUi(
    val id: String,
    val authorName: String,
    val postedAtMillis: Long,
    val tags: ImmutableList<String>,
)

// Deferred read for per-frame state (LAW-10).
@Composable
fun FeedRow(
    item: FeedRowUi,
    progressProvider: () -> Float,       // deferred: draw-phase read, no recomposition
    onOpen: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    Row(modifier = modifier.fillMaxWidth().clickable(role = Role.Button) { onOpen(item.id) }) {
        Column(Modifier.weight(1f)) {
            Text(item.authorName, style = MaterialTheme.typography.titleSmall)
            Text(formatTimestamp(item.postedAtMillis), style = MaterialTheme.typography.bodySmall)
        }
        ProgressRing(progress = progressProvider)   // reads in draw phase
    }
}

// Screen: no per-frame reads at the root.
@Composable
fun FeedScreen(state: FeedUiState, onOpen: (String) -> Unit) {
    LazyColumn {
        items(state.rows, key = { it.id }, contentType = { "feed_row" }) { row ->
            FeedRow(
                item = row,
                progressProvider = { state.playbackProgressFor(row.id) },
                onOpen = onOpen,
            )
        }
    }
}
```

**Why the ordering matters.** Stability (LAW-11) without locality (LAW-10) still recomposes wide; locality without stability still re-runs rows because inputs cannot be trusted. Both are needed, and both are verified by measurement, not intuition (LAW-09 keeps the frame budget as the referee).

### 22.3 Case C: legacy View screen migrated to Compose under compatibility constraints

**Task.** A settings screen in XML with a custom View-based toggle migrates to Compose. `minSdk` is 24; `targetSdk` is 35. The screen is reachable by deep link and is the most-used screen by TalkBack users.

**Decision 1 — incremental migration (LAW-02, LAW-06).** The Fragment stays; its content is replaced by a `ComposeView` bound to `viewLifecycleOwner`. The ViewModel is unchanged, so no behavior changes land with the rendering change. State comes from the same `StateFlow` the View code used.

**Decision 2 — compatibility (LAW-14).** The toggle previously read a new-API preference method; the migration adds a version-guarded wrapper with a complete fallback. `targetSdk` behavior audit: notification-permission behavior does not apply here, but edge-to-edge does — insets are handled with `WindowInsets` modifiers instead of the legacy `fitsSystemWindows`.

**Decision 3 — semantics parity (LAW-15).** The custom toggle had a TalkBack bug (double announcement) that the migration fixes: the Compose control uses `toggleable` with `Role.Switch`, a `stateDescription`, and a 48 dp target. Semantics-based tests replace the old Espresso accessibility checks.

**Decision 4 — previews (LAW-12).** The new composable renders from a `SettingsUiState` parameter; previews cover default state, controlled mode, restricted mode, and 200% font scale. Paparazzi screenshot tests pin the four states.

```kotlin
@Composable
fun SettingsRoute(
    viewModel: SettingsViewModel,
    onOpenAbout: () -> Unit,
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    SettingsScreen(
        state = state,
        onToggled = viewModel::onToggled,
        onOpenAbout = onOpenAbout,
    )
}

@Composable
fun SettingsRow(
    title: String,
    checked: Boolean,
    enabled: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .heightIn(min = 48.dp)
            .toggleable(
                value = checked,
                enabled = enabled,
                role = Role.Switch,
                onValueChange = onCheckedChange,
            )
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(title, Modifier.weight(1f), style = MaterialTheme.typography.bodyLarge)
        Switch(checked = checked, onCheckedChange = null, enabled = enabled)  // null handler: row is the toggle target
    }
}
```

**Version-guarded preference wrapper (LAW-14):**

```kotlin
fun SharedPreferences.getIntCompat(key: String, def: Int): Int =
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
        getInt(key, def)
    } else {
        getString(key, def.toString())?.toIntOrNull() ?: def
    }
```

**Verification pass.** Restore test (`am kill`) after toggling; rotation keeps the screen stable because state lives in the ViewModel; TalkBack walk confirms one announcement per row; lint `NewApi` clean; previews compile in CI.

**Common failure points.** Migrating the ViewModel at the same time as the renderer (two variables in one change); forgetting the deep-link path in the migration checklist; keeping the XML file "temporarily" and letting both renderers drift.
## 23. Law enforcement automation

Laws hold when they are enforced mechanically where possible and socially where not. This section collects the automation that keeps each law from eroding. The rule catalog (`../rules/android-rule-catalog.md`) references these same mechanisms; here they are grouped by law so the mapping from principle to enforcement is explicit.

### 23.1 Static analysis targets per law

| Law | Mechanical check | Tooling approach |
| --- | --- | --- |
| LAW-01/02 | UI package must not import repositories/DAOs; leaves must not reference ViewModels | Konsist-style architecture tests or a custom lint rule on imports |
| LAW-03 | Only repositories reference DAOs and DataStore | Import-scoped architecture test |
| LAW-04/06 | `configChanges` audit; `SavedStateHandle` usage review | Lint checks plus a manual checklist item |
| LAW-05/07 | No `GlobalScope`, no bare `CoroutineScope(...)` outside DI, no activity types in singletons | Detekt custom rules or Konsist |
| LAW-08 | `catch (Exception)` inside suspend functions must rethrow cancellation | Detekt rule + code review gate |
| LAW-09 | No `runBlocking` outside tests; StrictMode findings tracked | Detekt + debug-build StrictMode |
| LAW-10/11 | Compiler metrics instability report on shared components | Compose compiler metrics in CI, diffed per PR |
| LAW-12 | Preview files compile (they do, as part of the build); preview count per state | Simple file/test convention |
| LAW-13 | Forbidden module edges fail the build | Dependency-analysis plugin or Konsist module rules |
| LAW-14 | Lint `NewApi` zero-suppression policy | Lint as CI blocker |
| LAW-15 | Semantics assertions on critical flows | Compose UI tests |

### 23.2 Konsist-style architecture test example

A single test class encodes the import and dependency laws. It runs as a plain JVM unit test, so it fits any CI.

```kotlin
class ArchitectureLawsTest {
    @Test
    fun `LAW-01 UI layer must not import data layer`() {
        Konsist.scopeFromProduction("**/feature/**/ui/**")
            .files
            .assertFalse { it.imports.any { import -> import.contains(".data.") } }
    }

    @Test
    fun `LAW-02 composables must not reference ViewModels below the route`() {
        Konsist.scopeFromProduction()
            .files
            .filter { it.path.contains("/ui/components/") }
            .assertFalse { it.imports.any { import -> import.endsWith("ViewModel") } }
    }

    @Test
    fun `LAW-03 DAOs are referenced only from repositories`() {
        Konsist.scopeFromProduction()
            .files
            .assertFalse { file ->
                file.imports.any { it.contains(".dao.") } && !file.path.contains("/data/repository/")
            }
    }

    @Test
    fun `LAW-13 features must not depend on features`() {
        Konsist.scopeFromModules(regex = Regex(":feature:.*"))
            .imports
            .assertFalse { it.contains(".feature.") && it != it.moduleOwnPackage }
    }
}
```

### 23.3 Detekt-style concurrency checks

Concurrency rules fit detekt's custom-rule API or its `potential-bugs` style configuration. The three highest-value checks:

```kotlin
// Rule 1: GlobalScope is forbidden (LAW-07).
class NoGlobalScope : Rule("NoGlobalScope") {
    override fun visitProperty(property: KtProperty) = inspect(property)
    override fun visitCallExpression(expression: KtCallExpression) {
        if (expression.calleeExpression?.text == "GlobalScope") {
            report(CodeSmell(issue, Entity.from(expression), "LAW-07: use a DI-provided scope"))
        }
    }
}

// Rule 2: runBlocking is forbidden outside test sources (LAW-09).
class NoRunBlockingInProduction : Rule("NoRunBlockingInProduction") {
    override fun visitCallExpression(expression: KtCallExpression) {
        if (expression.calleeExpression?.text == "runBlocking" && !isTestSource) {
            report(CodeSmell(issue, Entity.from(expression), "LAW-09: use suspend functions"))
        }
    }
}

// Rule 3: catch-all in suspend functions must rethrow cancellation (LAW-08).
class SuspendCatchMustRethrowCancellation : Rule("SuspendCatchMustRethrowCancellation") {
    override fun visitCatchBlock(catchBlock: KtCatchBlock) {
        val inSuspend = catchBlock.parentsWithinFunction { it.hasModifier(KtTokens.SUSPEND_KEYWORD) }
        val catches = catchBlock.catchClauseParameter?.text ?: ""
        val rethrows = catchBlock.statements.any { it.text.contains("CancellationException") }
        if (inSuspend && catches.contains("Exception") && !rethrows) {
            report(CodeSmell(issue, Entity.from(catchBlock), "LAW-08: rethrow CancellationException"))
        }
    }
}
```

### 23.4 Compose compiler metrics gate

Enable metrics on PR builds and fail (or annotate) when shared components gain unstable parameters:

```kotlin
// In the convention plugin (build logic).
kotlinOptions {
    freeCompilerArgs += listOf(
        "-P",
        "plugin:androidx.compose.compiler.plugins.kotlin:metricsDestination=" +
            layout.buildDirectory.dir("compose-metrics").get().asFile.absolutePath,
        "-P",
        "plugin:androidx.compose.compiler.plugins.kotlin:reportsDestination=" +
            layout.buildDirectory.dir("compose-reports").get().asFile.absolutePath,
    )
}
```

A small script parses `composables.csv` and flags rows where `skippable=0` and `restartable=1` for files under shared/design-system packages (LAW-11), printing the unstable parameters to the PR comment.

### 23.5 StrictMode configuration (LAW-09)

```kotlin
class CollestroApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        if (BuildConfig.DEBUG) {
            StrictMode.setThreadPolicy(
                StrictMode.ThreadPolicy.Builder()
                    .detectDiskReads()
                    .detectDiskWrites()
                    .detectNetwork()
                    .detectCustomSlowCalls()
                    .penaltyLog()
                    .build(),
            )
            StrictMode.setVmPolicy(
                StrictMode.VmPolicy.Builder()
                    .detectLeakedClosableObjects()
                    .detectActivityLeaks()
                    .detectLeakedRegistrationObjects()
                    .penaltyLog()
                    .build(),
            )
        }
    }
}
```

StrictMode output is collected in the emulator test job and grepped for new violation signatures; a new signature blocks merge until triaged.

### 23.6 CI restore test (LAW-04)

A scripted instrumented test path runs on the PR emulator:

1. Install, navigate to the target screen via UI test actions, enter data.
2. Shell out: `device.executeShellCommand("am kill $packageName")`.
3. Relaunch the app and assert the restored state (list rehydrated, draft present).

The test is expensive; it runs for the five critical screens, not every screen. Its assertions live next to the screen's UI test file so they evolve together.

### 23.7 Enforcement philosophy

- **Mechanical where cheap**: import rules, GlobalScope, runBlocking, NewApi, module edges — all are string-level checks that never need judgment.
- **Gate where judgment is needed**: stability triage, previews per state, TalkBack walks — these are gate checklist items with evidence, not automated pass/fail.
- **Record exceptions**: every suppression carries a comment naming the law and the expiry condition (section 3.3), so automation can grep for expired exceptions.
- **Prefer prevention over detection**: the workflows (`../workflows/android-feature-workflows.md`) bake the decisions in at authoring time; enforcement is the safety net, not the plan.
### 23.8 Version-guard policy example (LAW-14)

A tiny extension set keeps guarded call sites uniform, so lint and review both read them at a glance:

```kotlin
inline fun <T> ifAtLeast(version: Int, block: () -> T): T? =
    if (Build.VERSION.SDK_INT >= version) block() else null

inline fun <T> ifSdkIn(range: IntRange, block: () -> T): T? =
    if (Build.VERSION.SDK_INT in range) block() else null

// Usage: the fallback is required by policy — the compiler will not enforce it,
// so a Konsist rule requires every ifAtLeast call site to be an expression with else.
val value = ifAtLeast(Build.VERSION_CODES.TIRAMISU) { readNewStyle() } ?: readLegacyStyle()
```

Policy detail: wrappers must be feature-complete on both branches; `?:` with a stub fallback is a review finding, not a compatibility strategy.

### 23.9 Preview count convention (LAW-12)

A simple convention keeps preview coverage visible without a custom tool: one preview file per screen, named `XPreview.kt`, containing one provider per state family and one multi-preview annotation per environment variant. A JVM test asserts the file exists for each screen listed in a manifest-of-screens text file owned by the design system module:

```kotlin
@Test
fun `every registered screen has a preview file`() {
    val screens = File("screens.manifest").readLines().filter { it.isNotBlank() }
    screens.forEach { screen ->
        val preview = File("src/main/kotlin/ui/screen/$screen/${screen}Preview.kt")
        assertTrue(preview.exists(), "LAW-12: missing preview file for $screen")
    }
}
```

The manifest is updated in the same PR that adds a screen, which makes the preview requirement impossible to forget quietly.

## 24. Summary of the laws layer

The fifteen laws compress into five sentences:

1. State flows down, events flow up, one writer per fact (LAW-01 through LAW-03).
2. The platform can destroy and rebuild at any moment; place state so death and recreation are handled by construction (LAW-04 through LAW-06).
3. Concurrency is structured and cooperative, and the main thread only draws and dispatches (LAW-07 through LAW-09).
4. Composition cost is controlled by locality and stability, verified by previews and measurement (LAW-10 through LAW-12).
5. Structure, compatibility, and accessibility are decisions made consciously with thresholds, guards, and semantics (LAW-13 through LAW-15).

Every other document in `collestro-android` assumes these laws. When a rule, workflow, checklist, or example appears to contradict a law, the law stands, the exception is recorded per section 3.3, and the sibling file is corrected in the same change.
## 25. Maintaining the laws layer

### 25.1 Proposing a new law

A candidate law needs more than opinion. A proposal carries:

1. The one-sentence statement, phrased absolutely.
2. At least three real failure instances from this codebase or reviews, with the failure mode named (crash, leak, jank, lost state, inaccessible UI, untestable tangle).
3. The mechanism: why the failure repeats (platform contract, framework design decision, or structural property of the codebase).
4. The verification: how a reviewer or CI detects violation mechanically or by gate.
5. The interaction map: which existing laws it strengthens, which it can collide with, and its position in the section 3.1 priority order.

Proposals that cannot name the failure mode are style preferences; they belong in the rule catalog as SHOULD rules, not in the laws layer.

### 25.2 Reviewing and retiring

- The laws file is reviewed once per Compose/Kotlin major adoption wave (for example, adopting a new Compose compiler mode) and after every `targetSdk` bump.
- A law is retired only when the platform constraint it encodes disappears (for example, a behavior becomes unnecessary at every supported API level); retirement notes stay in the change log of the PR, not as dead text here.
- A law is refined (never weakened) when an edge case shows the naive reading is wrong: the edge case moves into the law's edge-cases section, and the conflict table in section 3.2 gains a row if a new collision appeared.

### 25.3 Consistency contract with sibling files

This file is the source of truth for law wording. Sibling files reference laws by ID (LAW-01 through LAW-15) and must not restate them in different words. When a law's wording changes, a search for its ID across `collestro-android` finds every reference to update; the cross-reference matrix in section 19.2 is re-validated in the same change.

The dependency direction is one-way: laws never cite rules, workflows, or examples as their authority (they cite platform contracts and framework design), while all siblings cite laws as theirs. This keeps the layer stable when tools change — the OkHttp timeout default changing does not touch LAW-09, it only touches the networking rules that implement it.
### 25.4 Quick sanity pass for reviewers

A reviewer can validate the laws layer in under ten minutes using this sequence:

1. Read section 2 (index) and section 3 (conflict resolution); confirm no new collision is unlisted.
2. Spot-check two laws against recent PRs: pick the law most likely to be touched (usually LAW-04, LAW-07, or LAW-11) and verify the mechanical check from section 20 on one changed file.
3. Verify the cross-reference matrix (section 19.2) still points to files that exist; relative links break when files move.
4. Grep for expired exceptions: `rg "LAW-\\d\\d"` next to the word `until` and confirm expiry conditions are still valid.
5. Confirm the failure-mode index (section 19.4) contains the newest recurring symptom from incident review, adding a row if not.

This pass keeps the laws layer synchronized with the codebase it governs; a laws file that drifts from reality is worse than none, because it lends false authority to outdated constraints.

## 26. Law decision cards

A decision card is the operational form of a law: what a reviewer or author actually does at the moment the law becomes relevant mid-change. The full treatments (sections 4 through 18) carry origin, evidence, examples, and edge cases; section 20 carries the mechanical checks; the cards below carry the moment of use — the trigger phrase, the first move, the check pointer, the escape hatch, and one nuance from review practice. Cards cite their check by section number instead of restating it, and each card can be quoted in a review comment on its own.

### 26.1 LAW-01 card: unidirectional data flow

- **Trigger**: "the badge and the list disagree", "the field resets itself", or two writers found for one visible value.
- **First move**: enumerate every writer of the fact; keep exactly one and route the others through it.
- **Check**: the greps in section 20.1 plus the single-writer question in review.
- **Escape hatch**: none as a mutation; a second visible value is always a projection computed from the truth (glossary, section 19.5).
- **Card note**: the most common hidden second writer is a `remember` copy of repository state inside a leaf composable.

### 26.2 LAW-02 card: state hoisting

- **Trigger**: "we cannot preview this component", or a leaf composable imports a ViewModel.
- **First move**: split the signature into values plus callbacks; wrap the stateful owner around the now-stateless leaf.
- **Check**: section 20.2 — leaf files must not reference `viewModel`.
- **Escape hatch**: leaf-local `remember` for purely visual state (scroll position, text field draft below the owner) is not a violation.
- **Card note**: hoist ownership, not the read; the 3.2 collision row between LAW-02 and LAW-10 settles placement disputes.

### 26.3 LAW-03 card: single source of truth

- **Trigger**: "we keep a copy in the ViewModel so it renders fast", or duplicate rows after a refresh.
- **First move**: promote the durable store to truth, reduce the ViewModel to a `stateIn` projection, delete the parallel copy.
- **Check**: section 20.3 — writer count per table and store, plus no mutable cache objects.
- **Escape hatch**: ephemeral, session-only data may live in memory when nothing ever persists it.
- **Card note**: second write paths are found by tracing who calls DAO write methods, not by reading the UI code.

### 26.4 LAW-04 card: process death

- **Trigger**: "restore works on my device", or a form field stored in plain `remember`.
- **First move**: route identifiers and small primitives through `SavedStateHandle`/`rememberSaveable`; rehydrate heavy content from the store on restore.
- **Check**: section 20.4 — the `adb shell am kill` restore test per critical screen.
- **Escape hatch**: content re-derivable within one frame and cheap to refetch may be dropped from saved state, with a comment saying so.
- **Card note**: the emulator kill test is the only faithful reproduction; a background/foreground cycle is not process death.

### 26.5 LAW-05 card: lifecycle outlives components

- **Trigger**: a repository or singleton constructor takes an `Activity`, `View`, or `Fragment`; work stops when a screen closes.
- **First move**: move the dependency boundary to app scope; pass identifiers and callbacks, never component references.
- **Check**: section 20.5 — `GlobalScope` grep and component-type audit in long-lived constructors.
- **Escape hatch**: view-scoped work is legitimate only when the work exists to render that view.
- **Card note**: `GlobalScope` is the visible symptom; a captured `Context` is usually the underlying disease.

### 26.6 LAW-06 card: configuration change

- **Trigger**: a screen refetches on rotation, or a dialog disappears when the device is turned.
- **First move**: move the controlling state to the ViewModel or `SavedStateHandle`; let the UI recreate itself from state.
- **Check**: section 20.6 — rotation/locale/font-scale test plus the `configChanges` manifest audit.
- **Escape hatch**: a declared `configChanges` entry is allowed with a written justification comment at the manifest line.
- **Card note**: rotation is the least interesting configuration; font scale and locale breaks reach more users.

### 26.7 LAW-07 card: structured concurrency

- **Trigger**: a bare `CoroutineScope(Dispatchers...)` in production code, or work that "must finish" after its screen dies.
- **First move**: attach the work to the matching owner scope; move survivor work to an app-scoped repository or WorkManager.
- **Check**: section 20.7 — every `launch`/`async` lexically inside a named scope; `async` paired with `await`.
- **Escape hatch**: a DI-owned application scope with a documented lifetime is the sanctioned owner for app-lifetime work.
- **Card note**: an `async` without a same-function `await` is an orphaned failure path even when it "works".

### 26.8 LAW-08 card: cancellation is cooperative

- **Trigger**: requests continue after the user backs out, or a `catch` block swallows `CancellationException`.
- **First move**: rethrow cancellation, add `ensureActive()` to hot loops, wrap blocking calls in interruptible APIs.
- **Check**: section 20.8 — catch-block audit plus loop suspension-point review.
- **Escape hatch**: cleanup that must run during cancellation uses `withContext(NonCancellable)` — the sanctioned, narrow pattern.
- **Card note**: `runInterruptible` is the correct wrapper for SDK calls that block on locks or sockets.

### 26.9 LAW-09 card: the main thread

- **Trigger**: a StrictMode disk or network violation, or an ANR trace with `SQLite`/`ReadFileSync` on `main`.
- **First move**: move the blocking call behind a `suspend` wrapper on the IO dispatcher at the boundary; never inline "just this once".
- **Check**: section 20.9 — StrictMode findings triaged and empty, plus the dispatcher review.
- **Escape hatch**: none; a measured sub-millisecond exception still goes through the wrapper so the property stays mechanical.
- **Card note**: synchronous `SharedPreferences` reads and JSON parsing of large payloads are the usual silent offenders.

### 26.10 LAW-10 card: composition locality

- **Trigger**: the whole screen recomposes on every animation frame, or a state read high in the tree drives visible jank.
- **First move**: defer the read into the lambda of the smallest composable that consumes it (deferred read at layout/draw).
- **Check**: section 20.10 — recomposition counts from Layout Inspector on the scripted interaction.
- **Escape hatch**: a lambda that allocates per frame can defeat the win; measure before and after, keep the counts as evidence.
- **Card note**: the fix is usually moving one read into one lambda, not restructuring the screen.

### 26.11 LAW-11 card: stability

- **Trigger**: feed rows recompose although nothing changed for them, or the unstable report flags a hot boundary.
- **First move**: fix the model — immutable data class, `ImmutableList` collections, stability configuration for vetted third-party types.
- **Check**: section 20.11 — compose compiler metrics report clean for shared packages.
- **Escape hatch**: none for silencing; `@Immutable` on a mutable class is a lie the compiler believes and the user eventually sees.
- **Card note**: a lambda capturing an unstable value is itself unstable; hoist the capture above the boundary.

### 26.12 LAW-12 card: preview-driven design

- **Trigger**: "QA found an error state we never built", or a screen with no preview file.
- **First move**: enumerate the states from the sealed type; write one preview per variant with a `PreviewParameterProvider` for data shapes.
- **Check**: section 20.12 — preview inventory per screen state.
- **Escape hatch**: a state that genuinely cannot occur is documented on the sealed interface with the reason, and skipped.
- **Card note**: dark and 200% font variants belong on the four preview families that ship, not on every internal component.

### 26.13 LAW-13 card: modularization thresholds

- **Trigger**: build time over five minutes, features importing features, or "let's split modules" proposed on taste.
- **First move**: check the thresholds in section 20.13; if unmet, tighten package boundaries instead and record the decision.
- **Check**: section 20.13 — dependency graph and build-scan numbers against the thresholds.
- **Escape hatch**: below threshold, strict packages plus an architecture test are the sanctioned lightweight form.
- **Card note**: module count is a cost line, not a trophy; extraction has a measurable trigger or it waits.

### 26.14 LAW-14 card: backward compatibility

- **Trigger**: `NoSuchMethodError` reports from devices below the tested API level, or a `targetSdk` bump ticket lands.
- **First move**: version-guard the call with a complete fallback through a small wrapper function; audit the behavior-change diff.
- **Check**: section 20.14 — lint `NewApi` audit and the targetSdk audit record.
- **Escape hatch**: a lint suppression with an expiry comment tied to the minSdk plan, per section 3.3.
- **Card note**: guards live at call sites inside wrappers, which keeps the surrounding code readable without hiding the check.

### 26.15 LAW-15 card: accessibility semantics

- **Trigger**: TalkBack reads nothing, reads twice, or a UI test cannot find a control it should find.
- **First move**: set role, label, state, and actions in the composable that draws the element; merge or clear semantics deliberately with a comment.
- **Check**: section 20.15 — the TalkBack walk plus the semantics assertions in tests.
- **Escape hatch**: `clearAndSetSemantics` for decorative or synthesized content, justified by a comment on the element.
- **Card note**: semantics are the UI-test API too; the accessibility fix and the flaky-test fix are usually the same edit.

### 26.16 Using the cards

- A review comment may cite a card alone ("card 26.4: where does this field live after process death?"); the ID resolves to the full law for the author who wants the evidence.
- When a card's first move is insufficient — the situation involves two laws at once — escalate to section 3.2's collision table and record the resolution in the PR.
- A card is retired or amended only together with its law, in the same change, per section 25.2; cards never drift from their laws.
- New cards are added when review practice discovers a trigger phrase that recurs; the bar is three occurrences in review, the same evidentiary bar as section 25.1.

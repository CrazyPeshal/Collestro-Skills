# Android Rule Catalog (R-AND-01 to R-AND-60)

Collestro Android — rules layer. Sixty numbered rules in seven groups, each with a MUST/SHOULD/MUST NOT statement, a rationale, a verification method, short good and bad snippets, and the edge case where the rule needs judgment. Rules are the checkable form of the laws in `../laws/android-architecture-laws.md`; each rule cites its law.

## Table of contents

- [1. How to use this catalog](#1-how-to-use-this-catalog)
- [2. Severity legend](#2-severity-legend)
- [3. Architecture rules (R-AND-01 to R-AND-10)](#3-architecture-rules-r-and-01-to-r-and-10)
- [4. Compose UI rules (R-AND-11 to R-AND-22)](#4-compose-ui-rules-r-and-11-to-r-and-22)
- [5. Coroutines and Flow rules (R-AND-23 to R-AND-32)](#5-coroutines-and-flow-rules-r-and-23-to-r-and-32)
- [6. Networking and data rules (R-AND-33 to R-AND-42)](#6-networking-and-data-rules-r-and-33-to-r-and-42)
- [7. Dependency injection rules (R-AND-43 to R-AND-48)](#7-dependency-injection-rules-r-and-43-to-r-and-48)
- [8. Testing rules (R-AND-49 to R-AND-54)](#8-testing-rules-r-and-49-to-r-and-54)
- [9. Performance rules (R-AND-55 to R-AND-60)](#9-performance-rules-r-and-55-to-r-and-60)
- [10. Rule-to-law and gate index](#10-rule-to-law-and-gate-index)
- [11. Rule adoption plan](#11-rule-adoption-plan)
- [12. Rules by workflow mapping](#12-rules-by-workflow-mapping)
- [13. CI enforcement recipes](#13-ci-enforcement-recipes)
- [14. Anti-pattern quick reference](#14-anti-pattern-quick-reference)
- [15. Rule change log](#15-rule-change-log)
- [16. Verification matrix](#16-verification-matrix)
- [17. Worked review examples](#17-worked-review-examples)
- [18. Catalog FAQ](#18-catalog-faq)
- [19. Group summaries for onboarding](#19-group-summaries-for-onboarding)
- [20. Deep dives: the ten highest-impact rules](#20-deep-dives-the-ten-highest-impact-rules)
- [21. Catalog maintenance checklist](#21-catalog-maintenance-checklist)
- [22. Severity escalation and exception policy](#22-severity-escalation-and-exception-policy)
- [23. Quick-start card for reviewers](#23-quick-start-card-for-reviewers)
- [24. Relationship to the rest of the skill](#24-relationship-to-the-rest-of-the-skill)
- [25. Alphabetical-by-group rule index](#25-alphabetical-by-group-rule-index)
- [26. Bootstrap: enforcing the catalog on day one](#26-bootstrap-enforcing-the-catalog-on-day-one)
- [27. Summary](#27-summary)
- [28. Per-group review question banks](#28-per-group-review-question-banks)

## 1. How to use this catalog

### 1.1 What each rule entry contains

Every rule has six fixed fields:

- **Statement**: the MUST, SHOULD, or MUST NOT sentence. The modal verb is the contract.
- **Rationale**: the failure mode the rule prevents, tied to the law it implements.
- **Verification**: how to check it — in review, by grep, by lint/detekt, or in CI.
- **Good** and **Bad**: minimal contrast snippets. They are illustrative, kept short on purpose; deeper annotated pairs live in `../examples/annotated-kotlin-examples.md`.
- **Edge case**: the situation where the rule needs judgment, and how judgment is applied.

### 1.2 Using rules in review and gates

- During review, cite rules by ID (`R-AND-27`) in comments; the ID is the pointer to rationale and verification, so the comment stays short.
- During gates (`../checklists/android-gate-checklists.md`), checklist items reference the rule IDs they verify; evidence collected for a gate satisfies the rule and vice versa.
- During workflows (`../workflows/android-feature-workflows.md`), steps cite rules at decision points so the implementing engineer reads the exact contract at the moment it applies.

### 1.3 Changing rules

Rules change more often than laws: a library API shifts, a threshold moves, a team grows. Changing a rule requires updating its verification method in the same change, so a rule never exists without a checkable form. Law citations stay stable because laws do not restate library detail.

## 2. Severity legend

| Modal | Meaning | Gate behavior |
| --- | --- | --- |
| MUST | Non-negotiable. Violation blocks merge unless a recorded exception exists (law citation + expiry). | Fails the gate; exception requires a written note in the PR. |
| MUST NOT | Forbidden. Symmetric to MUST. | Fails the gate; exception requires a written note in the PR. |
| SHOULD | Strong default. Violations are allowed with justification but are tracked. | Gate item can be marked N/A with a one-line reason. |

Two conventions across the catalog: rules never contradict each other — where two could, the governing law's conflict-resolution order (LAW section 3.1) applies; and every rule names its verification so "how would this be caught" is never an open question.

## 3. Architecture rules (R-AND-01 to R-AND-10)

### R-AND-01 Layer dependencies point inward

- **Statement (MUST)**: The UI layer may depend on the domain layer; the domain layer may depend on nothing Android-specific; the data layer may depend on the domain. No dependency may point outward (domain-to-UI, data-to-UI, domain-to-Android-framework).
- **Rationale**: Inward-pointing dependencies keep the domain testable on the JVM and make the architecture readable from the dependency graph alone. Violating this is the first step toward a god module (LAW-01, LAW-13).
- **Verification**: Architecture test on imports (Konsist-style) in CI; module graph check if modularized.
- **Good**:
```kotlin
// :core:domain — pure Kotlin, no Android imports.
class ValidateCartUseCase(private val pricing: PricingPolicy) {
    operator fun invoke(cart: Cart): Result<Cart> = runCatching { pricing.validate(cart) }
}
```
- **Bad**:
```kotlin
// domain reaching outward for Context.
class ValidateCartUseCase(private val context: Context) { /* ... */ }
```
- **Edge case**: `android.net.Uri` in domain models is the classic temptation; model it as a `String` or a domain type and let the UI/data layer parse it.

### R-AND-02 One UI state per screen, exposed as StateFlow

- **Statement (MUST)**: Each screen exposes exactly one UI state type from its ViewModel as `StateFlow<UiState>`; the mutable form never leaves the ViewModel.
- **Rationale**: One state per screen makes render a function of state and keeps recomposition, testing, and logging traceable (LAW-01).
- **Verification**: Review: `asStateFlow()` at the boundary; grep for public `MutableStateFlow` fields in ViewModels returns nothing.
- **Good**:
```kotlin
private val _uiState = MutableStateFlow<CheckoutUiState>(CheckoutUiState.Idle)
val uiState: StateFlow<CheckoutUiState> = _uiState.asStateFlow()
```
- **Bad**:
```kotlin
val uiState = MutableStateFlow(CheckoutUiState.Idle)   // callers can write it
```
- **Edge case**: Wizard-style flows with genuinely distinct stages may use one sealed interface with stage children — still one exposed `StateFlow`.

### R-AND-03 Domain stays pure

- **Statement (MUST NOT)**: The domain module must not import `android.*`, `androidx.*` (except pure Kotlin annotations libraries that carry no runtime Android dependency), or instantiate framework classes.
- **Rationale**: A pure domain runs as a JVM unit test in milliseconds; every Android import drags a device or Robolectric into the loop (LAW-13).
- **Verification**: Lint/gradle check that `:core:domain` has no Android plugin applied; Konsist import test.
- **Good**:
```kotlin
data class Money(val minorUnits: Long, val currency: Currency) {
    operator fun plus(other: Money) = copy(minorUnits = minorUnits + other.minorUnits)
}
```
- **Bad**:
```kotlin
fun formatMoney(amount: Money, context: Context): String   // Context in domain
```
- **Edge case**: Formatter logic that needs locale lives at the boundary; domain returns a structured value, the UI formats with `stringResource`/`NumberFormat`.

### R-AND-04 One-shot events have one-shot delivery

- **Statement (MUST)**: Navigation, snackbars, and toasts are delivered as one-shot events (Channel-backed flow or equivalent) consumed exactly once, never as boolean fields in UI state.
- **Rationale**: Boolean event fields replay on recomposition and process restore; they also force manual resets that everyone forgets (LAW-01, LAW-04).
- **Verification**: Review: grep ViewModels for `showToast|shouldNavigate` boolean state fields.
- **Good**:
```kotlin
private val _events = Channel<CheckoutEvent>(Channel.BUFFERED)
val events: Flow<CheckoutEvent> = _events.receiveAsFlow()

fun onSubmit() {
    viewModelScope.launch {
        _events.send(CheckoutEvent.NavigateToConfirmation(orderId))
    }
}
```
- **Bad**:
```kotlin
data class CheckoutUiState(val navigateToConfirmation: Boolean = false)  // replays after restore
```
- **Edge case**: Events that must survive process death (an order confirmation) are state, not events: persist the fact, render it, clear it when acknowledged.

### R-AND-05 No framework Context below the UI layer

- **Statement (MUST)**: Repositories, use cases, and domain objects receive `@ApplicationContext Context` only where a platform resource genuinely is needed (open an input stream, resolve a resource) — and never hold `Activity` context.
- **Rationale**: Activity context in a long-lived object leaks every screen visited (LAW-05).
- **Verification**: Constructor review; detekt rule for `Context` parameters outside UI and app-level classes.
- **Good**:
```kotlin
class DocumentFileSource @Inject constructor(
    @ApplicationContext private val appContext: Context,   // application scope only
    @Dispatcher(Dispatchers.IO) private val io: CoroutineDispatcher,
) {
    suspend fun open(name: String): InputStream = withContext(io) { appContext.assets.open(name) }
}
```
- **Bad**:
```kotlin
class CartViewModel(activity: Activity) : ViewModel()   // leaks on every rotation
```
- **Edge case**: Compose `LocalContext.current` is fine inside composables; the rule governs what crosses into long-lived layers.

### R-AND-06 Features never depend on features

- **Statement (MUST)**: A feature module must not depend on another feature module; cross-feature interaction goes through navigation contracts or core modules.
- **Rationale**: Feature-to-feature edges recreate monolith coupling while paying module costs (LAW-13).
- **Verification**: Dependency-analysis plugin or Konsist module rule in CI.
- **Good**:
```kotlin
// :core:navigation
object CheckoutRoutes { const val CONFIRMATION = "checkout/confirmation/{orderId}" }
```
- **Bad**:
```kotlin
// :feature:orders/build.gradle.kts
implementation(project(":feature:checkout"))   // forbidden edge
```
- **Edge case**: A shared screen used by two features (a product picker) is not a feature-to-feature dependency: it is extracted to `:core` or a shared feature both depend on.

### R-AND-07 Local storage is the source of truth

- **Statement (MUST)**: Server-backed reads flow through the local database to the UI; the repository is the only writer of the database.
- **Rationale**: One write path and one read source eliminate divergence and make offline-first free (LAW-03).
- **Verification**: Grep UI/ViewModel modules for DAO or DataStore imports (must be none); review repository write methods.
- **Good**:
```kotlin
suspend fun refresh(): Result<Unit> = runCatching {
    taskDao.upsertAll(api.getTasks().map(TaskDto::toEntity))   // write path: API -> DB
}
fun observeTasks(): Flow<List<Task>> = taskDao.observeAll().map { it.map(TaskEntity::toDomain) }
```
- **Bad**:
```kotlin
fun loadTasks(): Flow<List<Task>> = flow { emit(api.getTasks().map { it.toDomain() }) }  // bypasses DB
```
- **Edge case**: Ephemeral reads (a one-shot search against the server) may bypass the database when results are not cacheable; the search screen must then model its own loading/error states explicitly.

### R-AND-08 Business logic lives in domain or ViewModel, not in composables

- **Statement (MUST NOT)**: Composable bodies must not contain business rules (pricing, validation, permission decisions); they render state and dispatch events.
- **Rationale**: Logic in composition is untestable off-device and re-executes on recomposition (LAW-01, LAW-09).
- **Verification**: Review; look for `if (price > ...)` style decisions inside composables.
- **Good**:
```kotlin
val state by viewModel.uiState.collectAsStateWithLifecycle()
Button(enabled = state.canSubmit, onClick = viewModel::onSubmit) { Text(stringResource(R.string.submit)) }
```
- **Bad**:
```kotlin
Button(enabled = cart.items.sumOf { it.price * it.qty } >= 10_00 && user.isVerified) { }
```
- **Edge case**: Pure display logic (formatting a date) is acceptable in composition; it is presentation, not business rules.

### R-AND-09 Navigation-derived state goes through SavedStateHandle

- **Statement (MUST)**: ViewModels read navigation arguments from `SavedStateHandle`, not from captured intents, bundles, or statics.
- **Rationale**: `SavedStateHandle` survives process death; statics do not (LAW-04).
- **Verification**: Review: ViewModel constructors reference `savedStateHandle` for any id used to load data.
- **Good**:
```kotlin
class OrderViewModel(savedStateHandle: SavedStateHandle, repo: OrderRepository) : ViewModel() {
    private val orderId: Long = checkNotNull(savedStateHandle["orderId"])
    val state = repo.observeOrder(orderId).map { OrderUiState.Ready(it) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), OrderUiState.Loading)
}
```
- **Bad**:
```kotlin
companion object { var lastOrderId: Long = 0 }   // static state across process death
```
- **Edge case**: Arguments that arrive late (pending deep link) are written into `SavedStateHandle` when they resolve, not stored in a static "pending" object.

### R-AND-10 No global mutable state

- **Statement (MUST NOT)**: Application code must not declare mutable singletons (`object` with `var`), mutable companion fields, or shared mutable `object` caches for state that any screen displays.
- **Rationale**: Global mutables are hidden second writers; they break LAW-01's single-writer contract and are invisible to tests.
- **Verification**: Detekt/grep for `object .*` followed by `var ` declarations; review.
- **Good**:
```kotlin
@Singleton
class CartRepository @Inject constructor(private val dao: CartDao) {   // state behind a contract
    fun observeCart(): Flow<Cart> = dao.observeCart().map(CartEntity::toDomain)
}
```
- **Bad**:
```kotlin
object CartStore { var items: MutableList<CartItem> = mutableListOf() }
```
- **Edge case**: Constant registries (`object Routes`, feature flags with immutable maps) are fine; the ban is on mutable state.

## 4. Compose UI rules (R-AND-11 to R-AND-22)

### R-AND-11 Screens are stateless shims

- **Statement (MUST)**: Route composables only collect state and forward callbacks; rendering logic lives in stateless screen composables that take values and lambdas.
- **Rationale**: The stateless screen is previewable, testable, and reusable; the shim is the only ViewModel-aware piece (LAW-01, LAW-02, LAW-12).
- **Verification**: Preview exists for the screen composable without a ViewModel; review.
- **Good**:
```kotlin
@Composable
fun ProfileRoute(vm: ProfileViewModel = hiltViewModel(), onEdit: () -> Unit) {
    ProfileScreen(state = vm.uiState.collectAsStateWithLifecycle().value, onRefresh = vm::onRefresh, onEdit = onEdit)
}
```
- **Bad**:
```kotlin
@Composable
fun ProfileScreen(vm: ProfileViewModel) { vm.uiState.collectAsState() /* welded */ }
```
- **Edge case**: Leaf components may take a `State<T>` parameter for high-frequency values (LAW-10); that is deferred reading, not welding.

### R-AND-12 Collect lifecycle-aware

- **Statement (MUST)**: State collection in Compose uses `collectAsStateWithLifecycle()`; collection in View code uses `repeatOnLifecycle(STARTED)`.
- **Rationale**: Plain collection keeps running while the screen is stopped, wasting work and risking updates to a stopped surface (LAW-05, LAW-06).
- **Verification**: Grep for `collectAsState()` (no WithLifecycle) and `onCreate`/`onStart` collectors without `repeatOnLifecycle`.
- **Good**:
```kotlin
val state by viewModel.uiState.collectAsStateWithLifecycle()
```
- **Bad**:
```kotlin
lifecycleScope.launch { viewModel.events.collect { handle(it) } }   // runs while stopped
```
- **Edge case**: Collection that must continue while stopped (media playback position for a notification) belongs to the service/scope that owns playback, not the screen.

### R-AND-13 All UI states modeled

- **Statement (MUST)**: Every screen state machine covers loading, empty, error (retryable/non-retryable), and success variants — or documents why a variant cannot occur.
- **Rationale**: Unmodeled states surface as blank screens in production; the state catalog in `../references/android-compose-ui-states.md` defines the full set.
- **Verification**: Preview per state; exhaustive `when` over the sealed interface (Kotlin enforces).
- **Good**:
```kotlin
sealed interface ListUiState {
    data object Loading : ListUiState
    data object Empty : ListUiState
    data class Error(val message: String, val isRetryable: Boolean) : ListUiState
    data class Ready(val items: ImmutableList<ItemUi>) : ListUiState
}
```
- **Bad**:
```kotlin
data class ListUiState(val items: List<ItemUi> = emptyList(), val error: String? = null, val loading: Boolean = false)
// boolean soup: 8 combinations, 4 meaningful, 4 impossible-but-renderable
```
- **Edge case**: Success-with-content-and-error (stale data plus banner) is a composition: `Ready(items, isOffline = true)` — see the offline states in the ui-states reference.

### R-AND-14 Hoist state, keep leaves stateless

- **Statement (SHOULD)**: Public reusable composables take values and callbacks; a stateful overload wraps them when convenient. State ownership is the lowest common ancestor of consumers.
- **Rationale**: Reuse, previews, and consistent state (LAW-02).
- **Verification**: Leaf files contain no `remember` of shared state and no ViewModel references; review for ownership placement.
- **Good**:
```kotlin
@Composable
fun QuantityStepper(quantity: Int, onQuantityChange: (Int) -> Unit, modifier: Modifier = Modifier) { /* ... */ }
```
- **Bad**:
```kotlin
@Composable
fun QuantityStepper(modifier: Modifier = Modifier) {
    var q by remember { mutableStateOf(1) }   // two screens cannot share; test must poke internals
}
```
- **Edge case**: Local visual state (animation progress) legitimately stays local (LAW-10); the rule governs shared state.

### R-AND-15 Stable parameters at component boundaries

- **Statement (MUST)**: Composable parameters of widely-reused components must be stable: immutable models, `ImmutableList` collections, no `var` fields, no raw `List` interfaces.
- **Rationale**: Unstable inputs disable skipping and turn parent recomposition into child recomposition (LAW-11).
- **Verification**: Compose compiler metrics report; shared components must show `skippable=1`.
- **Good**:
```kotlin
@Immutable
data class RowUi(val id: String, val title: String, val tags: ImmutableList<String>)
```
- **Bad**:
```kotlin
data class RowUi(val id: String, val title: String, val tags: List<String>, var clicks: Int = 0)
```
- **Edge case**: Genuinely mutable observable inputs (`MutableState`, `StateFlow`) are stable by contract; the ban targets unobservable mutability.

### R-AND-16 Lazy lists use stable keys and content types

- **Statement (MUST)**: `LazyColumn`/`LazyRow` items declare `key` (stable, unique id) and `contentType` when the list mixes item types.
- **Rationale**: Default positional keys corrupt item state on insert/remove and disable reuse optimizations (LAW-10).
- **Verification**: Review of lazy list call sites; UI test inserting an item above the viewport and asserting state below stays attached.
- **Good**:
```kotlin
LazyColumn {
    items(messages, key = { it.id }, contentType = { if (it.isSystem) "system" else "message" }) { MessageRow(it) }
}
```
- **Bad**:
```kotlin
LazyColumn { items(messages) { MessageRow(it) } }   // positional: lost focus/state on prepend
```
- **Edge case**: Lists without stable ids (raw server output) get a deterministic synthetic id assigned at parse time, not an index.

### R-AND-17 Side effects are keyed and lifecycle-scoped

- **Statement (MUST)**: Compose side effects run in `LaunchedEffect(key)`/`DisposableEffect(key)` with correct keys; no suspend calls, no subscription registration in the composable body.
- **Rationale**: Effects in the body run on every recomposition; wrong keys re-run or leak subscriptions (LAW-05, LAW-08).
- **Verification**: Review: any `launch`/subscription inside composable body is a finding.
- **Good**:
```kotlin
LaunchedEffect(userId) { analytics.trackScreen(userId) }   // re-runs only when identity changes
```
- **Bad**:
```kotlin
val scope = rememberCoroutineScope()
scope.launch { analytics.trackScreen(userId) }   // fires per recomposition
```
- **Edge case**: One-shot events from UI (show snackbar on button click) use `rememberCoroutineScope` inside the click lambda — a user-initiated scope use, which is correct.

### R-AND-18 Semantics on every interactive element

- **Statement (MUST)**: Interactive elements declare role, accessible label, and state description; icon-only controls carry `contentDescription`; decorative images carry `null`.
- **Rationale**: TalkBack and Compose tests share the semantics tree; missing semantics fail users and tests simultaneously (LAW-15).
- **Verification**: Semantics assertions in UI tests; manual TalkBack pass for critical flows.
- **Good**:
```kotlin
IconButton(onClick = onDelete, modifier = Modifier.semantics { contentDescription = deleteLabel }) {
    Icon(Icons.Default.Delete, contentDescription = null)
}
```
- **Bad**:
```kotlin
IconButton(onClick = onDelete) { Icon(Icons.Default.Delete, contentDescription = null) }  // unlabeled control
```
- **Edge case**: When a text sibling already names the control, the icon's description is `null` to avoid double reading.

### R-AND-19 Previews cover every modeled state

- **Statement (SHOULD)**: Each screen has previews for each state of its UI state type (plus dark mode and 200% font where meaningful), driven by `PreviewParameterProvider`.
- **Rationale**: Previews are the design-verification loop and a structural test of statelessness (LAW-12).
- **Verification**: Preview file exists per screen and compiles in CI; spot-check states in review.
- **Good**:
```kotlin
@Preview @Composable
fun ListPreview(@PreviewParameter(ListStatesProvider::class) state: ListUiState) { AppTheme { ListScreen(state, {}) } }
```
- **Bad**:
```kotlin
@Preview @Composable
fun ListPreview() { ListScreen(ListUiState.Ready(fakeItems), {}) }   // one state only
```
- **Edge case**: Very large state surfaces preview their state families, not every combinatorial variant.

### R-AND-20 New screens are Compose

- **Statement (SHOULD)**: New screens are implemented in Compose; XML layouts are maintained for existing screens until migrated, not extended.
- **Rationale**: Two UI systems double theme, a11y, and testing surface; growth in the legacy system compounds migration cost (LAW-13).
- **Verification**: Review: new layout XML files in a PR are flagged.
- **Good**: New feature ships `@Composable` screens bound to `viewLifecycleOwner` if hosted in an existing Fragment.
- **Bad**: A brand-new feature adds three XML layouts and a new RecyclerView adapter.
- **Edge case**: Platform-adapter screens (legacy `RecyclerView` interop, `WebView` heavy screens) may keep Views at the leaf with Compose around them.

### R-AND-21 Back interception is intentional and reversible

- **Statement (SHOULD)**: `BackHandler` is enabled only when there is user-owned work to protect (unsaved input), with a dialog offering save/discard/stay; otherwise system back behaves natively.
- **Rationale**: Hijacking back traps users; the predictive-back gesture requires honest interception (LAW-01's event discipline).
- **Verification**: Review + manual test with predictive-back enabled.
- **Good**:
```kotlin
BackHandler(enabled = state.hasUnsavedChanges) { viewModel.onBackAttempted() }   // shows dialog
```
- **Bad**:
```kotlin
BackHandler(enabled = true) { /* swallow back so users "stay focused" */ }
```
- **Edge case**: Multi-step wizards may intercept back to step-1 semantics, but the dialog is still shown when input would be lost.

### R-AND-22 Deep links validate before navigation

- **Statement (MUST)**: Deep-link parameters are validated (type, range, permission, ownership) before navigation or state mutation; invalid links land on a safe screen, never crash or expose another user's data.
- **Rationale**: Deep links are an external input channel; unvalidated parameters are an injection and IDOR surface (security workflow layer 6).
- **Verification**: Deep-link test table in UI tests; security gate item.
- **Good**:
```kotlin
composable(
    route = "order/{orderId}",
    arguments = listOf(navArgument("orderId") { type = NavType.LongType }),
) { entry ->
    val orderId = entry.arguments?.getLong("orderId") ?: return@composable
    if (orderAccess.canView(orderId)) OrderRoute(orderId) else NotFoundRoute()
}
```
- **Bad**:
```kotlin
composable("order/{orderId}") { entry ->
    OrderRoute(entry.arguments?.getString("orderId")!!)   // null crash, unchecked ownership
}
```
- **Edge case**: `autoVerify` App Links additionally require server assetlinks verification; both paths (verified and unverified) must behave safely.
## 5. Coroutines and Flow rules (R-AND-23 to R-AND-32)

### R-AND-23 No unowned scopes

- **Statement (MUST)**: Coroutines run in named, DI-provided or lifecycle-provided scopes (`viewModelScope`, `lifecycleScope`, `@ApplicationScope`, worker scope). `GlobalScope` and ad-hoc `CoroutineScope()` construction outside DI are forbidden.
- **Rationale**: Unowned work cannot be cancelled or attributed; it leaks and races with navigation (LAW-05, LAW-07).
- **Verification**: Grep/detekt for `GlobalScope` and bare `CoroutineScope(` outside DI modules.
- **Good**:
```kotlin
@Qualifier @Retention(AnnotationRetention.BINARY) annotation class ApplicationScope

@Provides @Singleton
fun provideAppScope(): CoroutineScope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
```
- **Bad**:
```kotlin
fun sendReceipt(receipt: Receipt) = GlobalScope.launch { api.upload(receipt) }
```
- **Edge case**: The DI-provided app scope is the only root; it uses `SupervisorJob` and a `CoroutineExceptionHandler` so a failed child never kills the scope.

### R-AND-24 Dispatchers are injected and chosen deliberately

- **Statement (MUST)**: Blocking I/O runs on `Dispatchers.IO`, CPU work on `Dispatchers.Default`, UI on main; dispatchers are injected via qualifiers so tests can replace them.
- **Rationale**: Hardcoded dispatchers make tests flaky or serial-fake impossible, and accidental main-thread blocking is invisible until an ANR (LAW-09).
- **Verification**: Review: no `Dispatchers.IO` literals scattered in domain; constructor qualifiers.
- **Good**:
```kotlin
class SyncRepository @Inject constructor(
    @Dispatcher(Dispatchers.IO) private val io: CoroutineDispatcher,
    @Dispatcher(Dispatchers.Default) private val default: CoroutineDispatcher,
)
```
- **Bad**:
```kotlin
withContext(Dispatchers.Main) { parseJson(payload) }   // CPU work on main
```
- **Edge case**: Library calls documented as non-blocking (Room suspend DAOs, Retrofit suspend) need no explicit `withContext`; wrapping them again is harmless but noisy.

### R-AND-25 StateFlow for state, SharedFlow for events

- **Statement (MUST)**: Screen state is a `StateFlow` with an initial value; transient events are a `SharedFlow` (replay 0) or `Channel` flow consumed once.
- **Rationale**: Confusing the two either replays events after configuration change or loses state on resubscription (LAW-01).
- **Verification**: Review; grep for `MutableSharedFlow(replay = [1-9])` used as state.
- **Good**:
```kotlin
val uiState: StateFlow<ScreenUiState> = ...
val events: SharedFlow<ScreenEvent> = _events.asSharedFlow()   // replay 0
```
- **Bad**:
```kotlin
val events = MutableStateFlow<ScreenEvent?>(null)   // manual null-reset dance, replay on recollect
```
- **Edge case**: A "last event" that must survive reconnection (an error banner) is state; model it in `UiState`.

### R-AND-26 Collect while STARTED, restart on return

- **Statement (MUST)**: Flow collection in View code uses `repeatOnLifecycle(Lifecycle.State.STARTED)`; in Compose, `collectAsStateWithLifecycle()`.
- **Rationale**: Collecting in plain `launch` keeps streams hot while stopped: wasted battery and stale-surface updates (LAW-05).
- **Verification**: Grep for `.collect` inside `lifecycleScope.launch` without `repeatOnLifecycle`.
- **Good**:
```kotlin
viewLifecycleOwner.lifecycleScope.launch {
    viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
        viewModel.uiState.collect(::render)
    }
}
```
- **Bad**:
```kotlin
lifecycleScope.launch { viewModel.uiState.collect(::render) }   // collects in background
```
- **Edge case**: Work that intentionally continues while stopped (download progress bar on a foreground service) collects in the owning service scope, not the view.

### R-AND-27 Never swallow CancellationException

- **Statement (MUST)**: Catch blocks inside suspend functions rethrow `CancellationException`; catch-all exception handlers either rethrow it first or use a helper that does.
- **Rationale**: Swallowed cancellation corrupts structured concurrency: the coroutine lies about completion, parents misbehave, and cancelled screens emit spurious errors (LAW-08).
- **Verification**: Detekt rule on `catch (e: Exception)` in suspend code without cancellation rethrow; review.
- **Good**:
```kotlin
try {
    repository.sync()
} catch (ce: CancellationException) {
    throw ce
} catch (e: IOException) {
    _uiState.value = UiState.Error(e.userMessage, isRetryable = true)
}
```
- **Bad**:
```kotlin
try { repository.sync() } catch (e: Exception) { showError(e) }   // cancels become errors
```
- **Edge case**: `runCatching` around suspend calls wraps cancellation too; use a `suspendRunCatching` helper that rethrows, or explicit catches.

### R-AND-28 Every network call has a deadline

- **Statement (MUST)**: All network operations carry explicit timeouts (OkHttp connect/read/write/call) or `withTimeout` at the orchestrating level; default-infinite requests are forbidden.
- **Rationale**: Missing timeouts hang requests on broken networks, hold coroutines open, and drain battery (LAW-07's error containment needs a deadline to be useful).
- **Verification**: Inspect OkHttp client construction; grep for `OkHttpClient.Builder()` without timeouts.
- **Good**:
```kotlin
OkHttpClient.Builder()
    .connectTimeout(10, TimeUnit.SECONDS)
    .readTimeout(20, TimeUnit.SECONDS)
    .writeTimeout(20, TimeUnit.SECONDS)
    .callTimeout(30, TimeUnit.SECONDS)
    .build()
```
- **Bad**:
```kotlin
OkHttpClient.Builder().build()   // platform defaults vary; long-hang risk
```
- **Edge case**: Streaming downloads disable call timeout but set read timeout plus explicit progress cancel; the rule is "an unbounded wait somewhere is always a bug".

### R-AND-29 Exceptions map at one boundary

- **Statement (SHOULD)**: Domain exceptions map to UI error states at the ViewModel boundary; infrastructure exception types (HttpException, IOException, SQLException) do not cross into UI code.
- **Rationale**: One mapping point keeps error UX consistent and testable; scattered catches drift into inconsistent messages (LAW-01).
- **Verification**: Grep UI modules for `HttpException|IOException` (must be none); review mapping functions.
- **Good**:
```kotlin
runCatching { repository.refresh() }
    .fold(
        onSuccess = { _uiState.value = UiState.Ready },
        onFailure = { e -> _uiState.value = UiState.Error(e.toUserError()) },
    )
```
- **Bad**:
```kotlin
// in a composable
catch (e: HttpException) { if (e.code() == 429) showToast("Rate limited") }
```
- **Edge case**: A retryable-vs-permanent decision may need the HTTP status; the repository translates it into a typed domain error (`RateLimited`, `Unauthorized`) so the UI still sees domain types.

### R-AND-30 High-frequency streams are debounced and conflated

- **Statement (SHOULD)**: User-driven streams (search input, filter changes) are debounced; per-frame streams are conflated; state producers never emit faster than the UI consumes meaningfully.
- **Rationale**: Unthrottled streams spam the network and recomposition (LAW-09, LAW-10).
- **Verification**: Review of search/filter pipelines for `.debounce(300)` and `.distinctUntilChanged()`.
- **Good**:
```kotlin
searchQuery.debounce(300).distinctUntilChanged().flatMapLatest { q -> repo.search(q) }
```
- **Bad**:
```kotlin
searchQuery.flatMapLatest { repo.search(it) }   // request per keystroke
```
- **Edge case**: Debounce hides the empty-result flash; pair with a "searching" sub-state so the UI stays honest.

### R-AND-31 UI streams use WhileSubscribed with a grace period

- **Statement (MUST)**: `stateIn`/`shareIn` for screen-facing streams use `SharingStarted.WhileSubscribed(5_000)` (or a justified variant); `Eagerly`/`Lazily` require a written reason.
- **Rationale**: The 5 s grace survives configuration change without re-fetching while releasing upstream when the app is backgrounded (LAW-03, LAW-06).
- **Verification**: Grep `stateIn(..., Eagerly|Lazily` for justification comments.
- **Good**:
```kotlin
.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), initialValue)
```
- **Bad**:
```kotlin
.stateIn(viewModelScope, SharingStarted.Eagerly, initialValue)   // hot forever
```
- **Edge case**: Streams feeding a foreground service or widget may use `Eagerly` — with a comment naming the owner.

### R-AND-32 Blocking legacy APIs are wrapped, not called raw

- **Statement (MUST)**: Legacy blocking APIs (old SDK clients, JDBC-style drivers) run via `runInterruptible` on `Dispatchers.IO` so cancellation reaches them; raw blocking calls inside suspend functions are forbidden.
- **Rationale**: A blocking call ignores cancellation (LAW-08) and freezes a worker thread; on main it is an ANR (LAW-09).
- **Verification**: Grep for `Thread.sleep` in suspend code; review of `File.` and blocking SDK usage inside coroutines.
- **Good**:
```kotlin
suspend fun readSensor(): Reading = withContext(ioDispatcher) {
    runInterruptible { legacySensor.readBlocking() }
}
```
- **Bad**:
```kotlin
suspend fun readSensor(): Reading { Thread.sleep(100); return legacySensor.readBlocking() }
```
- **Edge case**: Non-interruptible native calls need a cooperative loop around their outputs (`ensureActive` between polls) and documentation of the worst-case latency.

## 6. Networking and data rules (R-AND-33 to R-AND-42)

### R-AND-33 One OkHttp client per configuration

- **Statement (MUST)**: The app builds one base OkHttp client (timeouts per R-AND-28, interceptors for auth and logging); specialized clients derive from it rather than from scratch.
- **Rationale**: Multiple clients fragment connection pools, cache, and timeout policy; bugs get fixed in one and missed in three (LAW-03 of the transport layer).
- **Verification**: Grep `OkHttpClient()` / `OkHttpClient.Builder()` occurrences (one in DI, others only `.newBuilder()`).
- **Good**:
```kotlin
val imageClient = baseClient.newBuilder()
    .callTimeout(60, TimeUnit.SECONDS)
    .build()
```
- **Bad**:
```kotlin
val client = OkHttpClient.Builder().connectTimeout(5, TimeUnit.SECONDS).build()   // in a random class
```
- **Edge case**: Third-party SDKs that demand their own client get theirs wrapped in the DI graph with a comment, so the count stays intentional.

### R-AND-34 Transport errors become domain results at the repository

- **Statement (MUST)**: HTTP failures, network failures, and serialization failures are mapped to a sealed domain `Result`/error type in the data layer; no transport types escape it.
- **Rationale**: UI code that inspects `HttpException` couples screens to OkHttp and duplicates error UX (R-AND-29, LAW-01).
- **Verification**: Grep UI modules for transport exception types; repository unit tests cover each sealed variant.
- **Good**:
```kotlin
sealed interface DataError {
    data object Offline : DataError
    data object Unauthorized : DataError
    data class Server(val code: Int?) : DataError
    data object Unknown : DataError
}
```
- **Bad**:
```kotlin
class RepositoryResult(val exception: HttpException?)   // transport leaks upward
```
- **Edge case**: Retry policy may need the exact status; the sealed type carries what retry logic needs (`Server(code)`) without exposing OkHttp itself.

### R-AND-35 Auth refresh is centralized and single-flight

- **Statement (MUST)**: Token attachment and refresh live in one interceptor/Authenticator pair; concurrent 401s trigger one refresh (single-flight), and other requests wait for the new token.
- **Rationale**: Naive refresh races: multiple parallel refreshes invalidate each other's tokens in a loop (security workflow layer 5; LAW-07).
- **Verification**: Unit test: two simultaneous 401 responses produce one refresh call; review the Authenticator.
- **Good**:
```kotlin
class TokenAuthenticator @Inject constructor(private val refreshManager: RefreshManager) : Authenticator {
    override fun authenticate(route: Route?, response: Response): Request? =
        refreshManager.refreshSingleFlight()          // Mutex-protected, cached result
            .takeIf { it.isSuccess }
            ?.let { response.request.newBuilder().header("Authorization", "Bearer ${it.value}").build() }
}
```
- **Bad**:
```kotlin
override fun authenticate(route: Route?, response: Response): Request? {
    val token = api.refresh().execute()               // N parallel 401s = N refreshes
    return response.request.newBuilder().header("Authorization", "Bearer ${token.body()!!}").build()
}
```
- **Edge case**: Refresh failure with revoked credentials emits a session-expired event exactly once; repeated failures do not loop (cap attempts per request).

### R-AND-36 TLS only, pinned per the security workflow

- **Statement (MUST)**: Release builds allow HTTPS only (`cleartextTrafficPermitted="false"`), and high-value endpoints add SPKI pinning with a backup pin per the security workflow (`../workflows/android-security-and-build-hardening.md` layer 5).
- **Rationale**: Cleartext and unpinning are the default exploitation paths on hostile networks.
- **Verification**: Manifest/network-security-config review; OkHttp `CertificatePinner` unit test against a test server.
- **Good**:
```kotlin
CertificatePinner.Builder()
    .add("api.example.com", "sha256/PRIMARYPIN=")
    .add("api.example.com", "sha256/BACKUPPIN=")
    .build()
```
- **Bad**:
```kotlin
// network_security_config.xml: <base-config cleartextTrafficPermitted="true" />
```
- **Edge case**: Pinning third-party domains you do not control bricks the app on their rotation; pin only your domains, or pin the intermediate CA.

### R-AND-37 DTOs stay in the data layer

- **Statement (MUST)**: Network DTOs and database entities are distinct types from domain models, with explicit mapping functions covered by contract tests.
- **Rationale**: Sharing one type across layers couples serialization names, nullability, and defaults to the UI and domain, freezing the API surface (LAW-13).
- **Verification**: Konsist import test; serialization contract tests per DTO.
- **Good**:
```kotlin
@JsonClass(generateAdapter = true)
data class TaskDto(val id: String, val due_at: String?)   // server naming stays here

fun TaskDto.toEntity() = TaskEntity(id = id, dueAt = due_at?.parseIso())
```
- **Bad**:
```kotlin
data class Task(val id: String, @SerializedName("due_at") val dueAt: String?)   // UI model with wire names
```
- **Edge case**: Tiny apps may merge entity and DTO to reduce boilerplate — recorded as an explicit exception, never merged with the UI model.

### R-AND-38 Room access is suspend or Flow, migrations are forward-only

- **Statement (MUST)**: DAO methods are `suspend` or return `Flow`; production builds never use `fallbackToDestructiveMigration()`.
- **Rationale**: Blocking DAO calls risk main-thread violations (LAW-09); destructive migration deletes user data on upgrade — the worst class of release bug (LAW-03).
- **Verification**: Grep for `fallbackToDestructiveMigration` (test-only occurrences allowed); review migrations for down-compatibility.
- **Good**:
```kotlin
val MIGRATION_3_4 = object : Migration(3, 4) {
    override fun migrate(db: SupportSQLiteDatabase) {
        db.execSQL("ALTER TABLE tasks ADD COLUMN priority INTEGER NOT NULL DEFAULT 0")
    }
}
```
- **Bad**:
```kotlin
Room.databaseBuilder(ctx, AppDb::class.java, "app.db")
    .fallbackToDestructiveMigration()   // user data erased on schema bump
    .build()
```
- **Edge case**: During development, destructive fallback may be enabled behind a debug flag; CI fails if it leaks into release.

### R-AND-39 Reads are offline-first

- **Statement (SHOULD)**: List/detail reads render local truth immediately and refresh in the background; the UI shows staleness (timestamp, offline banner) rather than blocking on the network.
- **Rationale**: Perceived performance and offline usability; also removes the loading-flash on every visit (LAW-03; ui-states reference, offline states).
- **Verification**: Airplane-mode manual test: screens render cached data with an offline banner.
- **Good**:
```kotlin
fun observeFeed(): Flow<FeedResult> = feedDao.observe().map { FeedResult.Cached(it) }
suspend fun refresh(): Result<Unit> = ...   // background write-through
```
- **Bad**:
```kotlin
suspend fun loadFeed(): Feed = api.getFeed()   // network-first: spinner on every open
```
- **Edge case**: Time-critical data (a price at checkout) may be network-confirmed on submit; the display list can still be offline-first.

### R-AND-40 No secrets in the client

- **Statement (MUST)**: Client code contains no API secrets, signing keys, or private endpoints; only public, rotatable client identifiers live in `BuildConfig`/`local.properties` with server-side enforcement of the rest.
- **Rationale**: APK contents are readable by anyone; secret isolation is backend work (security workflow layer 1).
- **Verification**: Security gate scan of BuildConfig fields and resources; grep for key-like constants.
- **Good**:
```kotlin
buildConfigField("String", "PUBLIC_APP_ID", "\"${props.publicAppId}\"")   // rotatable, not a secret
```
- **Bad**:
```kotlin
const val STRIPE_SECRET = "sk_live_..."   // never
```
- **Edge case**: Map/publishing keys (Maps SDK) are semi-public with referrer restrictions; they are still minimized and documented.

### R-AND-41 Logging redacts by default and disappears in release

- **Statement (SHOULD)**: Network logging exists in debug only, with a redacting HttpLoggingInterceptor (headers and body patterns for tokens/PII); release builds strip `Log.*` via R8 and log nothing sensitive.
- **Rationale**: Logcat is readable by other apps on some configurations and by anyone with device access; token leakage via logs is a recurring incident class (security workflow layer 2, LAW-09 for main-thread logging cost).
- **Verification**: Release build inspect: no verbose interceptor; R8 rules strip logs.
- **Good**:
```kotlin
if (BuildConfig.DEBUG) {
    client.addInterceptor(HttpLoggingInterceptor { msg -> Log.d("Http", redact(msg)) }
        .apply { level = Level.BODY })
}
```
- **Bad**:
```kotlin
client.addInterceptor(HttpLoggingInterceptor().apply { level = Level.BODY })   // ships tokens to logcat
```
- **Edge case**: Release diagnostics use a sampled, non-PII telemetry pipeline; crash reports scrub headers.

### R-AND-42 Retries are idempotent and bounded

- **Statement (MUST)**: Retried operations (network retries, WorkManager backoff) are idempotent or carry idempotency keys; retry counts and backoff are explicit, and mutation requests never retry blindly.
- **Rationale**: A retried non-idempotent POST double-charges or double-creates; unbounded retries hammer servers (LAW-07 error containment).
- **Verification**: Review of retry sites for backoff + cap; API design doc lists idempotency strategy per endpoint.
- **Good**:
```kotlin
val constraints = Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()
val request = OneTimeWorkRequestBuilder<SendOrderWorker>()
    .setInputData(workDataOf("orderId" to id, "idempotencyKey" to UUID.randomUUID().toString()))
    .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 10, TimeUnit.SECONDS)
    .setConstraints(constraints)
    .build()
```
- **Bad**:
```kotlin
while (!success) { api.charge(card) }   // unbounded, non-idempotent
```
- **Edge case**: Server-side idempotency storage should key on client-supplied keys; document the retention window so replays after expiry are detectable.

## 7. Dependency injection rules (R-AND-43 to R-AND-48)

### R-AND-43 Constructor injection everywhere

- **Statement (MUST)**: Dependencies arrive through constructors; field injection is allowed only at framework entry points that force it (Hilt `@AndroidEntryPoint` members inside activities/fragments are the exception set).
- **Rationale**: Constructor injection makes dependency graphs explicit and test constructions trivial; fields hide the graph (LAW-13's visibility argument).
- **Verification**: Review: `@Inject lateinit var` outside Android components is a finding.
- **Good**:
```kotlin
class ReportViewModel @Inject constructor(private val reportRepository: ReportRepository) : ViewModel()
```
- **Bad**:
```kotlin
class ReportViewModel : ViewModel() {
    @Inject lateinit var reportRepository: ReportRepository   // hidden dependency
}
```
- **Edge case**: Koin-style `by inject()` inside fragments is entry-point usage; the classes they delegate to still use constructors.

### R-AND-44 One DI framework

- **Statement (SHOULD)**: The app standardizes on Hilt or Koin, not both; the choice is recorded with reasons and revisited only at major migrations.
- **Rationale**: Mixing frameworks produces two wiring systems for one graph, unclear lifetimes, and duplicated modules (LAW-03 of the wiring layer).
- **Verification**: Build files list one framework; grep for the other's annotations.
- **Good**: `plugins { id("com.google.dagger.hilt.android") }` everywhere; modules documented per package.
- **Bad**: Hilt for ViewModels plus Koin for "quick utilities".
- **Edge case**: A library that requires the other framework wraps its needs behind an interface provided by the app's framework.

### R-AND-45 Scopes match lifetimes

- **Statement (MUST)**: Binding scopes match object lifetime (`@Singleton` for app-wide, unscoped for per-injection, `@ViewModelScoped` for VM work); no scoped binding captures a shorter-lived component.
- **Rationale**: Scope mismatch is the DI expression of LAW-05: a singleton holding an Activity is a leak with extra steps.
- **Verification**: Review scope annotations; DI graph report (Hilt full graph route or Koin `checkModules`).
- **Good**:
```kotlin
@Provides @Singleton fun cache(): MetadataCache = MetadataCache()          // app lifetime
@Provides fun formatter(): PriceFormatter = PriceFormatter()              // fresh per injection
```
- **Bad**:
```kotlin
@Provides @Singleton fun bannerState(activity: MainActivity): BannerState = BannerState(activity)
```
- **Edge case**: Per-navigation objects (a checkout session) get an explicit custom scope or a ViewModel-owned state holder; inventing scopes ad hoc is a finding.

### R-AND-46 Modules are thin and per-layer

- **Statement (SHOULD)**: DI modules live next to the layer they provide (network module provides OkHttp/Retrofit, database module provides Room), contain bindings (`@Binds`) or simple providers, and contain no logic.
- **Rationale**: Logic in modules is untested wiring-plus-behavior; thin modules keep the graph legible (LAW-13).
- **Verification**: Review: any `if`/loop inside `@Provides` is a finding unless it selects between documented variants.
- **Good**:
```kotlin
@Module @InstallIn(SingletonComponent::class)
object NetworkModule {
    @Provides @Singleton fun okHttp(auth: TokenAuthenticator): OkHttpClient = buildClient(auth)
    @Provides @Singleton fun retrofit(client: OkHttpClient, moshi: Moshi): Retrofit =
        Retrofit.Builder().baseUrl(BASE_URL).client(client).addConverterFactory(MoshiConverterFactory.create(moshi)).build()
}
```
- **Bad**:
```kotlin
@Provides fun api(repo: Repo): Api {
    repo.warmUp()                       // behavior hidden in wiring
    return Api(repo)
}
```
- **Edge case**: Environment-driven variants (staging vs prod URL) are allowed in modules with a documented switch source.

### R-AND-47 Dispatchers and clocks are injectable

- **Statement (MUST)**: Coroutine dispatchers and time sources (`Clock`, `CoroutineDispatcher` qualifiers) arrive via injection so tests use virtual time and deterministic threads.
- **Rationale**: Hardcoded `Dispatchers.IO` and `System.currentTimeMillis()` make tests timing-dependent (R-AND-24, testing rules).
- **Verification**: ViewModel/repository tests run with `StandardTestDispatcher`; grep domain for `System.` time calls.
- **Good**:
```kotlin
class TokenStore @Inject constructor(
    @Dispatcher(Dispatchers.IO) private val io: CoroutineDispatcher,
    private val clock: Clock,
) {
    fun isExpired(token: Token) = token.expiresAt <= clock.instant()
}
```
- **Bad**:
```kotlin
fun isExpired(token: Token) = token.expiresAt <= System.currentTimeMillis()   // untestable now-dependence
```
- **Edge case**: UI code may read `System` time for trivial display labels; business decisions use the injected clock.

### R-AND-48 The graph compiles and verifies at build time

- **Statement (MUST)**: DI graphs fail fast: Hilt/KSP builds validate the graph; Koin projects run a `checkModules`-style test in CI.
- **Rationale**: A broken graph discovered at runtime is a production crash; discovered at build it is a ten-second fix (LAW-13's enforcement argument).
- **Verification**: CI runs unit tests that start the Koin application or Hilt test component; green build implies graph validity.
- **Good**:
```kotlin
class KoinGraphTest {
    @Test fun `graph resolves`() {
        startKoin { modules(allAppModules) }.run {
            verify { /* checkModules over every definition */ }
        }
    }
}
```
- **Bad**: Discovering "missing binding" on a smoke-test device the day before release.
- **Edge case**: Conditional bindings (debug-only overlays) need their conditions expressed in the test graph too, or the test lies.

## 8. Testing rules (R-AND-49 to R-AND-54)

### R-AND-49 JVM tests first

- **Statement (MUST)**: Domain and repository logic is covered by JVM unit tests with fakes; Android instrumentation is reserved for framework integration (Room, IPC, permissions) where the framework itself is the subject.
- **Rationale**: JVM tests run in milliseconds and catch logic bugs earlier; instrumented tests are minutes per run (LAW-13's cost argument).
- **Verification**: Test-source layout: `core`/`feature` unit tests count and coverage of repositories; instrumentation reserved for DAO/persistence.
- **Good**:
```kotlin
class TaskRepositoryTest {
    private val dao = FakeTaskDao()
    private val api = FakeTaskApi()
    @Test fun `refresh merges remote into local`() = runTest { /* assert merged rows */ }
}
```
- **Bad**: Every logic assertion behind a Robolectric bootstrap that takes 30 s and flakes on locale.
- **Edge case**: ViewModels with `SavedStateHandle` and dispatchers are JVM-testable in full; no excuse for instrumented-only ViewModel tests.

### R-AND-50 ViewModel tests use virtual time and Turbine-style collectors

- **Statement (MUST)**: ViewModel tests inject `StandardTestDispatcher`/`TestScope` and collect state with a Turbine-style await API; real dispatchers and `Thread.sleep` are forbidden in these tests.
- **Rationale**: Virtual time makes debounce/timeout logic deterministic; sleeps make suites slow and flaky (LAW-08's test implications).
- **Verification**: Grep test sources for `Thread.sleep` (zero allowed); `runTest` present on all VM tests.
- **Good**:
```kotlin
@Test fun `search debounces input`() = runTest {
    val vm = SearchViewModel(dispatcher = StandardTestDispatcher(testScheduler), repo = FakeRepo())
    vm.onQueryChange("k")
    vm.onQueryChange("ko")
    advanceTimeBy(300); advanceUntilIdle()
    vm.uiState.test { assertEquals(Expected::class, awaitItem()::class) }
}
```
- **Bad**:
```kotlin
@Test fun `search debounces input`() = runBlocking { vm.onQueryChange("k"); Thread.sleep(500) /* hope */ }
```
- **Edge case**: Tests that assert wall-clock pacing (animation durations) are instrumented or macrobenchmark territory, not unit tests.

### R-AND-51 Compose tests use semantics, never sleeps

- **Statement (MUST)**: Compose UI tests match nodes by text/semantics and use `waitUntil`/idle synchronization; `Thread.sleep` and view-id based Espresso chaining are forbidden in new tests.
- **Rationale**: Semantics tests survive refactors and serve a11y (LAW-15); sleeps encode timing luck.
- **Verification**: Grep test sources for `Thread.sleep`; review matchers.
- **Good**:
```kotlin
composeTestRule.onNodeWithText("Submit").performClick()
composeTestRule.waitUntil { composeTestRule.onAllNodesWithText("Confirmed").fetchSemanticsNodes().isNotEmpty() }
composeTestRule.onNodeWithText("Confirmed").assertIsDisplayed()
```
- **Bad**:
```kotlin
Thread.sleep(2000); composeTestRule.onNodeWithText("Confirmed").assertExists()   // flake generator
```
- **Edge case**: Animations delay idleness; tests use `mainClock.autoAdvance` control to step animation frames deterministically.

### R-AND-52 Serialization is contract-tested

- **Statement (MUST)**: Each DTO has a JVM test that decodes a captured sample payload and encodes it back, catching wire-format drift before the server ships it.
- **Rationale**: Serialization breaks at runtime on field renames; contract tests turn that into a build failure (R-AND-37).
- **Verification**: Test list includes one contract test per DTO; CI fails on decode mismatch.
- **Good**:
```kotlin
@Test fun `task dto decodes sample`() {
    val dto = json.decodeFromString<TaskDto>(SAMPLE_TASK_JSON)
    assertEquals("t1", dto.id); assertEquals(null, dto.due_at)
}
```
- **Bad**: Discovering a renamed field from a production crash report.
- **Edge case**: Payloads are captured from staging with all fields present, including nullable and enum-unknown cases.

### R-AND-53 Critical components are screenshot-tested

- **Statement (SHOULD)**: Design-system components and top screens have screenshot tests (Paparazzi/Roborazzi) covering light/dark and 200% font.
- **Rationale**: Pixel regressions bypass both unit and semantics tests; screenshots catch theme drift cheaply on CI (LAW-12).
- **Verification**: Screenshot test tasks run in CI; diffs fail the build.
- **Good**:
```kotlin
@Test fun `feed row dark font200`() = paparazzi.snapshot {
    AppTheme(darkTheme = true, fontScale = 2f) { FeedRow(SAMPLE_ROW, progressProvider = { 0.4f }, onOpen = {}) }
}
```
- **Bad**: Reviewing visual regressions by screenshots pasted in chat.
- **Edge case**: Screenshot tests avoid live network and time; every input is deterministic (fixed clock, fixed random seed).

### R-AND-54 Flaky tests are fixed or deleted within the sprint

- **Statement (MUST)**: A test that fails intermittently is quarantined immediately, diagnosed, and fixed or deleted in the same sprint; permanently-skipped tests are forbidden.
- **Rationale**: Flakes destroy trust in CI; a suite nobody believes provides no regression protection (LAW-13's build-time argument extends to confidence).
- **Verification**: CI dashboard tracks quarantine count; sprint board carries the diagnosis task.
- **Good**: `@Ignore("flaky: issue 512, scheduled 2026-03-18")` with a linked task and a date.
- **Bad**: `@Ignore("flaky")` accumulating for two years.
- **Edge case**: Emulator-dependent flakes (graphics timing) get either an explicit idle strategy or migration to JVM/Paparazzi equivalents.

## 9. Performance rules (R-AND-55 to R-AND-60)

### R-AND-55 StrictMode is on in debug and findings are triaged

- **Statement (MUST)**: Debug builds enable StrictMode thread and VM policies; new violations are treated as defects, not noise.
- **Rationale**: StrictMode is the cheapest detector of main-thread blocking and leaks (LAW-09, LAW-05).
- **Verification**: Application class review; CI emulator job greps logcat for violation signatures.
- **Good**:
```kotlin
if (BuildConfig.DEBUG) StrictMode.setThreadPolicy(
    StrictMode.ThreadPolicy.Builder().detectAll().penaltyLog().build(),
)
```
- **Bad**: StrictMode commented out "to clean the logs".
- **Edge case**: Known-noisy platform checks are suppressed narrowly with a comment, never by disabling the policy.

### R-AND-56 Startup has a budget and a baseline profile

- **Statement (SHOULD)**: Cold startup to first meaningful frame has a measured budget (device-class dependent), a Baseline Profile is shipped, and startup regressions are caught by macrobenchmark in CI.
- **Rationale**: Startup is the most-observed frame; regressions ship silently without a benchmark (LAW-09).
- **Verification**: Macrobenchmark job reports startup p50/p95 per PR; profile installation verified.
- **Good**:
```kotlin
@RunWith(AndroidBenchmarkRunner::class)
class StartupBenchmark {
    @Test fun coldStartup() = benchmarkRule.measureRepeated(
        packageName = "com.example.app",
        metrics = listOf(StartupTimingMetric()),
        iterations = 10,
        startupMode = StartupMode.COLD,
    ) { activity = Intent("$packageName.MainActivity") }
}
```
- **Bad**: Judging startup by opening the app on a flagship and feeling it.
- **Edge case**: `Application.onCreate` work is audited: only critical SDK init; everything else lazy or backgrounded.

### R-AND-57 Lazy lists stay lean

- **Statement (MUST)**: Lazy lists use stable keys, content types, stable item models, and avoid nested scrollable containers; item composables read state at item scope.
- **Rationale**: Lists are the dominant jank source; each defect multiplies by item count (LAW-10, LAW-11).
- **Verification**: Layout Inspector recomposition counts during scripted scroll; metrics report on item models.
- **Good**:
```kotlin
items(rows, key = { it.id }, contentType = { "row" }) { Row(it, onOpen) }
```
- **Bad**:
```kotlin
LazyColumn { item { LazyColumn { /* nested scroll: both measure fully */ } } }
```
- **Edge case**: Fixed-height inner collections should be flattened into one list with section headers (contentType variation), not nested scrollables.

### R-AND-58 Images load sized and cached

- **Statement (SHOULD)**: Image loading goes through Coil (or equivalent) with sized requests, placeholder/error states, and no manual bitmap decode on main; oversized source images are downsampled server-side or at load.
- **Rationale**: Full-resolution decode is the classic feed OOM and jank source (LAW-09).
- **Verification**: Review: no `BitmapFactory.decode*` in composables; Coil request sizes set.
- **Good**:
```kotlin
AsyncImage(
    model = ImageRequest.Builder(LocalContext.current)
        .data(item.imageUrl).size(160).crossfade(false).build(),
    contentDescription = item.contentDescription,
)
```
- **Bad**:
```kotlin
val bmp = BitmapFactory.decodeStream(URL(item.imageUrl).openStream())   // main thread + full res
```
- **Edge case**: Precise image metrics (blurhash-style previews) come from the server contract; the client never decodes to measure.

### R-AND-59 Frame health is measured on target devices

- **Statement (MUST)**: Critical screens report frame metrics (JankStats or macrobenchmark frame timing) with p95 targets on the low-end device class; regressions above target block release.
- **Rationale**: The flagship simulator lies; the frame budget is the only objective referee for LAW-09/LAW-10 work.
- **Verification**: JankStats upload per screen; macrobenchmark report per PR.
- **Good**:
```kotlin
val listener = JankStats.createAndAttachListener(window) { frame ->
    if (frame.frameDurationUiNanos > 16_000_000) telemetry.jank(frame)
}
```
- **Bad**: "It feels smooth on my Pixel."
- **Edge case**: Web/WebView content jank is reported separately; the budget applies to native screens.

### R-AND-60 Release builds are minified, shrunk, and mapped

- **Statement (MUST)**: Release uses R8 full mode, resource shrinking, stripped logs, and uploads mapping files to crash reporting; build variants encode this rather than ad-hoc flags.
- **Rationale**: Unminified releases leak structure, bloat download size, and produce unreadable crashes (security workflow layer 2; LAW-14's store contract).
- **Verification**: Release gate: inspect `build.gradle.kts` release block; mapping upload step in CI.
- **Good**:
```kotlin
release {
    isMinifyEnabled = true
    isShrinkResources = true
    proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
}
```
- **Bad**:
```kotlin
release { isMinifyEnabled = false }   // debug-like release
```
- **Edge case**: Every added ProGuard keep rule carries a comment naming the reflection source; blanket keeps are review findings.

## 10. Rule-to-law and gate index

| Group | Rules | Laws implemented | Gate |
| --- | --- | --- | --- |
| Architecture | R-AND-01..10 | LAW-01, LAW-02, LAW-03, LAW-04, LAW-13 | Architecture gate |
| Compose UI | R-AND-11..22 | LAW-02, LAW-06, LAW-10, LAW-11, LAW-12, LAW-15 | Compose UI gate |
| Coroutines/Flow | R-AND-23..32 | LAW-05, LAW-07, LAW-08, LAW-09 | Concurrency gate |
| Networking/data | R-AND-33..42 | LAW-03, LAW-07, LAW-09, LAW-14 | Networking gate |
| DI | R-AND-43..48 | LAW-05, LAW-13 | DI gate |
| Testing | R-AND-49..54 | LAW-01, LAW-08, LAW-12, LAW-15 | Test gate |
| Performance | R-AND-55..60 | LAW-09, LAW-10, LAW-11, LAW-14 | Performance gate |

Rule groups map one-to-one onto gate checklists (`../checklists/android-gate-checklists.md`), so a rule list doubles as a gate preparation list. Workflows cite the rules at each step; examples (`../examples/annotated-kotlin-examples.md`) demonstrate the contrast pairs in full for the highest-impact rules (R-AND-02, R-AND-11, R-AND-27, R-AND-34, R-AND-38, R-AND-50).
## 11. Rule adoption plan

### 11.1 Rolling rules into an existing codebase

Adopting all sixty rules at once produces review noise and a week of red gates. The order below sequences by risk-reduction per unit of effort:

1. **Week 1 — crash-class rules (MUSTs with mechanical checks):** R-AND-27, R-AND-28, R-AND-38, R-AND-23, R-AND-09. Grep recipes from section 13 run in CI immediately; each finding becomes a ticket.
2. **Week 2 — leak-class rules:** R-AND-05, R-AND-26, R-AND-31, R-AND-45, R-AND-55. StrictMode goes on in debug; findings triaged.
3. **Week 3 — state-class rules:** R-AND-02, R-AND-04, R-AND-11, R-AND-13, R-AND-12. Applied to screens touched in normal work; no dedicated refactor sprint yet.
4. **Week 4 — Compose performance rules:** R-AND-15, R-AND-16, R-AND-57, R-AND-24. Compose compiler metrics enabled; unstable boundary list produced.
5. **Week 5+ — process rules:** testing, networking, DI, release rules adopted per workflow as features are touched.

### 11.2 Severity at adoption time

On a legacy codebase, SHOULD rules read as MUST-with-tracking: adopt them for new code, schedule cleanup for touched code, and record the debt list. MUST rules adopt immediately where the check is mechanical (grep-able), because those checks are cheap to run even when fixes take weeks.

### 11.3 Measuring adoption

| Metric | Source | Target |
| --- | --- | --- |
| Mechanical MUST violations in CI | Grep recipes (section 13) | 0 after cleanup window |
| Unstable shared-component parameters | Compose metrics | 0 in design-system package |
| StrictMode findings per build | Emulator job log | 0 new signatures |
| Preview coverage | Preview file convention | 1 per state family |
| Flaky test count | CI dashboard | 0 permanent skips |

## 12. Rules by workflow mapping

Each workflow in `../workflows/android-feature-workflows.md` applies a subset of rules. This index lets a workflow reader jump straight to contracts.

| Workflow step area | Rules applied |
| --- | --- |
| New screen: state definition | R-AND-02, R-AND-04, R-AND-11, R-AND-13 |
| New screen: lifecycle wiring | R-AND-09, R-AND-12, R-AND-17, R-AND-26 |
| New screen: previews and tests | R-AND-19, R-AND-50, R-AND-51, R-AND-53 |
| Network layer: client construction | R-AND-28, R-AND-33, R-AND-35, R-AND-36 |
| Network layer: error mapping | R-AND-29, R-AND-34, R-AND-37 |
| Local persistence: Room setup | R-AND-38, R-AND-05, R-AND-24 |
| XML to Compose migration | R-AND-11, R-AND-14, R-AND-18, R-AND-20, R-AND-21 |
| Push notifications | R-AND-22, R-AND-41, R-AND-05 |
| Deep links | R-AND-22, R-AND-09 |
| WorkManager job | R-AND-23, R-AND-42, R-AND-24 |
| Module extraction | R-AND-01, R-AND-06, R-AND-44, R-AND-46 |
| Release setup | R-AND-40, R-AND-41, R-AND-60, R-AND-56 |

## 13. CI enforcement recipes

### 13.1 Grep recipes (zero-config, run in CI)

Each recipe is a shell check that fails the build on violation. They implement the mechanical MUST rules without tool setup.

```bash
# R-AND-23: no GlobalScope in app code.
rg -n "GlobalScope" --glob '!**/test/**' app core feature && exit 1 || true

# R-AND-09/10: no mutable companion state.
rg -n "companion object" -A 3 --glob '!**/test/**' | rg "var " && exit 1 || true

# R-AND-12: plain collectAsState in Compose sources.
rg -n "collectAsState\(\)" --glob '**/*.kt' && exit 1 || true

# R-AND-26: collection without repeatOnLifecycle in View sources.
rg -n "lifecycleScope.launch" -A 2 --glob '**/*.kt' | rg "\.collect" && exit 1 || true

# R-AND-33/28: OkHttpClient built without explicit timeouts.
rg -n "OkHttpClient\.Builder\(\)" --glob '!**/test/**' -A 6 | rg -v "Timeout" && exit 1 || true

# R-AND-38: destructive migration in production sources.
rg -n "fallbackToDestructiveMigration" --glob '!**/test/**' app core && exit 1 || true

# R-AND-40: secret-shaped constants.
rg -n "(sk_live|AKIA|AIza)[A-Za-z0-9]" --glob '!**/test/**' && exit 1 || true

# R-AND-50/51: sleeps in test sources.
rg -n "Thread\.sleep" src/test src/androidTest && exit 1 || true
```

### 13.2 Detekt config fragment (concurrency rules)

```yaml
PotentialBug:
  ImplicitDefaultLocale: active
  EqualsWithHashCodeExist: active
CustomRules:
  NoGlobalScope:
    active: true
    message: "R-AND-23 / LAW-07: use lifecycle or DI-provided scopes."
  NoRunBlockingInProduction:
    active: true
    excludes: ["**/test/**"]
    message: "R-AND-32 / LAW-09: runBlocking blocks a thread; use suspend."
  SuspendCatchMustRethrowCancellation:
    active: true
    message: "R-AND-27 / LAW-08: rethrow CancellationException before handling."
```

### 13.3 Lint baseline policy (R-AND-14, R-AND-22, R-AND-60)

- `NewApi` violations: zero tolerance; no baseline entries allowed. A guard wrapper (law section 23.8 pattern) is the only fix.
- `AndroidManifest` exported-component warnings: resolved, not baselined; the security workflow layer 6 documents the audited exported set.
- Minification warnings (`MissingClass`, unused resources) run with R8 full mode in CI so shrink failures surface at build time, not at release.

### 13.4 Compose metrics diff job

```bash
./gradlew :core:designsystem:compileReleaseKotlin -Pcompose.metrics
python scripts/parse_compose_metrics.py \
  --report core/designsystem/build/compose-reports \
  --fail-on "unstable parameter in shared component" \
  --annotate-pr
```

The script reads `composables.csv`, flags restartable-but-unskippable composables under shared packages, and posts the offending parameter list to the PR. Suppression is per-line with a comment naming the rule (R-AND-15) and the tracking issue.

### 13.5 Architecture test job (Konsist-style)

```kotlin
class LayerRulesTest {
    @Test fun `R-AND-01 UI never imports data`() {
        Konsist.scopeFromProduction("**/ui/**")
            .imports.assertFalse { it.contains(".data.") || it.contains(".dao.") }
    }

    @Test fun `R-AND-37 DTOs stay in data layer`() {
        Konsist.scopeFromProduction()
            .imports.assertFalse { it.contains(".network.model.") && !it.contains("/data/") }
    }

    @Test fun `R-AND-06 features do not import features`() {
        Konsist.scopeFromProduction("**/feature/**")
            .imports.assertFalse { it.contains(".feature.") && !it.contains(ownModulePackage()) }
    }
}
```

### 13.6 What is deliberately not automated

- Preview-per-state completeness (LAW-12/R-AND-19): countable in theory, but the meaningful-state judgment needs a human; the gate checklist carries it.
- Semantics quality (R-AND-18): automated assertions cover presence of roles/labels on critical flows; full quality needs a TalkBack walk.
- Error-message tone and mapping completeness (R-AND-29): covered by review plus the repository unit-test matrix.

## 14. Anti-pattern quick reference

For review triage: the anti-pattern, the rule that names it, and the one-line fix.

| Anti-pattern seen in review | Rule | Fix |
| --- | --- | --- |
| `val uiState = MutableStateFlow(...)` exposed publicly | R-AND-02 | `.asStateFlow()` at the boundary. |
| Boolean soup UI state (`loading`, `error`, `success` flags) | R-AND-13 | Sealed interface with state variants. |
| `GlobalScope.launch` for telemetry | R-AND-23 | DI `@ApplicationScope` with `SupervisorJob` + handler. |
| `Dispatchers.IO` hardcoded in domain | R-AND-24 | Dispatcher qualifier injected. |
| `collectAsState()` in Compose | R-AND-12 | `collectAsStateWithLifecycle()`. |
| `lifecycleScope.launch { flow.collect {} }` in a Fragment | R-AND-26 | `repeatOnLifecycle(STARTED)`. |
| `catch (e: Exception)` swallowing cancellation | R-AND-27 | Rethrow `CancellationException` first. |
| `OkHttpClient.Builder()` with no timeouts | R-AND-28 | Explicit connect/read/write/call timeouts. |
| `HttpException` referenced in a composable | R-AND-29/34 | Sealed domain error mapped in the repository. |
| `fallbackToDestructiveMigration()` in release config | R-AND-38 | Forward-only `Migration` objects. |
| `@Inject lateinit var` in a plain class | R-AND-43 | Constructor injection. |
| `@Singleton` provider taking an Activity | R-AND-45 | Unscoped binding or ViewModel-scoped state. |
| `Thread.sleep` in ViewModel or UI tests | R-AND-50/51 | `runTest` virtual time / `waitUntil`. |
| `items(list)` without key in a LazyColumn | R-AND-16 | Stable `key = { it.id }`. |
| `BitmapFactory.decode*` in a composable | R-AND-58 | Coil `ImageRequest` with size. |
| Release `isMinifyEnabled = false` | R-AND-60 | R8 full mode + resource shrinking. |
| Deep-link route using raw string arg without validation | R-AND-22 | Typed nav argument + ownership check. |
| Boolean `showToast` field in UiState | R-AND-04 | Channel/SharedFlow one-shot event. |
| `stateIn(..., Eagerly)` without a comment | R-AND-31 | `WhileSubscribed(5_000)`. |
| Retried `POST` without idempotency key | R-AND-42 | Client idempotency key + bounded backoff. |

## 15. Rule change log

- **v1.0** — initial catalog of sixty rules across seven groups; each rule verified against the laws layer (`../laws/android-architecture-laws.md` v1.0) and the gate checklists.
- Maintenance policy: rules are reviewed whenever a library the rule cites changes its contract (OkHttp timeout defaults, Compose skipping modes, Room migration behavior) and after every `targetSdk` bump. The verification field updates in the same change as the statement, and section 10's mapping re-validates.

### 15.1 How to cite rules

- In review comments: `R-AND-27 (never swallow CancellationException)` — ID plus short name keeps the comment self-contained.
- In gate checklists: ID plus evidence collected.
- In workflows: ID at the decision point, not the full statement.
- In code comments for recorded exceptions: `// Exception to R-AND-31: widget feed must stay hot; tracked until widget service removal.`
## 16. Verification matrix

The complete verification surface of the catalog: which check catches which rule, and where the check runs. `CI` means a CI job; `review` means a human pass with this rule cited; `device` means an emulator or physical device step.

| Rule | Check type | Runs in | Command or method |
| --- | --- | --- | --- |
| R-AND-01 | static | CI | Konsist `UI never imports data` test |
| R-AND-02 | static | review + CI | grep for exposed `MutableStateFlow` |
| R-AND-03 | static | CI | `:core:domain` has no Android dependency |
| R-AND-04 | review | review | no boolean event fields in UiState |
| R-AND-05 | static | CI | detekt Context-parameter rule |
| R-AND-06 | static | CI | dependency-analysis or Konsist module test |
| R-AND-07 | static | CI | grep DAO/DataStore imports outside data |
| R-AND-08 | review | review | business decisions inside composables |
| R-AND-09 | review | review | SavedStateHandle for nav args |
| R-AND-10 | static | CI | grep `object` with `var` fields |
| R-AND-11 | review | review | stateless screen + shim pattern |
| R-AND-12 | static | CI | grep `collectAsState()` without lifecycle |
| R-AND-13 | review | review | sealed state machine covers catalog |
| R-AND-14 | review | review | hoisting placement |
| R-AND-15 | static | CI | compose metrics unstable report |
| R-AND-16 | review | review | keys/contentType on lazy items |
| R-AND-17 | review | review | keyed effects |
| R-AND-18 | device | review | TalkBack walk + semantics tests |
| R-AND-19 | static | CI | preview file convention test |
| R-AND-20 | review | review | no new XML layouts |
| R-AND-21 | device | review | predictive-back behavior test |
| R-AND-22 | device | CI | deep-link validation test table |
| R-AND-23 | static | CI | grep `GlobalScope` |
| R-AND-24 | review | review | dispatcher qualifiers |
| R-AND-25 | review | review | StateFlow/SharedFlow separation |
| R-AND-26 | static | CI | grep collection without repeatOnLifecycle |
| R-AND-27 | static | CI | detekt cancellation rule |
| R-AND-28 | static | CI | grep timeouts on client builders |
| R-AND-29 | static | CI | grep transport types in UI |
| R-AND-30 | review | review | debounce on input streams |
| R-AND-31 | static | CI | grep `Eagerly`/`Lazily` with justification |
| R-AND-32 | static | CI | grep `Thread.sleep` in suspend code |
| R-AND-33 | static | CI | single client construction site |
| R-AND-34 | static | CI | transport types at layer boundary |
| R-AND-35 | device | CI | concurrent-401 single-flight test |
| R-AND-36 | static | CI | network-security-config audit |
| R-AND-37 | static | CI | Konsist DTO boundary test |
| R-AND-38 | static | CI | grep destructive migration |
| R-AND-39 | device | review | airplane-mode render test |
| R-AND-40 | static | CI | secret-shape grep |
| R-AND-41 | static | CI | release build interceptor audit |
| R-AND-42 | review | review | idempotency strategy per mutation |
| R-AND-43 | review | review | field injection audit |
| R-AND-44 | static | CI | single DI framework in build files |
| R-AND-45 | review | review | scope annotation audit |
| R-AND-46 | review | review | thin modules audit |
| R-AND-47 | static | CI | grep `System.currentTimeMillis` in domain |
| R-AND-48 | static | CI | graph-verification test green |
| R-AND-49 | static | CI | test layout review |
| R-AND-50 | static | CI | grep `Thread.sleep` in tests |
| R-AND-51 | static | CI | grep sleeps in androidTest |
| R-AND-52 | static | CI | contract-test presence per DTO |
| R-AND-53 | static | CI | screenshot job green |
| R-AND-54 | process | review | quarantine board |
| R-AND-55 | device | CI | StrictMode log grep |
| R-AND-56 | device | CI | macrobenchmark startup report |
| R-AND-57 | device | CI | recomposition-count script |
| R-AND-58 | review | review | image loading audit |
| R-AND-59 | device | CI | JankStats p95 report |
| R-AND-60 | static | CI | release block audit + mapping upload |

### 16.1 Reading the matrix

- Rules with two check types (for example R-AND-18) use the mechanical check as the floor and the human pass as the depth.
- Any rule whose CI check goes quiet for a month gets re-validated: checks rot when the code they target moves, and a silent check may mean a broken glob, not a clean codebase.
- The matrix is the bridge to the gate checklists: each gate item copies its rules' evidence column from here.

## 17. Worked review examples

Three condensed reviews showing rules applied in sequence. Each shows the finding, the rule cited, and the acceptable resolution.

### 17.1 Review A: a new checkout screen

**PR adds** `CheckoutViewModel` exposing `MutableStateFlow`, a `CheckoutScreen` taking the ViewModel, `lifecycleScope.launch { viewModel.state.collect {} }` in the Fragment, and a `showPaymentError: Boolean` in state.

| Finding | Rule | Review comment | Resolution |
| --- | --- | --- | --- |
| Public `MutableStateFlow` | R-AND-02 | "Expose as `StateFlow` via `asStateFlow()`; writers stay private." | Author wraps the field. |
| Screen takes ViewModel | R-AND-11 | "Split into `CheckoutRoute` (VM-aware) and `CheckoutScreen` (values + callbacks)." | Route added, previews written against the screen. |
| Collection without lifecycle | R-AND-26 | "Collect under `repeatOnLifecycle(STARTED)`; plain collect runs while stopped." | Moved into `repeatOnLifecycle`. |
| Boolean error flag | R-AND-04 | "Payment failure is a one-shot event or a state variant? If the screen keeps showing it, make it `UiState.Error`; if it is a toast, use the event channel." | Made a `UiState.Error(isRetryable)` variant. |
| No restore test | R-AND-09 | "Confirm `orderId` comes from `SavedStateHandle` and run the `am kill` restore once." | Verified in PR description with the test steps. |

**Gate outcome**: Compose UI gate passes with previews for Loading/Error/Ready; concurrency gate notes the `repeatOnLifecycle` evidence.

### 17.2 Review B: a Retrofit service with a 401 refresh loop

**PR adds** an `Authenticator` that refreshes inline per response and a `Single<...>` chain that maps errors into strings at the UI layer.

| Finding | Rule | Review comment | Resolution |
| --- | --- | --- | --- |
| Per-response refresh | R-AND-35 | "Concurrent 401s will each call refresh and invalidate each other; make refresh single-flight behind a Mutex." | `RefreshManager.refreshSingleFlight()` added; concurrency test with two 401s added. |
| No timeout on the client | R-AND-28 | "Set connect/read/write/call timeouts on the shared client (R-AND-33: derive with `newBuilder()`)." | Timeouts set on the base client. |
| Error strings at UI | R-AND-34 | "Map to the sealed `DataError` in the repository; UI renders variants, never statuses." | Repository returns `Result<T, DataError>`; unit tests per variant. |
| Swallowed cancellation | R-AND-27 | "The `catch (e: Exception)` in the ViewModel wraps suspend calls; rethrow `CancellationException` first." | Rethrow added; detekt rule enabled in the same PR. |

**Gate outcome**: Networking gate records the single-flight test as evidence; concurrency gate records the detekt rule activation.

### 17.3 Review C: feature module extraction

**PR extracts** `:feature:checkout` but imports `:feature:orders` for a `OrdersRepository` reference, and registers the checkout ViewModel with `@Singleton` because "the graph complained".

| Finding | Rule | Review comment | Resolution |
| --- | --- | --- | --- |
| Feature-to-feature import | R-AND-06 | "Move the shared repository to `:core:data`; features depend on core only." | Repository relocated; dependency-analysis plugin added. |
| Forced `@Singleton` | R-AND-45 | "A screen-scoped ViewModel must not be a singleton; the scope mismatch hid a lifecycle bug. Keep it unscoped and provide its dependencies properly." | Scope corrected; graph compiles via KSP. |
| Module without conventions | R-AND-46 | "Add the convention plugin so the new module inherits the compose/kotlin config; a hand-configured module drifts." | Convention plugin applied. |
| Missing preview/test conventions | R-AND-19 | "Port the preview file and the Konsist tests to the new module." | Done in the same PR. |

**Gate outcome**: Architecture gate passes with the module graph attached; DI gate records the corrected scope.

## 18. Catalog FAQ

### 18.1 A rule conflicts with a library's recommended pattern. Who wins?

The library's pattern wins only if it genuinely removes the failure mode the rule encodes; the rule is then updated with the citation in the change log. If the library pattern merely makes the violation less visible (for example, an API that hides its own scope), the rule stands and the library gets an adapter.

### 18.2 Can a MUST rule be downgraded to SHOULD?

Yes, through the change-log process with a named reason: either the failure mode proved rare enough that the check cost exceeds the benefit, or the platform made the violation impossible. Downgrades are rare; most requests resolve to "keep MUST, record an exception".

### 18.3 How do rules interact with the laws file?

Rules implement laws; laws never cite rules. When a rule's implementation detail changes (timeout values, metrics destinations), the law is untouched. When a law's wording changes, the implementing rules are re-checked for coherence in the same change — the ID citations make that mechanical.

### 18.4 Why do some rules have only review-based verification?

Because some properties (hoisting placement, semantics quality, error-message tone) are judgments. The catalog still names what the reviewer looks for, so the review is a checklist pass rather than taste. Where a judgment rule recurs, it graduates to a mechanical check in section 16.

### 18.5 What if a rule's verification is broken silently?

Every CI check must emit a count per run (even zero). A check that stops emitting (script error, moved glob) fails the job. This prevents the "green build, dead check" failure that makes catalogs decay.

### 18.6 Do rules apply to experimental code?

Yes, with the exception mechanism (section 3.3 in the laws file). Prototype branches carry the exception note in code, and the merge into a maintained module drops the exceptions.

## 19. Group summaries for onboarding

### 19.1 Architecture (R-AND-01..10) in five sentences

Dependencies point inward. One state per screen with one writer. Domain stays pure. The database is the truth; the repository is the only writer. Navigation state lives in `SavedStateHandle` and globals stay immutable.

### 19.2 Compose UI (R-AND-11..22) in five sentences

Screens are stateless shims over ViewModels. Collect state lifecycle-aware. Model every UI state the catalog names. Keep parameters stable and lists keyed. Previews, semantics, and deep-link validation are part of the component contract, not polish.

### 19.3 Coroutines and Flow (R-AND-23..32) in five sentences

Every coroutine has an owner and a dispatcher. Collect while started; restart on return. Cancellation propagates and is never swallowed. Every network operation has a deadline. UI streams subscribe with a grace period; input streams debounce.

### 19.4 Networking and data (R-AND-33..42) in five sentences

One client, explicit timeouts, TLS-only with pins. Transport errors become domain results at the repository. DTOs stay in the data layer; Room access is suspend or Flow with forward-only migrations. Offline-first reads with honest staleness. No secrets, redacted logs, idempotent bounded retries.

### 19.5 DI (R-AND-43..48) in four sentences

Constructor injection everywhere, one framework, scopes matching lifetimes. Modules are thin and per-layer. Dispatchers and clocks are injectable. The graph fails at build time.

### 19.6 Testing (R-AND-49..54) in four sentences

JVM tests first with fakes and virtual time. Compose tests use semantics, never sleeps. Serialization has contract tests; critical components have screenshots. Flakes are fixed or deleted within the sprint.

### 19.7 Performance (R-AND-55..60) in four sentences

StrictMode triages blocking and leaks. Startup has a budget and a baseline profile. Lazy lists are keyed, stable, and flat. Images load sized; frame health is measured on low-end devices; releases are minified, shrunk, and mapped.
## 20. Deep dives: the ten highest-impact rules

These ten rules account for the majority of production failures the laws layer tracks. Each deep dive states the full contract, walks the code shape, and wires the CI check. The contrast examples stay short here; the full annotated pairs are in `../examples/annotated-kotlin-examples.md`.

### 20.1 R-AND-02: one UI state per screen

**Full contract.** The screen's entire renderable condition is one type. It is a `sealed interface` when variants are mutually exclusive (Loading vs Error vs Ready) or a `data class` when dimensions combine (Ready plus refreshing plus offline). The ViewModel exposes it as `StateFlow`; `collectAsStateWithLifecycle` consumes it.

**Walkthrough.**

```kotlin
// Combined-dimension state: variants exclusive, flags orthogonal.
sealed interface InboxUiState {
    data object Loading : InboxUiState
    data object Empty : InboxUiState
    data class Error(val message: String, val isRetryable: Boolean = true) : InboxUiState
    data class Ready(
        val messages: ImmutableList<MessageUi>,
        val isRefreshing: Boolean = false,
        val isOffline: Boolean = false,
        val lastSyncedLabel: String? = null,
    ) : InboxUiState
}
```

The compiler forces exhaustive `when` in the screen, which is what makes R-AND-13 self-verifying: add a variant, get compile errors at every `when` that must handle it.

**CI wiring.** A review-level rule; the mechanical guard is the grep for exposed `MutableStateFlow` fields:

```bash
rg -n "val uiState\\s*=\\s*MutableStateFlow" --glob '!**/test/**' && exit 1 || true
```

**Interactions.** LAW-01 (single writer), R-AND-04 (events are not state), R-AND-13 (coverage), R-AND-11 (stateless screen consumes it).

### 20.2 R-AND-11: screens are stateless shims

**Full contract.** `Route` composables are the only ViewModel-aware composables. Everything below takes values and lambdas. The shim also owns navigation callbacks; leaves never navigate.

**Walkthrough.**

```kotlin
@Composable
fun CheckoutRoute(
    viewModel: CheckoutViewModel = hiltViewModel(),
    onOrderPlaced: (Long) -> Unit,          // navigation decided at the route
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    viewModel.events.collectAsEffect { event ->           // one-shot consumption
        when (event) {
            is CheckoutEvent.OrderPlaced -> onOrderPlaced(event.orderId)
        }
    }
    CheckoutScreen(
        state = state,
        onSubmit = viewModel::onSubmit,
        onEditAddress = { viewModel.events.emit? no: viewModel.onEditAddress() },
    )
}
```

The screen below renders `state` and calls callbacks; it is previewable per state (R-AND-19) and testable via semantics (R-AND-51).

**CI wiring.** Konsist test: files under `ui/components/` must not import ViewModel types; the shim file count per screen is one.

**Interactions.** LAW-02, LAW-12, R-AND-14 (hoisting below the screen), R-AND-18 (semantics on leaves).

### 20.3 R-AND-13: all UI states modeled

**Full contract.** For each screen, enumerate: Loading, Empty, Error(retryable), Error(permanent), Ready variants (refreshing, offline, stale). If a variant cannot occur, the state machine documents why (a comment on the sealed interface).

**Walkthrough.** The state catalog reference (`../references/android-compose-ui-states.md`) defines per-state composition; this rule only demands the variants exist and render. A screen whose data is never empty still declares `Empty` if the server can return zero rows — "cannot occur" claims are about impossibility, not inconvenience.

**CI wiring.** Preview convention test (R-AND-19's file) doubles as the state inventory: one preview per variant.

**Interactions.** LAW-12, R-AND-02, the offline/conflict states in the ui-states reference.

### 20.4 R-AND-15: stable parameters

**Full contract.** Shared composables have skippable signatures: immutable models, `ImmutableList`, no `var`. Stability configuration covers third-party immutable types. Metrics gate restartable-but-unskippable composables in shared packages.

**Walkthrough.**

```kotlin
@Immutable
data class CartRowUi(
    val id: String,
    val title: String,
    val priceLabel: String,
    val badges: ImmutableList<String>,
    val enabled: Boolean,
)

@Composable
fun CartRow(item: CartRowUi, onRemove: (String) -> Unit, modifier: Modifier = Modifier)
```

The metrics report lists `item` as stable and the composable as skippable; the CI diff job fails if a shared component flips to unskippable (a new `List` or `var` field).

**CI wiring.** The compose-metrics parse script (section 13.4) with `--fail-on` for shared packages.

**Interactions.** LAW-11, LAW-10, R-AND-57 (lists multiply stability wins).

### 20.5 R-AND-23: no unowned scopes

**Full contract.** Root scopes are constructed once in DI (`SupervisorJob() + Dispatchers.Default + CoroutineName` + handler). Everything else inherits a lifecycle scope. WorkManager owns its own scope; code inside a `CoroutineWorker` does not escape it.

**Walkthrough.**

```kotlin
@Module @InstallIn(SingletonComponent::class)
object ScopeModule {
    @Provides @Singleton @ApplicationScope
    fun appScope(): CoroutineScope = CoroutineScope(
        SupervisorJob() + Dispatchers.Default + CoroutineName("AppScope") +
            CoroutineExceptionHandler { _, e -> logNonFatal(e) },
    )
}
```

**CI wiring.** The `GlobalScope` grep plus a detekt rule for bare `CoroutineScope(` outside the DI module file.

**Interactions.** LAW-05, LAW-07, R-AND-45 (scope lifetimes in DI), R-AND-42 (WorkManager retries).

### 20.6 R-AND-27: never swallow cancellation

**Full contract.** Any catch inside a suspend context rethrows `CancellationException` before handling. Helpers (`suspendRunCatching`) exist so authors do not reinvent the pattern per call site.

**Walkthrough.**

```kotlin
suspend inline fun <T> suspendRunCatching(block: () -> T): Result<T> =
    try {
        Result.success(block())
    } catch (ce: CancellationException) {
        throw ce
    } catch (e: Exception) {
        Result.failure(e)
    }
```

**CI wiring.** Detekt rule `SuspendCatchMustRethrowCancellation` (config in section 13.2), plus the review pass for `runCatching` around suspend blocks.

**Interactions.** LAW-08, R-AND-29 (error mapping happens after cancellation is excluded), R-AND-50 (virtual-time tests of cancellation paths).

### 20.7 R-AND-28: deadlines everywhere

**Full contract.** The shared OkHttp client sets connect/read/write/call timeouts. Orchestrated multi-call flows get `withTimeout` at the level that owns the deadline. Nothing ships with an unbounded wait.

**Walkthrough.**

```kotlin
OkHttpClient.Builder()
    .connectTimeout(10, TimeUnit.SECONDS)
    .readTimeout(20, TimeUnit.SECONDS)
    .writeTimeout(20, TimeUnit.SECONDS)
    .callTimeout(30, TimeUnit.SECONDS)
    .retryOnConnectionFailure(true)
    .build()
```

Multi-step flows:

```kotlin
suspend fun placeOrder(cart: Cart): Receipt = withTimeout(45_000) {
    val payment = paymentApi.authorize(cart.total)
    val order = orderApi.create(cart, payment.token)
    receiptPrinter.print(order)
    order.toReceipt()
}
```

**CI wiring.** The builder grep (section 13.1) plus a review item on multi-call flows for their `withTimeout`.

**Interactions.** LAW-07, R-AND-42 (retries are bounded separately), the ANR/jank FAQ entries in `../faq/android-faq.md`.

### 20.8 R-AND-35: single-flight token refresh

**Full contract.** Refresh is one function, mutex-protected, caching its in-flight result; all 401 waiters reuse it. On failure, one session-expired event is emitted; requests fail with `Unauthorized`.

**Walkthrough.**

```kotlin
@Singleton
class RefreshManager @Inject constructor(
    private val api: AuthApi,
    private val tokenStore: TokenStore,
) {
    private val mutex = Mutex()
    private var inFlight: Deferred<Result<String>>? = null

    suspend fun refreshSingleFlight(): Result<String> {
        mutex.lock()
        return try {
            val running = inFlight ?: run {
                val d = GlobalScope-freeDeferred()   // created in the caller's scope context, see note
                inFlight = d
                d
            }
            running.await().also { if (running.isCompleted) inFlight = null }
        } finally {
            mutex.unlock()
        }
    }
}
```

Note: the deferred must be created inside the caller's structured scope (not a hidden global), which is why the production version accepts a `CoroutineScope` parameter wired from the request path; the sketch shows the shape, not the full wiring.

**CI wiring.** A JVM test posts two requests against a mock server returning 401 once; it asserts the refresh endpoint was hit exactly once and both requests succeed with the new token.

**Interactions.** R-AND-33 (one client), R-AND-41 (no token logging), security workflow layer 5.

### 20.9 R-AND-38: forward-only migrations

**Full contract.** Every schema change ships a `Migration(N, N+1)` with tested SQL; production never calls `fallbackToDestructiveMigration`. Migration tests run both the migrate path and an export-schema equality check.

**Walkthrough.**

```kotlin
val MIGRATION_4_5 = object : Migration(4, 5) {
    override fun migrate(db: SupportSQLiteDatabase) {
        db.execSQL(
            """
            CREATE TABLE notes_new (
                id TEXT NOT NULL PRIMARY KEY,
                title TEXT NOT NULL,
                body TEXT NOT NULL DEFAULT '',
                updatedAt INTEGER NOT NULL
            )
            """.trimIndent(),
        )
        db.execSQL("INSERT INTO notes_new (id, title, body, updatedAt) SELECT id, title, COALESCE(body, ''), updatedAt FROM notes")
        db.execSQL("DROP TABLE notes")
        db.execSQL("ALTER TABLE notes_new RENAME TO notes")
    }
}
```

**CI wiring.** `androidTest` (or Robolectric) migration test helper running all pairs; grep keeps destructive fallback out of production sources.

**Interactions.** LAW-03, R-AND-07, the Room example (example topic 12), the FAQ entries on migration failures.

### 20.10 R-AND-50: virtual-time ViewModel tests

**Full contract.** ViewModel tests construct the VM with `StandardTestDispatcher(testScheduler)`, drive inputs, `advanceTimeBy`/`advanceUntilIdle`, and assert states via Turbine-style collectors. No sleeps, no real dispatchers, no real time.

**Walkthrough.**

```kotlin
@Test
fun `error then retry reaches Ready`() = runTest {
    val repo = FakeTaskRepository(initialResult = Result.failure(IOException("offline")))
    val vm = TasksViewModel(repo, StandardTestDispatcher(testScheduler))
    vm.uiState.test {
        assertTrue(awaitItem() is TasksUiState.Loading)
        advanceUntilIdle()
        assertTrue(awaitItem() is TasksUiState.Error)
        repo.nextResult = Result.success(SAMPLE_TASKS)
        vm.onRetry()
        advanceUntilIdle()
        val ready = awaitItem()
        assertTrue(ready is TasksUiState.Ready)
    }
}
```

**CI wiring.** The `Thread.sleep` grep in test sources; a shared `MainDispatcherRule` in `:core:testing` makes the pattern the path of least resistance.

**Interactions.** LAW-07/08, R-AND-47 (injected dispatchers), the testing gate.

## 21. Catalog maintenance checklist

- [ ] Every rule statement and its verification updated together.
- [ ] Section 10 mapping re-validated against the laws file IDs.
- [ ] Section 16 matrix re-checked: every CI check emitted a count in the last build.
- [ ] Grep recipes executed against the current source tree; new violations triaged.
- [ ] Change log entry added; sibling files that cite changed rules updated in the same PR.
- [ ] Exceptions recorded in code comments grep-able by `rg "Exception to R-AND-"`, each with an expiry condition.
## 22. Severity escalation and exception policy

### 22.1 When a SHOULD becomes a MUST

A SHOULD escalates when any of the following holds:

1. The failure mode it prevents has occurred in production more than once in a quarter.
2. The mechanical check for it became cheap (a grep recipe appeared), removing the "too noisy to enforce" objection.
3. A law it implements is re-affirmed after an audit.

Escalations update the severity legend examples and the gate checklists in the same change; gates never enforce a SHOULD as MUST silently.

### 22.2 Exception recording format

Exceptions are recorded in code, adjacent to the violation, in this exact shape so tooling can find them:

```kotlin
// Exception to R-AND-31 (WhileSubscribed): the widget updater stream must stay hot
// because the widget service polls without lifecycle ownership.
// Tracked: issue 842. Expires: when widget moves to WorkManager-driven updates.
val widgetFeed = repository.observeFeed()
    .stateIn(appScope, SharingStarted.Eagerly, FeedUiState.Empty)
```

The PR description links the issue; the expiry condition is a sentence, not a date, when tied to a refactor, and a date when tied to a policy review.

### 22.3 Audit procedure

A quarterly audit greps the exception markers, checks each expiry condition, and either closes the exception (fix applied) or re-justifies it. Expired exceptions that survive the audit without re-justification are converted to blocking findings and assigned owners.

## 23. Quick-start card for reviewers

A one-page sequence a reviewer can run on any Android PR:

1. **State shape**: one state type? exposed as `StateFlow`? (R-AND-02, R-AND-13)
2. **Screen split**: route vs stateless screen? previews present? (R-AND-11, R-AND-19)
3. **Lifecycle**: `collectAsStateWithLifecycle`? `repeatOnLifecycle` in View code? (R-AND-12, R-AND-26)
4. **Concurrency**: owned scopes? dispatchers injected? cancellation rethrown? (R-AND-23, R-AND-24, R-AND-27)
5. **Network**: timeouts? sealed error mapping? auth single-flight? (R-AND-28, R-AND-34, R-AND-35)
6. **Data**: suspend/Flow DAO? forward-only migrations? DTOs at the boundary? (R-AND-37, R-AND-38)
7. **DI**: constructor injection? scope annotations sane? (R-AND-43, R-AND-45)
8. **Tests**: virtual time? semantics matchers? no sleeps? (R-AND-50, R-AND-51)
9. **Performance**: stable params on shared components? keys on lists? (R-AND-15, R-AND-16)
10. **Release/security**: no secrets, redacted logs, minified release block? (R-AND-40, R-AND-41, R-AND-60)

Each stop cites the rule ID; the reviewer does not need the full text in the comment. When a stop fails and the author disagrees, the resolution path is the law citation inside the rule, then the conflict-resolution order in `../laws/android-architecture-laws.md` section 3.

## 24. Relationship to the rest of the skill

- `../laws/android-architecture-laws.md` states the principles; this catalog is their checkable form. Rule IDs never appear in the laws file except in cross-reference matrices.
- `../checklists/android-gate-checklists.md` groups rules into gates with evidence columns; the rule ID is the gate item's provenance.
- `../workflows/android-feature-workflows.md` applies rules at workflow decision points, so engineers meet the rule at the moment it matters.
- `../examples/annotated-kotlin-examples.md` demonstrates the top rules as full annotated pairs.
- `../references/coroutines-and-flow-depth.md` carries the mechanics behind the concurrency rules.
- `../references/android-compose-ui-states.md` carries the state catalog behind R-AND-13 and the offline/conflict composition behind R-AND-30.
- `../sources/android-library-repos.md` and `../sources/android-platform-repos.md` carry the library facts the rules assume (OkHttp builder API, Compose compiler behavior, Robolectric scope).
- `../faq/android-faq.md` answers the recurring questions that rules raise in review (why WhileSubscribed(5000), why sealed errors, why virtual time).
## 25. Alphabetical-by-group rule index

### 25.1 Complete rule list with severity

| ID | Short name | Severity |
| --- | --- | --- |
| R-AND-01 | Layer dependencies point inward | MUST |
| R-AND-02 | One UI state per screen | MUST |
| R-AND-03 | Domain stays pure | MUST NOT |
| R-AND-04 | One-shot events delivered once | MUST |
| R-AND-05 | No framework context below UI | MUST |
| R-AND-06 | Features never depend on features | MUST |
| R-AND-07 | Local storage is source of truth | MUST |
| R-AND-08 | No business logic in composables | MUST NOT |
| R-AND-09 | Nav args via SavedStateHandle | MUST |
| R-AND-10 | No global mutable state | MUST NOT |
| R-AND-11 | Screens are stateless shims | MUST |
| R-AND-12 | Collect lifecycle-aware | MUST |
| R-AND-13 | All UI states modeled | MUST |
| R-AND-14 | Hoist state, leaves stateless | SHOULD |
| R-AND-15 | Stable parameters at boundaries | MUST |
| R-AND-16 | Lazy lists keyed and typed | MUST |
| R-AND-17 | Side effects keyed and scoped | MUST |
| R-AND-18 | Semantics on interactive elements | MUST |
| R-AND-19 | Previews cover modeled states | SHOULD |
| R-AND-20 | New screens are Compose | SHOULD |
| R-AND-21 | Back interception intentional | SHOULD |
| R-AND-22 | Deep links validate first | MUST |
| R-AND-23 | No unowned scopes | MUST |
| R-AND-24 | Dispatchers injected | MUST |
| R-AND-25 | StateFlow state, SharedFlow events | MUST |
| R-AND-26 | Collect while STARTED | MUST |
| R-AND-27 | Never swallow cancellation | MUST |
| R-AND-28 | Deadline on every network call | MUST |
| R-AND-29 | Errors map at one boundary | SHOULD |
| R-AND-30 | Debounce and conflate streams | SHOULD |
| R-AND-31 | WhileSubscribed for UI streams | MUST |
| R-AND-32 | Blocking APIs wrapped | MUST |
| R-AND-33 | One OkHttp client | MUST |
| R-AND-34 | Sealed domain errors | MUST |
| R-AND-35 | Single-flight token refresh | MUST |
| R-AND-36 | TLS-only with pins | MUST |
| R-AND-37 | DTOs in data layer | MUST |
| R-AND-38 | Suspend DAOs, forward migrations | MUST |
| R-AND-39 | Offline-first reads | SHOULD |
| R-AND-40 | No client secrets | MUST |
| R-AND-41 | Redacted debug-only logging | SHOULD |
| R-AND-42 | Idempotent bounded retries | MUST |
| R-AND-43 | Constructor injection | MUST |
| R-AND-44 | One DI framework | SHOULD |
| R-AND-45 | Scopes match lifetimes | MUST |
| R-AND-46 | Thin per-layer modules | SHOULD |
| R-AND-47 | Injectable dispatchers and clocks | MUST |
| R-AND-48 | Graph verifies at build time | MUST |
| R-AND-49 | JVM tests first | MUST |
| R-AND-50 | Virtual-time ViewModel tests | MUST |
| R-AND-51 | Semantics-based UI tests | MUST |
| R-AND-52 | Serialization contract tests | MUST |
| R-AND-53 | Screenshot tests for critical UI | SHOULD |
| R-AND-54 | Flakes fixed within sprint | MUST |
| R-AND-55 | StrictMode triaged | MUST |
| R-AND-56 | Startup budget and profile | SHOULD |
| R-AND-57 | Lean lazy lists | MUST |
| R-AND-58 | Sized cached images | SHOULD |
| R-AND-59 | Frame health measured | MUST |
| R-AND-60 | Minified shrunk mapped releases | MUST |

### 25.2 Template for new rules

```markdown
### R-AND-NN Title
- **Statement (MUST | SHOULD | MUST NOT)**: one sentence, absolute.
- **Rationale**: failure mode + law citation.
- **Verification**: checkable method (grep/lint/test/review) that runs somewhere.
- **Good**: minimal snippet.
- **Bad**: minimal snippet.
- **Edge case**: where judgment applies.
```

A rule without a verification field is not accepted; a rule whose verification is stale (the check no longer runs) is a catalog bug tracked like a code bug.

### 25.3 Terms used by this catalog

- **Shim / route composable**: the ViewModel-aware wrapper that collects state and forwards callbacks.
- **Stateless leaf**: a composable taking values and callbacks only (LAW-02).
- **Single-flight**: one shared operation whose in-flight result is reused by concurrent callers.
- **Forward-only migration**: Room schema change that upgrades in place, never destructively.
- **Virtual time**: the test scheduler's clock, advanced explicitly instead of sleeping.
- **Contract test**: a JVM test pinning the wire format of a DTO against a captured payload.
- **Grace period**: the `WhileSubscribed` timeout that spans configuration-change re-subscriptions.
- **Exception marker**: the code comment format of section 22.2 that makes recorded exceptions grep-able.
## 26. Bootstrap: enforcing the catalog on day one

### 26.1 The CI job that runs the grep recipes

One job runs the mechanical checks from section 13.1 and fails fast with rule IDs in the output:

```yaml
name: android-rule-catalog
on:
  pull_request:
    paths: ["**/*.kt", "**/*.kts", "**/*.xml"]

jobs:
  static-rules:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: R-AND-23 no GlobalScope
        run: |
          ! grep -rn "GlobalScope" app/src core/src --include="*.kt" | grep -v "Exception to R-AND-23"
      - name: R-AND-12 lifecycle-aware collection
        run: |
          ! grep -rn "collectAsState()" app/src --include="*.kt"
      - name: R-AND-28 explicit timeouts
        run: |
          ! grep -rn "OkHttpClient.Builder()" app/src --include="*.kt" -A6 | grep -v "Timeout"
      - name: R-AND-38 no destructive migration
        run: |
          ! grep -rn "fallbackToDestructiveMigration" app/src --include="*.kt" | grep -v test
      - name: R-AND-50/51 no sleeps in tests
        run: |
          ! grep -rn "Thread.sleep" */src/test */src/androidTest --include="*.kt"
```

Each step name carries the rule ID so the failure annotation points straight at the catalog.

### 26.2 Unit-test job with graph verification

```yaml
  unit-and-graph:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: "17" }
      - name: JVM tests (includes Konsist architecture rules and Koin graph check)
        run: ./gradlew testDebugUnitTest
      - name: Compose metrics report
        run: |
          ./gradlew :core:designsystem:compileReleaseKotlin -Pcompose.metrics
          python scripts/parse_compose_metrics.py --fail-on unstable-shared
```

### 26.3 Instrumented job (subset)

```yaml
  instrumented:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Room migration tests (R-AND-38 evidence)
        run: ./gradlew :core:database:connectedCheck
      - name: Deep-link validation table (R-AND-22 evidence)
        run: ./gradlew :app:connectedAndroidTest -Ptests=deeplink
```

### 26.4 Reading failures

A failure annotation in this job always contains a rule ID. The author's path is: open the rule entry, read the rationale and the edge case, then either fix the code or record an exception per section 22.2. A failure without a rule ID is a job bug, fixed like code.

### 26.5 Day-one vs day-thirty expectations

- Day one: the jobs run and report counts; violations are listed, not blocking, except crash-class rules (R-AND-27, R-AND-28, R-AND-38) which block immediately.
- Day thirty: all mechanical checks block. SHOULD rules report warnings. The adoption metrics in section 11.3 show the trend.
- Day ninety: exceptions from the early window are audited per section 22.3; expired ones convert to blocking findings.

This staged bootstrap keeps the catalog credible: teams adopt rules that demonstrably run, and the blocking threshold rises as the codebase catches up.
### 26.6 Maintaining the jobs

- Job definitions live next to the code they check; a rule change updates its job step in the same PR (the verification field of the rule points at the step name).
- Step names embed rule IDs permanently: renaming a step breaks the rule's verification pointer, which the maintenance checklist (section 21) catches.
- Counts: each step appends `violations=0` or the found count to the job summary, so the trend is visible without parsing logs. A step that cannot emit a count (opaque tool) is replaced with a script that can.
## 27. Summary

The catalog compresses into three commitments:

1. **Every rule names its check.** A rule that cannot be verified in review, CI, or on a device is an opinion, and opinions do not ship in this file.
2. **Every rule traces to a law.** The rationale field cites LAW-01 through LAW-15; disagreement about a rule escalates to the law, then to the conflict-resolution order.
3. **Every exception is written down and expires.** The marker format (section 22.2) keeps exceptions grep-able, auditable, and temporary by default.

Used with the gates (`../checklists/android-gate-checklists.md`) at merge time and the workflows (`../workflows/android-feature-workflows.md`) at authoring time, the catalog turns the laws from prose into a running system: rules catch violations before users do, and the IDs make every review comment a link instead of an essay.

When a question about a rule recurs more than three times in review, it graduates to the FAQ file with a citation back to this rule, keeping the answer available before the reviewer asks again.

### 27.1 Provenance statement

- Rule IDs are stable: retiring a rule keeps its ID in section 25.1 marked as retired rather than renumbering, so historical review comments and gate evidence remain resolvable.
- Severity values are part of the contract: the legend in section 2 and the index in section 25.1 are generated from the same source of truth maintained by the maintenance checklist in section 21, so they cannot drift apart silently.

- New rules enter at the highest severity their rationale justifies; downgrades follow section 22.1's evidence bar, never convenience.

## 28. Per-group review question banks

The quick-start card (section 23) is the ten-stop walk for any PR. The banks below are the deep pass: when a PR substantially touches one group, the reviewer runs that bank line by line before approving. Every question names the rule that answers it and the shape of a passing answer, so the bank doubles as reviewer training. A question that cannot be answered from the diff is marked "follow-up" with an owner, never skipped silently. Each bank opens with its skip condition — the change profile that lets a reviewer record the bank as not applicable in one line.

### 28.1 Architecture bank (R-AND-01..10)

Skip condition: pure resource, copy, or metadata change with no code motion between layers.

1. Does any new dependency point outward (domain to UI, data to UI, domain to Android)? (R-AND-01) — passing: none; the Konsist test in CI corroborates.
2. Does the screen expose exactly one UI state type, read-only at the boundary? (R-AND-02) — passing: `StateFlow<UiState>` via `asStateFlow()`.
3. Did anything Android-flavored enter the domain module in this PR? (R-AND-03) — passing: no new `android.*` imports in `:core:domain`.
4. Are one-shot events delivered once, never stored as booleans in state? (R-AND-04) — passing: channel or replay-zero flow; no `showX`/`shouldX` flags.
5. Is `Context` used below the UI layer anywhere new? (R-AND-05) — passing: no; resource and system access stay at the boundary.
6. Did a feature module start importing another feature? (R-AND-06) — passing: shared code moved to `:core:*` instead.
7. Do durable reads and writes still go through the repository only? (R-AND-07) — passing: no DAO or DataStore imports in UI code.
8. Is any business decision now made inside a composable? (R-AND-08) — passing: branching lives in domain or ViewModel code.
9. Are navigation arguments held in `SavedStateHandle`, not static fields? (R-AND-09) — passing: handle-backed, survives process death.
10. Is there a new `object` with `var` fields? (R-AND-10) — passing: no; state received an owner with a defined scope.
11. Which rule became harder to verify because of this PR? — the reviewer names it and files the check update in the same change (section 1.3).

### 28.2 Compose UI bank (R-AND-11..22)

Skip condition: no composable signatures, state modeling, or list rendering touched.

1. Is the route the only ViewModel-aware composable below this file tree? (R-AND-11) — passing: screens take values and lambdas.
2. Is every flow collection lifecycle-aware? (R-AND-12) — passing: `collectAsStateWithLifecycle` in Compose, `repeatOnLifecycle` in View code.
3. Do previews cover Loading, Empty, Error, and Ready plus the Ready flags? (R-AND-13) — passing: one preview per variant.
4. Is hoisted state owned at the lowest common owner? (R-AND-14) — passing: leaves stateless, ownership below the route.
5. Did the compose metrics report gain unstable params at a shared boundary? (R-AND-15) — passing: report clean or the model was fixed, never annotated around.
6. Do lazy items carry keys and contentType? (R-AND-16) — passing: stable keys from identifiers, not list positions alone.
7. Are `LaunchedEffect`/`DisposableEffect` keyed by what they track? (R-AND-17) — passing: keys match the effect's inputs, no unit-key effects with dependencies.
8. Do new interactive elements carry role, label, state, and actions? (R-AND-18) — passing: semantics assertions exist in the UI test.
9. Is there a preview file per new component family? (R-AND-19) — passing: convention test green.
10. Did this PR add an XML layout? (R-AND-20) — passing: no; exceptions are pre-approved migration screens (workflow 4).
11. Is any back interception deliberate, tested, and predictive-back-safe? (R-AND-21) — passing: callback registered, behavior test on the back gesture.
12. Do new deep links validate type, range, and ownership before rendering? (R-AND-22) — passing: validation test table green for the route.

### 28.3 Coroutines and Flow bank (R-AND-23..32)

Skip condition: no coroutine scopes, flows, or scheduling code touched.

1. Is every coroutine owned by a named scope? (R-AND-23) — passing: `viewModelScope`, `lifecycleScope`, DI-provided scope, or worker scope only.
2. Are dispatchers injected rather than hardcoded? (R-AND-24) — passing: qualifiers or constructor parameters, testable with virtual time.
3. Is state on StateFlow and events on a replay-zero stream? (R-AND-25) — passing: no `SharedFlow` used as screen state, no `StateFlow` used as an event bus.
4. Are screen-facing collections restarted on return to foreground? (R-AND-26) — passing: `repeatOnLifecycle` or lifecycle-aware collect.
5. Is cancellation never swallowed? (R-AND-27) — passing: `CancellationException` rethrown; `ensureActive()` in hot loops.
6. Does every new network operation have an explicit deadline? (R-AND-28) — passing: client timeouts or per-call `withTimeout` named in the diff.
7. Do transport exceptions map to sealed domain errors at one boundary? (R-AND-29) — passing: repository owns the mapping; UI never sees `IOException`.
8. Are user-input or high-frequency streams debounced and conflated? (R-AND-30) — passing: debounce/conflate named with chosen values.
9. Do UI streams use `WhileSubscribed` with a grace period? (R-AND-31) — passing: `stateIn(scope, WhileSubscribed(5_000), initial)` or a justified variant.
10. Are blocking APIs wrapped, never called inline? (R-AND-32) — passing: `withContext(io)`, `runInterruptible`, or a dedicated dispatcher.
11. Does the PR add a `runBlocking` outside tests? — passing: no; the grep in the verification matrix stays empty.

### 28.4 Networking and data bank (R-AND-33..42)

Skip condition: no client, transport, DTO, or persistence code touched.

1. Is there still exactly one OkHttp client construction site? (R-AND-33) — passing: the builder grep returns one production hit.
2. Did the DTO set stay inside the data layer? (R-AND-34/37) — passing: no DTO imports above the repository; sealed domain models below the boundary.
3. Is token refresh still single-flight? (R-AND-35) — passing: the concurrent-401 test is green in CI.
4. Are TLS settings and pins unchanged, or rotated with a documented plan? (R-AND-36) — passing: network security config reviewed; backup pin present.
5. Are DAO methods suspend or Flow returning, with forward-only migrations? (R-AND-38) — passing: no blocking DAO signatures; migration tests green.
6. Do reads render from the local store with honest staleness? (R-AND-39) — passing: airplane-mode render evidence for touched screens.
7. Did any secret-shaped string enter code or build config? (R-AND-40) — passing: the secret-shape grep stays empty.
8. Is logging still debug-only and redacted? (R-AND-41) — passing: release build has no verbose interceptor; redaction patterns updated for new fields.
9. Do mutations carry idempotency keys with bounded retries? (R-AND-42) — passing: retry bounds tested; deferred mutations use WorkManager backoff.
10. Are captured-sample contract tests updated for every changed DTO? (R-AND-52) — passing: contract suite green on the same PR.
11. Did error mapping gain a case? — passing: the sealed type and its per-variant tests were extended together, not with a fallback `else`.

### 28.5 Dependency injection bank (R-AND-43..48)

Skip condition: no modules, bindings, scopes, or graph consumers touched.

1. Is every new dependency constructor-injected? (R-AND-43) — passing: no field injection, no manual service locators.
2. Did a second DI framework appear in any build file? (R-AND-44) — passing: one framework across the graph.
3. Do scope annotations match component lifetimes? (R-AND-45) — passing: no singleton bound into a screen-scoped component or vice versa.
4. Are modules thin and per-layer? (R-AND-46) — passing: bindings only; no logic hiding in module functions.
5. Are dispatchers and clocks injectable at this binding? (R-AND-47) — passing: `DispatcherProvider` and clock parameters, no `System.currentTimeMillis` in domain.
6. Does the graph compile with verification enabled? (R-AND-48) — passing: the graph-verification test is green in CI.
7. Is the binding visible in the generated graph where expected? — passing: spot-check of generated components for new scope or qualifier.

### 28.6 Testing bank (R-AND-49..54)

Skip condition: no test files added, changed, or made possible by production changes.

1. Is the primary new coverage JVM-first with fakes? (R-AND-49) — passing: domain and repository logic tested without a device.
2. Do ViewModel tests use virtual time and injected dispatchers? (R-AND-50) — passing: no real-dispatcher waits; `runTest` with advanced time.
3. Are Compose tests semantics-based and sleep-free? (R-AND-51) — passing: `waitUntil`/assertions, no `Thread.sleep`.
4. Did serialization changes gain contract tests? (R-AND-52) — passing: captured samples decode and re-encode field-stable.
5. Do critical components have current screenshot baselines? (R-AND-53) — passing: screenshot job green or intentional baselines updated in the same PR.
6. Is any new test flaky by first observation? (R-AND-54) — passing: none; a flake found in CI is fixed or deleted within the sprint.
7. Would the tests survive a rename of internal identifiers? — passing: assertions target behavior and semantics, not incidental strings.

### 28.7 Performance bank (R-AND-55..60)

Skip condition: no rendering, startup, image, or release-pipeline code touched.

1. Did StrictMode findings change? (R-AND-55) — passing: debug run clean or new findings triaged in the PR.
2. Does the touched screen affect startup, and is the budget still met? (R-AND-56) — passing: macrobenchmark report within budget or the regression justified.
3. Are new lazy lists keyed, stable, and flat? (R-AND-57) — passing: no nested lazy containers; keys present.
4. Are images loaded at demand size with caching? (R-AND-58) — passing: sized requests, no decode-at-original for thumbnails.
5. Is frame health measured for the touched interaction? (R-AND-59) — passing: JankStats p95 within the team threshold on the low-end tier.
6. Does the release build still minify, shrink, and upload mappings? (R-AND-60) — passing: release block audit green; mapping artifact attached to the build record.
7. Did the PR add work to the main thread at startup? — passing: initializers move off the critical path or are measured as justified.

### 28.8 Maintaining the banks

- Banks change with the catalog: a new rule adds its question to the right bank in the same PR that adds the rule (section 25.2 template), keeping bank and catalog in lockstep.
- A question that stops discriminating — every answer passes for months — is sharpened or retired at the maintenance checklist review (section 21); a bank full of ritual questions trains reviewers to skim.
- Reviewers append bank findings to the PR as rule IDs, one line each; findings that repeat across PRs are candidates for a new CI check in section 13 rather than more human review.
- The banks are training material for new reviewers: running a full bank on a small PR is the fastest way to internalize the catalog's failure modes before touching a large one.

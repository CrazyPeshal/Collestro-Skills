# Android Lifecycle and Saved State -- Depth Reference

Collestro Android -- lifecycle and state layer. This file is the deep reference on Android lifecycle and saved state: how the activity, fragment, and composition clocks actually run and where they disagree; how `SavedStateHandle` and `rememberSaveable` store restore points and what they may hold; what process death destroys and the four recovery patterns that answer it; how navigation restores a back stack and its arguments; how `WorkManager` continuations carry work across death that coroutines cannot; and how a configuration-change decision is made deliberately instead of by reflex. Ten annotated good/bad pairs carry the patterns, and the verification checklist at the end turns the file into gate evidence.

It does not restate the layers around it. Concurrency machinery -- scopes, structured cancellation, hot-flow policy -- lives in [coroutines-and-flow-depth.md](coroutines-and-flow-depth.md). The catalog of what a screen should show (loading, empty, offline, conflict) lives in [android-compose-ui-states.md](android-compose-ui-states.md). The six-part worked topics on effects, ViewModel state, and navigation live in `../examples/annotated-kotlin-examples.md`. The law-level reasoning for this file's three central constraints is LAW-04 (process death), LAW-05 (lifecycle outlives components), and LAW-06 (configuration change) in `../laws/android-architecture-laws.md`. The checkable contracts are R-AND-09, R-AND-12, R-AND-26, R-AND-31, and R-AND-32 in `../rules/android-rule-catalog.md`, and the short answers are the FAQ's architecture group (`../faq/android-faq.md`, Q1-Q11) plus the troubleshooting items on restore-after-death.

## Table of contents

- [1. What this file is](#1-what-this-file-is)
- [2. The three clocks: activity, fragment, and composition](#2-the-three-clocks-activity-fragment-and-composition)
- [3. Two kinds of state and four kinds of loss](#3-two-kinds-of-state-and-four-kinds-of-loss)
- [4. SavedStateHandle mechanics](#4-savedstatehandle-mechanics)
- [5. Process death: what is lost, what survives, and the recovery patterns](#5-process-death-what-is-lost-what-survives-and-the-recovery-patterns)
- [6. ViewModel-scoped versus composition-scoped state](#6-viewmodel-scoped-versus-composition-scoped-state)
- [7. rememberSaveable: usage rules and limits](#7-remembersaveable-usage-rules-and-limits)
- [8. Navigation state restoration](#8-navigation-state-restoration)
- [9. Work continuation across death](#9-work-continuation-across-death)
- [10. The configuration-change decision tree](#10-the-configuration-change-decision-tree)
- [11. State restoration testing patterns](#11-state-restoration-testing-patterns)
- [12. Good/bad pair gallery](#12-goodbad-pair-gallery)
- [13. Verification checklist](#13-verification-checklist)
- [14. Cross-references and snippet index](#14-cross-references-and-snippet-index)

## 1. What this file is

### 1.1 The reading contract

Every pair in this file shows a broken version that compiles and passes a casual manual test, then a corrected version that changes as little as possible. The broken versions fail under exactly the events manual testing misses: rotation, backgrounding, a system kill while the app is cached, or the user backing out of a screen. The tables compress the recurring choices; the prose explains the mechanics the tables assume.

| Artifact | Question it answers | Used when |
|---|---|---|
| This file | How do Android lifecycles and saved state actually behave? | Designing, reviewing, or debugging state survival |
| [coroutines-and-flow-depth.md](coroutines-and-flow-depth.md) | How do the coroutines that carry this state behave? | The same review, concurrency half |
| [android-compose-ui-states.md](android-compose-ui-states.md) | What should the screen show in each state? | Building the states this file preserves |
| [testing-depth.md](testing-depth.md) | How do I test all of this? | The restoration patterns in section 11 |
| `../laws/android-architecture-laws.md` (LAW-04 to LAW-06) | Why survival is non-negotiable | Disagreements and trade-offs |
| `../rules/android-rule-catalog.md` (R-AND-09, R-AND-12, R-AND-26, R-AND-31, R-AND-32) | What must be true, and how do I verify it? | Gates and review citations |
| `../examples/annotated-kotlin-examples.md` topics 4, 5, 10 | Full six-part walkthroughs | Onboarding and deep dives |

### 1.2 What is out of scope

- Coroutine and Flow machinery (scope anatomy, cancellation cooperation, `StateFlow` versus `SharedFlow` policy): [coroutines-and-flow-depth.md](coroutines-and-flow-depth.md) owns it. Where a lifecycle decision leans on that machinery, this file cites the pair instead of restating it.
- The visual states a screen presents and their accessibility shape: [android-compose-ui-states.md](android-compose-ui-states.md) owns the UI-state catalog; this file owns what survives between shows.
- Test architecture in general (pyramid, flakiness, CI emulators): [testing-depth.md](testing-depth.md) owns it; section 11 here covers only restoration-specific patterns.
- Library versions and migration steps: those live in `../sources/android-library-repos.md`; snippets here assume a current stable lifecycle, Compose, navigation, and WorkManager line without pinning versions.
- Step-by-step procedures (how to migrate an XML screen, how to add a feature module): those live in `../workflows/android-feature-workflows.md`. A pair here shows the shape of correct code, not the sequence to get there.

### 1.3 A map of the subject, in one paragraph

An Android process holds state in three tiers: in-memory objects (ViewModels, singletons, compositions), saved instance state (small bundles the system carries across process death), and persistent state (Room, DataStore, files). Configuration changes destroy only part of the first tier; process death destroys all of the first tier and guarantees that only the second tier comes back; the user backing out of a screen destroys everything for that screen unless the third tier holds it. Every decision in this file descends from those three sentences: pick the tier first, then pick the mechanism that tier offers, then test the loss event that tier claims to survive.

## 2. The three clocks: activity, fragment, and composition

### 2.1 The activity clock

The activity clock runs in pairs. `onCreate`/`onDestroy` bracket the object's whole life; `onStart`/`onStop` bracket visibility; `onResume`/`onPause` bracket the ability to take input. Three facts about the brackets drive most lifecycle bugs:

- `onCreate` receives the saved instance state bundle. If the argument is non-null, the process was recreated -- either by a configuration change or by a restore after process death. If it is null, this is a fresh entry. Code that assumes "non-null bundle means rotation" is guessing; the two causes are indistinguishable at this callback, and both require the same restore path anyway.
- `onStop` is the visibility boundary the system actually uses for resource decisions. `Lifecycle.State.STARTED` is its lifecycle-aware spelling, and R-AND-26 pins collection to it.
- `onDestroy` is not guaranteed to run promptly. Treat it as a hint, never as the only cleanup path; cleanup that must happen goes into scopes and owners the system does clear (`onCleared`, `viewLifecycleOwner`, `DisposableEffect`).

Between `onPause` and `onStop`, the activity is partially visible (multi-window, overlays). Anything keyed to "the user left" must key to `onStop`, not `onPause`, or the code fires while the user is still looking at the screen.

### 2.2 The fragment's two clocks

A fragment has two lifecycles at once: the fragment's own (`onAttach` through `onDestroy`) and its view's (`onCreateView` through `onDestroyView`). The view clock is shorter: navigating away destroys the view while the fragment object can stay alive on the back stack. Almost every duplicated-collector bug in a fragment codebase is a fragment clock used where the view clock was meant.

```kotlin
class OrderListFragment : Fragment(R.layout.fragment_order_list) {
    private val viewModel: OrderListViewModel by viewModels()

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        // WHY: collectors bind to the VIEW lifecycle, so a back-stack return cannot stack
        // a second collector on top of a still-registered one
        viewLifecycleOwner.lifecycleScope.launch {
            viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
                viewModel.uiState.collect(::render)
            }
        }
        // PROBLEM shape, for contrast: `lifecycleScope.launch { ... }` binds the collector
        // to the fragment's clock. On a back-stack return the fragment gets a NEW view while
        // the old collector can still be registered, so render() runs twice against one
        // screen, or renders into a detached view that nobody will ever see.
    }
}
```

The rule behind the snippet: anything that touches views, adapters, or composables hosted by the fragment binds to `viewLifecycleOwner`; anything that must outlive the view (a dialog presenter that survives rotation-by-retention, instrumentation of the fragment itself) is a deliberate exception that needs a comment saying so. R-AND-12 and the FAQ's fragment items carry the short version.

### 2.3 The composition clock

A composable's clock is composition, not lifecycle: it enters composition when its call site first succeeds, recomposes when its inputs change, and leaves composition when its call site stops being reachable. Recomposition is not a lifecycle event -- the composable stays in the same clock tick across it. Three consequences matter for state:

- `remember {}` dies when the composable leaves composition. Rotation leaves composition (the whole composition is disposed), so plain `remember` does not survive it; that is what `rememberSaveable` is for (section 7).
- `LaunchedEffect`/`DisposableEffect` cancellation (`onDispose`) is the composition's destruction callback, the exact analogue of `onDestroyView`. Effects keyed to a value cancel and restart when the key changes -- a restart the code must be written for (examples topic 4).
- The composition reports lifecycle through its owner (`LocalLifecycleOwner`). Lifecycle-aware collection inside Compose means `collectAsStateWithLifecycle()` (R-AND-12); the composition itself never "pauses" -- only its owner's clock does.

### 2.4 The comparison table

| Aspect | Activity | Fragment view | Compose composition |
|---|---|---|---|
| What the clock measures | the window's presence | the view hierarchy's existence | the composable's presence in composition |
| Created at | `onCreate` | `onCreateView`/`onViewCreated` | first successful composition of the call site |
| Interactive at | `onResume` | owner's `onResume` | composition live under a RESUMED owner |
| Hidden at | `onStop` | owner's `onStop` | owner leaves STARTED; composition still exists |
| Destroyed at | `onDestroy` | `onDestroyView` | leaves composition / owner disposal |
| Config change | destroyed and recreated by default | view destroyed, fragment object may survive | whole composition disposed and rebuilt |
| Scope that dies with it | `lifecycleScope` | `viewLifecycleOwner.lifecycleScope` | `rememberCoroutineScope()`, effect jobs |
| Saved-state hook | `onSaveInstanceState` | via owner's saved-state registry | `rememberSaveable` |
| Restored after process death | new instance, bundle non-null | new view, same mechanism | recomposed, saveable values restored |
| Most common misuse | collecting in `onCreate` without `repeatOnLifecycle` | binding to the fragment clock instead of `viewLifecycleOwner` | holding user state in plain `remember` |

### 2.5 The same event, three vocabularies

| Event | Activity words | Fragment words | Compose words |
|---|---|---|---|
| Screen appears | `onCreate`, `onStart`, `onResume` | `onCreateView` through `onResume` | enters composition |
| Screen hidden (home key) | `onStop` | `onStop` | owner leaves STARTED; lifecycle-aware collectors stop |
| Configuration change | destroy + recreate | view destroyed and rebuilt | composition disposed and rebuilt |
| Back out of the screen | `finish`, `onDestroy` | fragment destroyed, popped | leaves composition permanently |
| Process death | process killed; recreated from bundle | same, through the owner | recomposed; saveable values restored |

The translation habit is the point: when a requirement says "while the user is on the screen", each clock has exactly one correct spelling, and they are all the STOPPED/STARTED boundary or its composition-aware wrappers -- never `onPause`, never a boolean field, never a timer.

## 3. Two kinds of state and four kinds of loss

### 3.1 The state taxonomy

| Tier | Examples | Cost to write | Cost to read back | Survives config change | Survives process death | Survives back-out |
|---|---|---|---|---|---|---|
| In-memory | ViewModel `StateFlow`, `remember {}`, singleton caches | none (it is the live value) | none | ViewModel yes; `remember` no | no | no |
| Saved instance state | `SavedStateHandle`, `rememberSaveable`, `onSaveInstanceState` | must be small and synchronous | immediate at restore | yes | yes | no |
| Persistent | Room, DataStore, files | write-through or on transaction | rehydration (IO, parsing) | yes | yes | yes |

The tiers are ordered by cost, and the discipline is to push state down a tier only when a loss event demands it: identifiers and small primitives drop to saved instance state; content and anything expensive to rebuild stays in persistent storage with an id to rehydrate from (LAW-04's small-primitives rule; R-AND-07 makes local storage the source of truth).

### 3.2 The four loss events

| Loss event | What is destroyed | What comes back | Who guarantees the restore |
|---|---|---|---|
| Configuration change (rotation, theme, locale, density) | views and composition; not the ViewModel | ViewModel state, saved instance state, persistent state | the system, if state was placed correctly (LAW-06) |
| UI dismissal (back, `popBackStack`, tab close) | everything for that screen | nothing, unless persisted | your code, via the persistent tier |
| Process death while cached | all memory, all in-flight work | the bundle (saved instance tier) + persistent tier | the system, for the bundle only (LAW-04) |
| Task removal (swipe away, `finishAffinity`) | all memory | nothing but the persistent tier | your code |

Two consequences worth stating out loud. First, saved instance state is not a cache: the system may deliver it minutes later after a kill, and it must be enough to rebuild the screen *with the persistent tier*, not instead of it. Second, "the user backed out" is the loss event teams forget: a draft that only lived in `SavedStateHandle` dies when the screen is popped, so drafts whose loss the user would mourn belong in the persistent tier as they are typed (section 12, Pair 12.1).

### 3.3 The five placement questions

For each piece of state, five questions place it:

1. **Identity**: is it the fact that makes this screen *this* screen (the order id)? Then it comes from navigation args through `SavedStateHandle` (R-AND-09, section 8).
2. **Size**: would it fit in a bundle comfortably (primitives, ids, enums)? Saved instance state. Anything payload-shaped (lists of objects, images, strings over a few KB) rehydrates from the persistent tier behind an id.
3. **Recomputability**: can it be re-derived cheaply on restore (a collapsed/expanded flag re-derived from the list)? Then in-memory tier is acceptable even though it dies.
4. **Mourning**: would the user be angry to retype it after a background kill or a back-out (a review draft, a half-filled form)? Persistent tier, written as it changes -- not only on pause.
5. **Scope**: does it belong to the screen as a whole (list data, filters) or to one component instance (a toggle, an animation)? Screen-scoped goes to the ViewModel; component-scoped goes to `remember`/`rememberSaveable` (section 6).
## 4. SavedStateHandle mechanics

### 4.1 What it is

`SavedStateHandle` is a key-value store attached to a ViewModel (through `SavedStateViewModelFactory` / `CreationExtras`) or to a navigation back-stack entry, whose contents are written into the saved instance state bundle when the system snapshots the screen and handed back to a *newly constructed* ViewModel after process death. It is the ViewModel's restore contract: anything the next instance must know to rebuild the screen belongs in it, and nothing else does.

Three properties follow from the mechanism. First, the handle is refilled before `init` runs, so restoration logic can live in the constructor without ordering games. Second, writes must be synchronous and small -- the bundle is serialized on the main thread inside the system's snapshot window. Third, the handle is not a database: it holds ids and flags, and the payloads those ids point at rehydrate from the source of truth (R-AND-07, LAW-04).

### 4.2 The read/write contract

```kotlin
class OrderDetailViewModel(
    private val orders: OrderRepository,
    savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // WHY: the argument is read from the handle at construction -- it was placed there
    // by the navigation graph before this instance existed, and it survives death
    val orderId: Long = checkNotNull(savedStateHandle[OrderDetailArgs.KEY_ORDER_ID]) {
        "OrderDetail route must provide orderId"
    }

    // WHY: mutable screen facts that must survive death are written through the handle,
    // so the StateFlow and the restore point are the same object
    val selectedTab: StateFlow<String> =
        savedStateHandle.getStateFlow(KEY_TAB, OrderDetailArgs.TAB_SUMMARY)

    fun onTabSelected(tab: String) {
        savedStateHandle[KEY_TAB] = tab      // WHY: one write updates flow AND restore point
    }

    fun onDraftChanged(draft: String) {
        savedStateHandle[KEY_DRAFT] = draft.take(MAX_DRAFT_SAVE_CHARS)
    }

    private companion object {
        const val KEY_TAB = "order_detail_tab"
        const val KEY_DRAFT = "order_detail_draft"
        const val MAX_DRAFT_SAVE_CHARS = 2_000
    }
}
```

Reading is an operator call (`savedStateHandle[key]`) that returns a nullable typed value; `checkNotNull` turns a missing route argument into a fail-fast construction error instead of a screen that loads nothing. Writing (`savedStateHandle[key] = value`) is also the update path for the observable flows below -- there is no second source to keep in sync, which is the property that makes handle-backed state preferable to a parallel `MutableStateFlow` plus a manual save hook.

### 4.3 What may be stored, and the size ceiling

| Value shape | Accepted by the handle | Notes |
|---|---|---|
| Primitives, `String`, arrays of both | yes | the default currency of restore state |
| `Parcelable` / `Serializable` | yes | keep custom parcelables minimal; versioning is manual |
| `Bundle` | yes | useful for grouping related flags |
| `enum` | yes (as `Serializable`) | prefer ids over ordinals -- ordinals break on reorder |
| Lists of the above (`ArrayList`) | yes | still keep them small |
| Large strings, images, byte arrays | technically yes, practically no | `TransactionTooLargeException` territory; rehydrate instead |
| Non-`Serializable` objects (data classes without parceling, `Flow`, lambdas) | no | wrap in a `Saver`-style conversion or a `savedStateProvider` |

The size ceiling is the binder transaction buffer, shared by the whole app's snapshot: the system starts logging "excessive" saved state well below the hard failure point, and the hard failure (`TransactionTooLargeException`) can land in a *different* screen's snapshot. Practical discipline: a handful of keys per screen, each holding an id, an index-validated enum, or a short string; everything else rehydrates (the troubleshooting items on restore carry the symptom map).

### 4.4 Pair 4.1: route arguments through the handle, not through statics

Scenario: an order detail screen needs the order id. The id is passed to the Activity, parked in a companion object, and read by the ViewModel.

Broken:

```kotlin
class OrderDetailActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // PROBLEM: a process-wide static becomes the route's data bus
        OrderDetailBridge.orderId = intent.getLongExtra("orderId", -1)
    }
}

class OrderDetailViewModel : ViewModel() {
    // PROBLEM: the ViewModel reads identity from mutable global state
    private val orderId = OrderDetailBridge.orderId

    init {
        load(orderId)
    }
}

object OrderDetailBridge {
    // PROBLEM: dies with the process (so restore gets -1), leaks across screen instances,
    // and makes every entry path (deep link, notification, widget) invent its own convention
    var orderId: Long = -1
}
```

Why it breaks: statics die with the process, so after death the restored screen reads the default and loads nothing or crashes; two instances of the screen (a legitimate case with nested navigation) race on one static; and the deep-link path must remember to "set the bridge first", a convention nothing enforces. This is exactly the failure R-AND-09 bans.

Corrected:

```kotlin
class OrderDetailViewModel(
    private val orders: OrderRepository,
    savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // WHY: identity comes from the handle, which the navigation graph fills for every
    // entry path and refills after process death
    val orderId: Long = checkNotNull(savedStateHandle[OrderDetailArgs.KEY_ORDER_ID]) {
        "OrderDetail route must provide orderId"
    }

    val uiState: StateFlow<OrderDetailUiState> =
        savedStateHandle.getStateFlow(KEY_TAB, TAB_SUMMARY)
            .mapLatest { tab -> buildState(tab) }
            .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), OrderDetailUiState.Loading)

    private fun buildState(tab: String): OrderDetailUiState = /* rehydrate via SavedStateHandle + repo */ stateOrNull
}
```

Why the fix holds: the route -- not the entry point -- is the single contract for identity; `checkNotNull` fails construction loudly when a route is malformed; and after process death the new instance reads the same argument from the refilled handle, so the screen lands on the same order.

Edge cases: pending deep links that resolve late (the app was cold-started by a link the parser cannot handle yet) write into the handle when they resolve rather than parking in a static. Arguments that can legitimately be absent need an explicit default, not a null that becomes a crash two screens later.

Cross-references: R-AND-09; LAW-04; `../examples/annotated-kotlin-examples.md` topic 10 (typed navigation arguments); section 8 below.

### 4.5 The observable surface: `getStateFlow` and `getLiveData`

`savedStateHandle.getStateFlow(key, initial)` returns a `StateFlow<T>` whose writes go through the handle, and `getLiveData(key)` does the same for code still living in the LiveData world. Two mechanics matter:

- The flow emits its *restored* value before the first collector attaches -- so `stateIn`/`map` chains built on it start from the right point on every restore, not from the default.
- Every write is a bundle write candidate at snapshot time; a high-frequency value (a progress counter updated per byte) does not belong in the handle. Throttle to meaningful checkpoints or keep the live copy in a plain `StateFlow` and checkpoint into the handle.

```kotlin
// WHY: a low-frequency, restore-relevant value rides the handle; a high-frequency
// progress value stays live-only and checkpoints on milestones
private val _progress = MutableStateFlow(0)          // live-only, updates per chunk
val progress: StateFlow<Int> = _progress.asStateFlow()

fun onUploadChunk(bytes: Int) {
    _progress.value += bytes
    if (_progress.value >= nextCheckpoint) {
        savedStateHandle[KEY_PROGRESS] = _progress.value   // WHY: restore resumes near the wall
        nextCheckpoint += CHECKPOINT_STEP
    }
}
```

### 4.6 Pair 4.2: one-time events that must survive death, consumed once

Scenario: payment finishes while the app is backgrounded; on return the user must see the receipt screen exactly once -- including after a process death in the background.

Broken:

```kotlin
class PaymentViewModel(...) : ViewModel() {
    // PROBLEM: replay=0 means a process death between payment and delivery loses the
    // receipt forever; the user paid and never sees confirmation
    private val _receipt = MutableSharedFlow<Receipt>(replay = 0)
    val receipt: SharedFlow<Receipt> = _receipt.asSharedFlow()

    fun onPaymentResult(success: Boolean, receiptId: String?) {
        if (success) {
            _receipt.tryEmit(Receipt(receiptId!!))   // PROBLEM: dropped if nobody is collecting
        }
    }
}
```

With `replay = 1` instead, the opposite bug appears: the receipt replays on every recreation, so returning to the screen re-opens the receipt the user already dismissed. A "consumed" boolean next to it has two writers and races (R-AND-04's consumed-flag trap).

Corrected:

```kotlin
class PaymentViewModel(
    private val savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // WHY: the pending receipt is STATE in the handle -- it survives death by construction
    private val pendingReceiptId: String?
        get() = savedStateHandle[KEY_PENDING_RECEIPT]

    val receiptToShow: StateFlow<Receipt?> =
        savedStateHandle.getStateFlow(KEY_PENDING_RECEIPT, null as String?)
            .map { id -> id?.let(loadReceipt(id)) }

    fun onPaymentResult(success: Boolean, receiptId: String?) {
        if (success && receiptId != null) {
            savedStateHandle[KEY_PENDING_RECEIPT] = receiptId   // WHY: survives anything
        }
    }

    fun onReceiptDismissed() {
        // WHY: consume by REMOVING the key -- removal is idempotent and also cleans up
        // the restore point, so nothing replays after this call
        savedStateHandle.remove<String>(KEY_PENDING_RECEIPT)
    }

    private companion object {
        const val KEY_PENDING_RECEIPT = "pending_receipt_id"
    }
}
```

Why the fix holds: the event became state with a consumption protocol -- write the id, observe it, remove on acknowledgement. Death restores the id (the user still sees their receipt); dismissal removes it (no replay); and there is exactly one writer, the ViewModel.

Edge cases: events that do *not* need to survive death (a snackbar) stay in a replay-0 `SharedFlow` or channel -- do not promote everything into the handle. Multi-window edge: if the same ViewModel can be constructed twice, the id must be removed by whichever instance consumed it before the second one reads stale state.

Cross-references: R-AND-04; `../references/android-compose-ui-states.md` (session-expired state saves unsent forms into the handle); section 5 below.

### 4.7 `savedStateProvider` for values the bundle cannot hold

When a restored screen needs an object the bundle cannot store (a ciphered session token, a timestamped nonce), store the *inputs* and rebuild: either convert to primitives with a private `toSavedState()`/`fromSavedState()` pair, or register a `savedStateProvider` on the handle's `setSavedStateProvider(key, provider)` so the system asks the object for its snapshot at save time and hands it back at restore. The provider is a write hook -- reads still go through the plain `get` path -- and it must be registered again if the owning object is recreated.

### 4.8 Key discipline

| Rule | Reason |
|---|---|
| One constant per key, in a companion `KEY_*` block | typos become silent defaults instead of compile errors |
| Prefix keys with the screen name (`order_detail_*`) | navigation merges handles across entries in diagnostics |
| Store ids, not payloads | size ceiling (4.3) and rehydration discipline (LAW-04) |
| Validate restored values (index bounds, enum from ordinal) | saved state is user-adjacent input; a stale version must degrade, not crash |
| Remove keys when consumed or obsolete | the bundle snapshot stays small and nothing replays |

## 5. Process death: what is lost, what survives, and the recovery patterns

### 5.1 What process death actually is

When the system needs memory, it kills cached processes -- apps whose activities are all `STARTED` or lower, or backgrounded entirely -- without running any callback. There is no `onDestroy`, no `onCleared`, no chance to flush. The only artifacts of the app that survive are: the saved instance state bundles the system snapshot before killing (per activity, fragment, and back-stack entry), the persistent stores (Room, DataStore, files), and scheduled system work (WorkManager jobs, alarms). Everything else -- statics, singletons, ViewModel stores, in-flight coroutines, live flows -- is gone.

LAW-04 states the contract: any process can die between any two lines, and the UI must restore from saved state plus the source of truth. The engineering consequence is that every screen needs an *explicit* story for its first construction after death, and that story is exercised on every cold start anyway -- which is why restoration is testable (section 11).

### 5.2 The restore timeline

| When | What happens | What the code sees |
|---|---|---|
| Kill | process dies silently; bundle already snapshotted | nothing (no callbacks) |
| User relaunches | new process; `Application` runs init | cold-start state, empty caches |
| Activity created | `onCreate(bundle)` with `bundle != null` | the system hands the snapshot back |
| ViewModel created | factory refills `SavedStateHandle` | `init` reads restored ids and flags |
| Navigation restored | back stack rebuilt, args reattached | entries exist again; `rememberSaveable` values return |
| Screen settles | rehydration from Room/repo | content reappears around the restored position |

### 5.3 Pair 5.1: assume warm memory and the restore renders a lie

Scenario: a draft form screen keeps its draft in a repository singleton "so rotation keeps it", and the ViewModel reads that singleton on init.

Broken:

```kotlin
object DraftStore {
    // PROBLEM: a process-lifetime singleton holding user data
    var reviewDraft: String = ""
}

class ReviewViewModel(
    private val repo: DraftRepository,
) : ViewModel() {

    val draft = MutableStateFlow(DraftStore.reviewDraft)   // PROBLEM: reads warm memory only

    init {
        // PROBLEM: after process death DraftStore.reviewDraft is "" -- the user's draft
        // is gone, but the screen looks fine in manual testing, so nobody notices
    }

    fun onDraftChanged(text: String) {
        DraftStore.reviewDraft = text
        draft.value = text
    }
}
```

Why it breaks: the singleton is in-memory tier (section 3.1); process death erases it, the restore hands back an empty draft, and the loss is silent because the "it worked when I rotated it" test never kills the process. The mourning rule (3.3, question 4) says a user-authored draft must not live here at all.

Corrected:

```kotlin
class ReviewViewModel(
    private val repo: ReviewDraftRepository,           // WHY: Room-backed, persistent tier
    savedStateHandle: SavedStateHandle,
) : ViewModel() {

    val draft: StateFlow<String> =
        savedStateHandle.getStateFlow(KEY_DRAFT_ID, NO_DRAFT)
            .mapLatest { id -> repo.draftFor(id)?.body.orEmpty() }
            .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), "")

    fun onDraftChanged(text: String) {
        // WHY: writes go through to the source of truth as they happen -- not on pause,
        // not on finish, because there is no pause before death
        viewModelScope.launch {
            val id = savedStateHandle[KEY_DRAFT_ID] ?: repo.newDraft().also {
                savedStateHandle[KEY_DRAFT_ID] = it
            }
            repo.updateDraft(id, text)
        }
    }

    private companion object {
        const val KEY_DRAFT_ID = "review_draft_id"
        const val NO_DRAFT = ""
    }
}
```

Why the fix holds: the handle carries only the id; the payload rehydrates from Room on every construction, warm or dead; and the write path is the same one rotation and death both exercise. Manual testing can now lie safely: the honest test is the handle-to-handle round trip in section 11.

Edge cases: drafts too large for comfortable handle use (long text bodies) keep *only* the id in the handle -- that is what this pair shows. Drafts the user would not mourn (a search box's current text) may stay in `rememberSaveable` or a live `StateFlow` instead; mourning is the threshold, not every keystroke.

Cross-references: LAW-04, R-AND-07; `../references/android-compose-ui-states.md` (unsaved-changes interception); section 12 Pair 12.1 (the end-to-end draft pattern).
### 5.4 The four recovery patterns

Every screen's death story is one (or a composition) of four patterns. The table is the decision; the snippets are the shapes.

| Pattern | Use when | Where the truth lives | Cost on restore |
|---|---|---|---|
| Recompute | the read is idempotent and cheap (fetch by id) | the network/repository | a fetch |
| Restore | ids and small facts were written to the handle | `SavedStateHandle` | none |
| Persist-ahead | the user authored content (drafts, selections that mourn) | Room, written as it changes | a query |
| Defer | the work must finish even if death interrupts it | WorkManager | none (system runs it) |

**Recompute.** The default for screen data. `init` loads by id; death and first construction take the same path, so there is no special-case code to get wrong.

```kotlin
init {
    // WHY: one load path serves fresh entry, rotation, and post-death restore alike
    load(checkNotNull(savedStateHandle[KEY_ORDER_ID]))
}
```

**Restore.** For facts that are not re-derivable from the id alone: the selected tab, an expanded section, a cursor position. They were written to the handle when they changed (4.2), so the fresh instance reads them back in its constructor.

**Persist-ahead.** For anything whose loss the user would mourn. The write happens in the change handler (Pair 5.1), not in a lifecycle callback -- there is no reliable "before death" callback to hook. `onPause`-time flushing is a courtesy, never the design.

**Defer.** For work whose *completion* matters more than which process performs it: uploads, syncs, backups. Section 9 owns this pattern; the one-line rule is that a coroutine in any in-process scope cannot promise survival, and WorkManager can.

### 5.5 Death, rotation, or fresh launch?

`onCreate` cannot tell rotation from death restore -- both hand back a non-null bundle -- but the code does not need to tell them apart, because the handling is identical. The distinction that *does* matter is at the ViewModel: a configuration change keeps the ViewModelStore, so the same ViewModel instance (and the same `SavedStateHandle` object) survives rotation; a process death constructs a fresh ViewModel whose handle was refilled from the bundle. The tell is instance identity, and code should never depend on it anyway: the correct invariant is "a freshly constructed ViewModel with a refilled handle must render the same screen as the one that died", which is exactly what section 11's handle-to-handle test asserts.

What *never* survives, and must never be assumed to: `companion object` caches, `object` singletons holding user data, in-flight coroutines in any scope, `remember` values, static references to contexts or views. The troubleshooting checklist item "audit the screen's state for live-only holders" (`../faq/android-faq.md`) is the review sweep for exactly these.

## 6. ViewModel-scoped versus composition-scoped state

### 6.1 The ownership table

| State | Owner | Restored by | Example |
|---|---|---|---|
| Screen identity (the id that names the screen) | ViewModel, via `SavedStateHandle` | navigation args | `orderId` |
| Screen data (list content, detail payload) | ViewModel `StateFlow` | rehydrate from repository | the orders list |
| Screen-scope facts (tab, sort, filters) | ViewModel, via handle keys | handle | `order_detail_tab` |
| Mourning-worthy drafts | ViewModel + Room (persist-ahead) | handle id + rehydrate | review draft |
| Selection sets | ViewModel, via handle (capped) | handle | checked ids |
| Scroll position, list state | composition, `rememberSaveable` | saveable registry | `LazyListState` index |
| Component toggles (expand/collapse, panel visibility) | composition, `rememberSaveable` | saveable registry | filters panel flag |
| Purely transient (hover, focus, animation progress) | composition, `remember` | recompute / default | ripple state |
| One-shot events that must survive death | handle (state + consume protocol) | handle | pending receipt (4.6) |
| One-shot events that must not replay | replay-0 `SharedFlow` or channel | nothing (by design) | snackbar |

Two rows deserve emphasis. Selection sets: ten thousand checked ids in a bundle is `TransactionTooLargeException` territory -- cap the set, persist overflow to Room, or store a filter expression that reproduces the set. And one-shot events: the handle is for events that must survive death (4.6), while everything else stays in `SharedFlow` -- promoting every event into the handle is how bundles grow and stale receipts replay.

### 6.2 The hoisting boundary

R-AND-14 hoists state up; this section is about where hoisting *stops*. The boundary is the question "does the ViewModel's contract include this value?" Screen-scope facts do (the tab a user left open is part of the screen's identity after restore); component-transient state does not (a hover is nobody's contract). Hoisting scroll position or animation state into a ViewModel couples a screen to one list layout, defeats `LazyListState`'s own saveable support, and makes every reuse of the composable share one state -- the over-coupling the laws call out under LAW-10 (composition locality).

### 6.3 Pair 6.1: hoisting the wrong things across the boundary

Scenario: an order-list screen's engineers hoist *everything* into the ViewModel "so nothing is lost on rotation", including per-row expansion and scroll offset.

Broken:

```kotlin
class OrderListViewModel(...) : ViewModel() {
    val orders = MutableStateFlow<List<Order>>(emptyList())
    // PROBLEM: component-transient state hoisted into screen scope
    val expandedRowIds = MutableStateFlow<Set<Long>>(emptySet())
    val scrollIndex = MutableStateFlow(0)          // PROBLEM: layout knowledge in a ViewModel
    val isRefreshing = MutableStateFlow(false)

    fun onRowExpanded(id: Long) { expandedRowIds.value += id }
    fun onScrolledTo(index: Int) { scrollIndex.value = index }   // PROBLEM: called per scroll frame
}
```

Why it breaks: the ViewModel now knows the layout: one list widget's scroll index has no meaning for a grid re-render, and every scroll frame crosses a state write on the main thread (the profile cost the performance rules chase). Expansion state in the ViewModel means two instances of the same composable on screen share one expanded set, and rotation-restore of scroll fights `LazyListState`'s own saveable machinery. Nothing here gained survival that mattered: expansions and scroll are re-derivable, and mourning question 3 says recomputable state may stay composition-local.

Corrected:

```kotlin
class OrderListViewModel(...) : ViewModel() {
    // WHY: only screen-scope facts live here; the UI can restore the rest itself
    val uiState: StateFlow<OrderListUiState> = combine(
        repo.orders(), savedStateHandle.getStateFlow(KEY_FILTER, Filter.All),
    ) { orders, filter -> OrderListUiState.Ready(orders.filter(filter.matches)) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), OrderListUiState.Loading)
}

@Composable
fun OrderListScreen(state: OrderListUiState, ...) {
    // WHY: list mechanics own their own state; LazyListState is saveable by construction
    val listState = rememberLazyListState()
    // WHY: component toggles survive recreation through the saveable registry
    var filtersExpanded by rememberSaveable { mutableStateOf(false) }
    LazyColumn(state = listState) { /* rows keyed by stable id (R-AND-16) */ }
}
```

Why the fix holds: the ViewModel's state is exactly the set that survives death with the handle; everything else rides mechanisms that already exist (`rememberLazyListState` saves offset and index; `rememberSaveable` saves the toggle) and that scale to any layout. Rotation, death, and back-out each take the row they own.

Edge cases: an expansion state that must survive death *and* is part of the screen contract (a "notes open" pane) is screen-scope -- hoist it via a handle key. A scroll position that is part of a handoff ("continue watching" lists) is content, not layout -- persist the item id, not the pixel offset.

Cross-references: R-AND-14, R-AND-11; LAW-10; `../examples/annotated-kotlin-examples.md` topics 1-2 (UiState ownership, stateless composables).

### 6.4 Pair 6.2: the toggle that forgets -- `remember` versus `rememberSaveable`

Scenario: a filters panel expands and collapses; engineers used plain `remember` because "it is just UI".

Broken:

```kotlin
@Composable
fun OrderFiltersPanel(filters: OrderFilters, onFilter: (OrderFilters) -> Unit) {
    // PROBLEM: user-visible control state lost on every recreation -- rotation, dark-mode
    // switch, and process death all collapse the panel the user left open
    var expanded by remember { mutableStateOf(true) }
    Column {
        TextButton(onClick = { expanded = !expanded }) {
            Text(if (expanded) "Hide filters" else "Show filters")
        }
        AnimatedVisibility(visible = expanded) {
            FilterRows(filters, onFilter)
        }
    }
}
```

Why it breaks: `remember`'s lifetime is one continuous composition. Configuration change disposes and rebuilds the composition, so the panel resets -- and unlike a loading spinner, the user *acted* on this state, so resetting it is a visible regression they can name. The mourning threshold (3.3, question 3) is about re-derivability: a toggle is cheap to save and expensive to explain losing.

Corrected:

```kotlin
@Composable
fun OrderFiltersPanel(filters: OrderFilters, onFilter: (OrderFilters) -> Unit) {
    // WHY: survives recomposition AND recreation -- same value, same key, saveable registry
    var expanded by rememberSaveable { mutableStateOf(true) }
    // WHY: a complex inner value is either hoisted (filters belong to the screen contract)
    // or wrapped in a Saver -- section 7 owns that decision
    Column {
        TextButton(onClick = { expanded = !expanded }) {
            Text(if (expanded) "Hide filters" else "Show filters")
        }
        AnimatedVisibility(visible = expanded) {
            FilterRows(filters, onFilter)
        }
    }
}
```

Why the fix holds: `rememberSaveable` writes through the composition's saveable registry into the instance state, so the same composable position comes back open after rotation and after death. The value is small (a boolean), which is the point -- saveable state is the *cheap* tier of survival, and it should hold exactly the component-transient values a user has set.

Edge cases: multiple instances of the same composable in one screen (list rows with expandable detail) must not share one `rememberSaveable` slot -- use a stable key (`rememberSaveable(key = "row_$id")` or `saveableStateHolder` per item, section 7.5). A state the user cannot tell was reset (loading flags, one-shot animation triggers) stays plain `remember`.

Cross-references: R-AND-11, R-AND-14; `../faq/android-faq.md` Q12; section 7 below.

### 6.5 `rememberCoroutineScope` and effect lifetimes

`rememberCoroutineScope()` returns a scope cancelled when the composable leaves composition -- the click-handler counterpart of `LaunchedEffect`. Its misuse pair lives in [coroutines-and-flow-depth.md](coroutines-and-flow-depth.md) Pair 14.4 (hand-rolled scopes in composables); the state-related note here is that state written from that scope must be state the composition owns: a click that mutates ViewModel state is fine (the ViewModel outlives the scope), but a click that *reads* composition state after an await must re-read it -- the recomposition between click and resume may have changed it. Keyed effects (`LaunchedEffect(key)`) restart when the key changes; state owned across that restart belongs to the ViewModel or a `rememberSaveable`, not to a local `var`.

## 7. rememberSaveable: usage rules and limits

### 7.1 The rules

1. `rememberSaveable` is for component-transient, user-set, small values: toggles, panel visibility, text field drafts the screen does not own, current pager page.
2. Values must be bundle-storable (primitives, `String`, `Parcelable`, `Serializable`) or carry a `Saver`. Anything else is a compile-time error -- which is the guard rail, not an obstacle (7.4).
3. Size discipline is the same as the handle's (4.3): a boolean, an index, an id, a short string. A list the user built is data -- hoist it.
4. One slot per composable position; multiple instances need distinct `key`s or a `saveableStateHolder` (7.5).
5. Secrets never go through saveable state (or the handle): instance state bundles are observable by the system's snapshot, and R-AND-40's rule about secrets in the client applies to restore paths too.
6. `rememberSaveable` restores by *position and key*, not by semantic identity: reordering composables can swap slots -- which is why keys must be stable ids, not indices (R-AND-16's reasoning, applied to saveable state).

### 7.2 What the autosaver covers

| Value | Autosaves? | If not, the fix |
|---|---|---|
| `Boolean`, `Int`, `Long`, `Float`, `Double`, `String` | yes | -- |
| `enum` | yes (Serializable) | prefer storing the name or id, not the ordinal |
| `Parcelable` data class | yes | keep it minimal and versioned |
| `data class` without parceling | no | `mapSaver` / `listSaver` (7.4) |
| `List<T>` of bundle-storable `T` | yes | cap the size; hoist long lists |
| `MutableList`/`Array` of primitives | yes | -- |
| `Pair`, custom aggregates | no | `listSaver` |
| `LazyListState` / `PagerState` | via their built-in `Saver`s | use `rememberLazyListState`, not DIY |
| Objects holding lambdas, flows, contexts | no, and never should | redesign the ownership (6.1) |
### 7.3 Pair 7.1: the custom Saver for a value the autosaver rejects

Scenario: a filters panel's state is a data class -- min price, sort order, a local-only flag. Rotation crashes at save time with "Can't save value of type FilterSpec", which is the saveable registry doing its job: the type is not bundle-storable.

Broken:

```kotlin
data class FilterSpec(
    val minPrice: Int = 0,
    val sortOrder: SortOrder = SortOrder.NEWEST,
    val onlyLocal: Boolean = false,
)

@Composable
fun rememberFilters(): MutableState<FilterSpec> =
    // PROBLEM: FilterSpec is not Parcelable/Serializable and has no Saver --
    // this compiles and crashes at SAVE time (rotation, death), not at composition
    rememberSaveable { mutableStateOf(FilterSpec()) }
```

Why it breaks: the autosaver accepts only bundle-storable types (7.2), and it rejects at *save* time -- the crash surfaces on the first recreation, in a code path manual testing often reaches only after the screen is already trusted. Wrapping the fields in a `Parcelable` for one screen's transient state is heavyweight; the saveable API's answer is a `Saver` that converts to primitives.

Corrected:

```kotlin
private val FilterSaver: Saver<FilterSpec, Any> = mapSaver(
    save = { spec ->
        // WHY: every field converts to a primitive the bundle accepts
        mapOf(
            "minPrice" to spec.minPrice,
            "sort" to spec.sortOrder.name,       // WHY: name, not ordinal (7.1 rule 2)
            "local" to spec.onlyLocal,
        )
    },
    restore = { map ->
        FilterSpec(
            minPrice = map["minPrice"] as? Int ?: 0,
            // WHY: an unknown or reordered enum name degrades to the default, not a crash
            sortOrder = map["sort"] as? String
                ?.let { runCatching { SortOrder.valueOf(it) }.getOrNull() }
                ?: SortOrder.NEWEST,
            onlyLocal = map["local"] as? Boolean ?: false,
        )
    },
)

@Composable
fun rememberFilters(): MutableState<FilterSpec> =
    rememberSaveable(stateSaver = FilterSaver) { mutableStateOf(FilterSpec()) }
```

Why the fix holds: the Saver makes the conversion explicit and versioned -- every restore path validates and degrades instead of casting blind, so a release that renames an enum value restores to the default rather than crashing (the stale-version rule from 4.8, applied to composition state). The state itself keeps its API; only the persistence edge changed.

Edge cases: `mapSaver` costs two lambdas and named keys; `listSaver` is shorter for small fixed-shape values but positional -- reordering fields silently swaps restored values (7.4). A Saver is for *small* aggregates: a Saver serializing a whole list of domain objects is hoisting state across the boundary the wrong way (6.1).

Cross-references: R-AND-11, R-AND-14; `../faq/android-faq.md` Q12; section 7.4 below.

### 7.4 `mapSaver` versus `listSaver`

Both convert one original value to bundle-storable parts and back; they differ in how the parts are named.

```kotlin
// mapSaver: keys are strings -- order-independent, self-describing, resilient to growth
val RangeSaverA: Saver<PriceRange, Any> = mapSaver(
    save = { mapOf("min" to it.min, "max" to it.max) },
    restore = { PriceRange(it["min"] as? Int ?: 0, it["max"] as? Int ?: 0) },
)

// listSaver: positional -- shorter, but index 1 must stay "max" across releases
val RangeSaverB: Saver<PriceRange, Any> = listSaver(
    save = { listOf(it.min, it.max) },
    restore = { PriceRange(it[0] as Int, it[1] as Int) },
)
```

The rule: values whose shape may grow or whose fields may reorder use `mapSaver`; two-field fixed records in one screen's private state may use `listSaver`. Positional saves are the same trap as ordinal enums -- a silent swap when the shape changes.

### 7.5 Keys, holders, and parallel instances

`rememberSaveable` stores by composable *position* plus optional key. Two instances of the same composable in one composition (a row's expandable detail, a reused destination) must not share a slot:

```kotlin
// WHY: a stable id key keeps two rows' states separate and survives reordering
var expanded by rememberSaveable(key = "row_$orderId") { mutableStateOf(false) }

// WHY: navigation destinations get a holder -- each back stack entry's composition state
// is saved and restored under the entry's id, even when destinations share a composable
val holder = rememberSaveableStateHolder()
SaveableStateHolder(holder).SaveableStateProvider(backStackEntry.id) {
    DestinationContent(entry)
}
```

`rememberSaveableStateHolder` is the machinery navigation libraries use to keep two destinations' saveable state apart while sharing one composition. A screen that hosts swappable content itself (a pager whose pages are heavy composables) uses the same holder pattern instead of relying on position alone.

### 7.6 What never goes through saveable state

- Secrets and tokens: instance state is observable by the system; secrets ride memory or the encrypted persistent tier, never bundles (R-AND-40).
- Payload lists: a user's cart, a search result page -- rehydrate from the source of truth behind an id (LAW-04).
- Anything with a lambda, flow, or context: unsaveable by design; the owner belongs above (6.1).
- Values whose loss the user would mourn across a back-out: saveable dies on pop, like every instance-state mechanism; they belong in the persistent tier (3.2).

## 8. Navigation state restoration

### 8.1 What the navigation library restores

A navigation graph's back stack is itself saved into instance state. After process death, the system hands back: the stack of destinations in order, each destination's arguments (reattached to a fresh `NavBackStackEntry`), and each entry's saveable composition state. The entry is also a `LifecycleOwner` and a `ViewModelStoreOwner` -- its ViewModels are constructed with a `SavedStateHandle` prefilled from the entry's arguments and any keys the screen wrote.

Three consequences follow. First, route arguments are the restore contract for identity (R-AND-09) -- the id that names a screen travels in the route, so a restored stack lands on the same entities. Second, per-entry state is *scoped by entry*: two instances of the same destination hold separate handles and separate saveable registries, which is the fix for the shared-global-tab bug below. Third, `popBackStack` destroys the entry: nothing about it comes back, by design -- state a user must see after popping belongs one level up or in the persistent tier.

### 8.2 Pair 8.1: per-entry state, not a global "current tab"

Scenario: a detail screen with three tabs. Navigating detail-to-detail (related orders), then restoring after death, must land each entry on the tab it was left on -- not one shared tab.

Broken:

```kotlin
object TabMemory {
    // PROBLEM: one global slot for ALL entries of the screen
    var currentTab: String = "summary"
}

class OrderDetailViewModel(
    savedStateHandle: SavedStateHandle,
) : ViewModel() {
    init {
        // PROBLEM: restore reads a global -- every entry shares and overwrites it
        savedStateHandle[KEY_TAB] = TabMemory.currentTab
    }
    fun onTabSelected(tab: String) {
        TabMemory.currentTab = tab              // PROBLEM: detail A clobbers detail B
    }
}
```

Why it breaks: the global couples every instance of the destination -- opening a related order in a second entry overwrites the first entry's tab, and restoring both entries after death gives them the same (last-written) tab. The handle write in `init` is a band-aid that also re-enters the global as the source of truth, so the restore point and the live state disagree.

Corrected:

```kotlin
class OrderDetailViewModel(
    private val savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // WHY: the tab is per-ENTRY state -- each back stack entry owns its own handle
    val selectedTab: StateFlow<String> =
        savedStateHandle.getStateFlow(KEY_TAB, TAB_SUMMARY)

    fun onTabSelected(tab: String) {
        savedStateHandle[KEY_TAB] = tab         // WHY: writes land in THIS entry's restore point
    }

    private companion object {
        const val KEY_TAB = "order_detail_tab"  // WHY: namespaced per screen, scoped per entry
    }
}
```

Why the fix holds: the handle is already scoped per entry -- the fix is simply to use it as the single source of truth instead of mirroring a global. Two open detail entries keep independent tabs through rotation, death, and back navigation, with no extra machinery.

Edge cases: state that must be shared across entries deliberately (a cart, a session) lives in the activity-scoped or singleton layer with its own contract -- the bug above is about *unintended* sharing, not about sharing as such. Compose-level per-entry UI state (scroll) rides the destination's saveable registry (8.3), not the handle.

Cross-references: R-AND-09, R-AND-10; `../examples/annotated-kotlin-examples.md` topic 10; section 4.8 (key discipline).

### 8.3 Restoring per-destination composition state

Destinations that swap content in one composition (a `NavHost`, a custom pane switcher) need explicit per-entry saveable scope:

```kotlin
@Composable
fun AppNavHost(navController: NavHostController) {
    val holder = rememberSaveableStateHolder()
    NavHost(navController, startDestination = "orders") {
        composable("orders") {
            // WHY: the provider scopes this destination's rememberSaveable values
            // under its entry id, so two destinations never trade slots
            holder.SaveableStateProvider("orders") {
                OrdersScreen()
            }
        }
        composable("order/{orderId}") { entry ->
            holder.SaveableStateProvider("order_${entry.arguments?.getString("orderId")}") {
                OrderDetailScreen(entry)
            }
        }
    }
}
```

Inside `NavHost`, the library performs this scoping for you; the snippet is the shape to recognize (and the pattern for custom pane hosts). The rule to review for: swappable content + saveable state = a provider keyed by stable identity, or the states trade slots on the first swap.

### 8.4 Bottom tabs, pagers, and nested graphs

Bottom-tab apps have two restore questions. The *selected tab* is app-shell state: store the tab id in the top-level handle (or the shell ViewModel) as a small value, and validate it against the tab list at restore -- an index saved from a four-tab release restores wrong after a three-tab release, so store ids and degrade to the default. The *state inside each tab* is per-destination (8.3): keep each tab's nav graph alive with `saveState`/`restoreState` on `popUpTo`, which preserves each tab's back stack and its saveable registries across tab switches and, via the same machinery, across death. Pagers follow the same rule: page position via the pager's own saveable support, page content via holders; never hoist a pager index into the ViewModel "so it survives" when the pager already saves it.

### 8.5 Deep links and restore

A deep link that cold-starts the app builds its back stack from the link, so "restore" for the entry it creates is the link's arguments -- the same `SavedStateHandle` path as any route (R-AND-09, and R-AND-22's validation-before-navigation). Two restore-specific notes: a link that arrives while the app is *warm* must not clobber an existing stack's saved state (navigate, do not rebuild); and a link's missing arguments fail construction loudly (the `checkNotNull` shape of Pair 4.1) rather than silently loading a default entity.
## 9. Work continuation across death

### 9.1 When coroutines are not enough

A coroutine -- in any scope, however carefully owned -- is an in-process promise. Process death kills it without a callback; the only artifacts that survive are the saved state bundle and the persistent tier. When the *completion* of work matters more than which process performs it -- an upload that must finish, a sync that must land, a backup that must run on a schedule -- the work belongs to WorkManager, which persists a request into its own database, survives death and reboot, and re-runs it under constraints. The decision rule: if the answer to "must this finish even if the process dies?" is yes, no coroutine-based design is correct (LAW-07's structured promise stops at the process boundary; section 10's tree encodes the choice).

The two APIs are complementary, not rival: coroutines run the screen-visible half, WorkManager runs the must-finish half, and the handoff between them is data (a Room row, a handle key), not a memory reference.

### 9.2 Pair 9.1: the upload that must survive the screen, the app, and the death in between

Scenario: users attach receipts to expense reports; the upload takes minutes on hotel wifi. The first implementation runs it in `viewModelScope`.

Broken:

```kotlin
class ReceiptViewModel(
    private val uploader: ReceiptUploader,
) : ViewModel() {

    fun onReceiptPicked(file: File) {
        viewModelScope.launch {
            // PROBLEM: a minutes-long transfer on a screen's scope
            val result = uploader.upload(file)
            _state.value = _state.value.copy(lastUpload = result)
        }
    }
}
```

Why it breaks: the upload dies with the screen (user navigates away and `onCleared` fires), with the app (user swipes away), and with process death (the system kills the cached app mid-transfer) -- three ways to lose a user's receipt, each silent. Retrying inside the coroutine only helps while the process lives. This is the exact gap between "structured" and "survivable": structure guarantees cleanup, not completion.

Corrected:

```kotlin
class ReceiptViewModel(
    @ApplicationContext private val context: Context,
) : ViewModel() {

    fun onReceiptPicked(file: File) {
        // WHY: the work is handed to a scheduler whose database outlives the process
        val request = OneTimeWorkRequestBuilder<ReceiptUploadWorker>()
            .setInputData(workDataOf(
                ReceiptUploadWorker.KEY_PATH to file.absolutePath,
                ReceiptUploadWorker.KEY_EXPENSE_ID to currentExpenseId,
            ))
            .setConstraints(
                Constraints.Builder()
                    .setRequiredNetworkType(NetworkType.CONNECTED)
                    .build()
            )
            .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 30_000L, TimeUnit.MILLISECONDS)
            .build()

        WorkManager.getInstance(context).enqueueUniqueWork(
            "receipt_upload_${currentExpenseId}",       // WHY: unique -- re-picks replace, not stack
            ExistingWorkPolicy.REPLACE,
            request,
        )
    }
}

class ReceiptUploadWorker(context: Context, params: WorkerParameters) :
    CoroutineWorker(context, params) {

    override suspend fun doWork(): Result = try {
        val path = inputData.getString(KEY_PATH) ?: return Result.failure()
        uploader.upload(File(path))
        Result.success()
    } catch (e: IOException) {
        // WHY: transient failure -> retry per the backoff policy, across death if needed
        Result.retry()
    }
}
```

Why the fix holds: the request is persisted before the coroutine that enqueues it returns, so death mid-transfer costs a re-run, not a loss; constraints and backoff express the policy once; `CoroutineWorker` keeps the body idiomatic suspend code; and the unique name makes a re-pick replace the pending upload instead of queueing a duplicate.

Edge cases: uploads are not always idempotent -- pair the worker with a server-side idempotency key (R-AND-42) or a two-phase commit row, because a re-run after death may repeat a partially completed transfer. Progress reporting goes through `setProgress` and is observed as a flow (9.5); do not try to hand a live reference into the worker.

Cross-references: `../workflows/android-feature-workflows.md` (background work steps); `../sources/android-library-repos.md` (WorkManager coordinates); R-AND-23; section 10 (the decision tree this pair sits in).

### 9.3 Continuation chains

WorkManager's continuation API composes dependent work as a graph enqueued once -- the whole chain survives death as data:

```kotlin
// WHY: A then B then C enqueues as one graph; each runs only if the previous succeeded,
// and the chain persists -- a death between B and C resumes at B, not at A
WorkManager.getInstance(context)
    .beginUniqueWork(
        "expense_sync",
        ExistingWorkPolicy.KEEP,
        OneTimeWorkRequestBuilder<DownloadWorker>().build(),
    )
    .then(OneTimeWorkRequestBuilder<TransformWorker>().build())
    .then(OneTimeWorkRequestBuilder<IndexWorker>().build())
    .enqueue()
```

Chain semantics worth knowing cold: a failed or cancelled link fails the chain (unless the link returns `Result.retry()`, which re-runs *that* link under backoff); input and output travel as `Data` (small, typed, persisted -- the same size discipline as saved state); and `KEEP` versus `REPLACE` versus `APPEND` is the policy decision for what a second enqueue means. `KEEP` is the idempotent default ("already running? leave it"); `REPLACE` fits "re-pick the file"; `APPEND_OR_REPLACE` fits additive batches that must not orphan a running chain.

### 9.4 Constraints, unique names, and backoff as policy

The request builder is where survival policy is stated, so review it like a contract:

- **Constraints** (network type, charging, storage) are re-evaluated by the system; a constraint that is too eager (`CONNECTED` for a wifi-only job) or too lax (none for a 100 MB transfer) turns survival into waste.
- **Unique names** turn "enqueue" into "upsert": without one, every tap enqueues a twin. With one, the `ExistingWorkPolicy` answers what a repeat means.
- **Backoff** converts transient failure into progress; `EXPONENTIAL` with a sane initial delay is the default posture, mirroring the retry discipline of Pair 12 in the gallery ([../examples/coroutine-flow-gallery.md](../examples/coroutine-flow-gallery.md), Pair 5).
- **`setExpedited`** marks work that must start soon or be dropped (with an overflow policy); expedited work has quota, so it is for user-initiated moments, not batch sync.

The failure mode this section exists for: policy expressed in *code shape* (a retry loop in a coroutine) instead of *declaration* (backoff criteria). The coroutine's loop dies with the process; the declaration does not.

### 9.5 Observing work as flows

The screen that handed work off still wants to show progress -- by observing, never by holding:

```kotlin
// WHY: the UI subscribes to the system's own record of the work; death-safe and
// re-observable from any screen
val uploadProgress: Flow<List<WorkInfo>> = WorkManager.getInstance(context)
    .getWorkInfosForUniqueWorkFlow("receipt_upload_$expenseId")

// Map WorkInfo into UI state at the ViewModel boundary; RUNNING/RUNNING-with-progress
// drives the progress bar, SUCCEEDED clears it, FAILED enables a retry button
```

The observation is lifecycle-scoped like any other flow (R-AND-26's `repeatOnLifecycle` contract in View code, `collectAsStateWithLifecycle` in Compose); the work itself is not -- that asymmetry is the design.

### 9.6 The foreground boundary

Work that must be *visible* to survive (an ongoing upload the user watches, a navigation session) crosses into foreground-service territory, with WorkManager's `setForeground()` bridging a worker into an existing notification. The decision sits in section 10's tree: coroutines for visible-and-dies-with-screen, workers for must-finish, foreground service for must-finish-and-be-shown, and the boundaries between them are data handoffs. What is never correct is a screen's `viewModelScope` promising any of it.

## 10. The configuration-change decision tree

### 10.1 How to use the tree

The two questions that organize state placement are "what loss must this survive?" and "what does it cost to store?" The trees below walk both: the first places *state*, the second places *work*. Walk from the top; every leaf names the mechanism and the section that owns it.

### 10.2 Placing state

```text
Q1. Must it survive process death (kill while cached, restore on relaunch)?
    |
    +-- YES
    |     |
    |     +-- Is it user content the user would mourn losing (draft, note, big selection)?
    |     |       -> PERSISTENT tier: Room/DataStore, written as it changes (section 5.4)
    |     |          mirror only an id/flag into saved state (sections 4.2, 12.1)
    |     |
    |     +-- Is it identity (the id that names this screen)?
    |     |       -> SAVED tier: route args through SavedStateHandle (R-AND-09, section 8)
    |     |
    |     +-- Is it a small per-screen fact (tab, filter, capped selection)?
    |     |       -> SAVED tier: SavedStateHandle key (section 4.2), validated at restore
    |     |
    |     +-- Is it component-local UI shape (toggle, panel, page, scroll)?
    |     |       -> SAVED tier: rememberSaveable / built-in Savers (section 7)
    |
    +-- NO
          |
          +-- Must it survive configuration change (rotation, theme, locale)?
          |     |
          |     +-- Screen-scope data or facts?  -> ViewModel StateFlow (sections 6.1, 6.3)
          |     |                                  (+ WhileSubscribed upstream, depth ref 9)
          |     |
          |     +-- Component-transient but layout-independent?
          |     |       -> rememberSaveable anyway (cheap, and death is never scheduled)
          |
          +-- Dies with the composable that owns it (hover, focus, animation)
                -> remember {} + derivedStateOf where recomposition-heavy (LAW-10)
```

### 10.3 Placing work

```text
Q1. Must the work FINISH even if the process dies or the screen leaves?
    |
    +-- YES
    |     |
    |     +-- Must it also be visible/ongoing (the user watches it)?
    |     |       -> foreground service boundary; WorkManager setForeground() (section 9.6)
    |     |
    |     +-- Scheduled or constraint-gated (sync, backup, retryable upload)?
    |     |       -> WorkManager: unique name + constraints + backoff (sections 9.2-9.4)
    |     |
    |     +-- Chained steps that must land in order?
    |             -> WorkManager continuations: beginUniqueWork().then() (section 9.3)
    |
    +-- NO
          |
          +-- Streams to the UI while visible?
          |       -> viewModelScope + StateFlow, WhileSubscribed upstream (depth ref 9)
          |
          +-- One unit per user action (click)?
          |       -> a stored Job per action, single-flight guarded (gallery Pair 10)
          |
          +-- Fire-and-forget beyond the screen, within the process?
                  -> injected @ApplicationScope, failures observed (gallery Pair 1)
```

### 10.4 The tree in three worked cases

- **"Keep my filters open across rotation"**: state, no death requirement -> `rememberSaveable` (leaf Q1-NO / Q2-NO-ish). Cheap tier, correct tier.
- **"Restore which expense report was open after the app was killed"**: identity -> route args through the handle (Q1-YES / identity leaf), and the report *content* rehydrates from Room behind that id -- never the payload in the bundle.
- **"Upload receipts until they are all up"**: work, must finish -> WorkManager with unique names per receipt (Q1-YES / constraint-gated leaf); the UI observes via `getWorkInfosForUniqueWorkFlow` (9.5) and no coroutine holds the transfer.

## 11. State restoration testing patterns

### 11.1 The invariant under test

Every restoration test asserts one invariant: **a newly constructed owner, given the snapshot the system delivers, renders what the dying owner showed.** The invariant is tier-shaped (section 6.1), and so is the testing: each tier that owns state gets its own test at the cheapest level that can catch its failure. Testing the whole screen for every tier is the slow way to catch what a handle round trip catches in milliseconds.

| Tier that owns the state | Test | Tool | Catches |
|---|---|---|---|
| ViewModel (`SavedStateHandle`) | handle-to-handle round trip (11.2) | JVM, Robolectric for the Bundle edge | restore logic, consumption protocol, degradation defaults |
| Composition (`Saver`) | save/restore round trip (11.3) | pure JVM | save-time crash classes, stale-shape degradation |
| Screen (activity + composition) | recreation test (11.4) | instrumented or Robolectric | bundle plumbing into views and composition |
| Back stack (per-entry state) | per-entry independence (11.6) | JVM plus one instrumented smoke | cross-entry leaks, stack restore |
| Process | real kill and relaunch (11.5) | emulator in a CI lane | everything the cheaper tiers stubbed |

The cheap tiers run per PR; the process tier is release evidence -- the laws file's CI restore test (`../laws/android-architecture-laws.md` section 23.6) and the Architecture gate's LAW-04 item (`../checklists/android-gate-checklists.md`) cite its run. What the cheap tiers stub is exactly what they cannot see: binder serialization, snapshot timing, system relaunch. Section 11.5 exists to close that gap once per release instead of pretending it does not exist.

### 11.2 The handle-to-handle round trip

The workhorse pattern. Two constructions of the ViewModel with one snapshot between them stand in for "the process died": the first instance acts and writes, the test takes the snapshot the system would have carried out, and the second instance is constructed the way a fresh process would construct it -- handle refilled, nothing else warm.

```kotlin
class ReviewRestoreTest {

    private val drafts = FakeReviewDraftRepository()

    @Test
    fun `draft survives the handle round trip`() = runTest {
        // WHY: the test OWNS the handle reference, so it can take the snapshot
        // exactly where the system would: at kill time
        val dyingHandle = SavedStateHandle(mapOf("review_draft_id" to 41L))
        val dying = ReviewViewModel(drafts, dyingHandle)

        dying.onDraftChanged("half-typed review")     // the act worth surviving
        advanceUntilIdle()                            // the persist-ahead write lands (Pair 5.1)

        // WHY: one call -- the same bytes onSaveInstanceState would deliver. Bundle is
        // an Android type: run under Robolectric, or on the emulator lane (11.5)
        val snapshot = dyingHandle.savedStateProvider.saveState()
        assertTrue(snapshot.containsKey("review_draft_id"))

        // WHY: the second construction is how a fresh process builds the ViewModel:
        // handle refilled from the delivered bundle, nothing else warm
        val restored = ReviewViewModel(drafts, SavedStateHandle(snapshot))

        // WHY: assertions name OBSERVABLE state -- never instance identity (11.7)
        assertEquals("half-typed review", restored.draft.first())
    }

    @Test
    fun `consumed one-shot keys leave the snapshot`() {
        val handle = SavedStateHandle(mapOf("pending_receipt_id" to "r_9"))
        val vm = PaymentViewModel(handle)

        vm.onReceiptDismissed()                       // the 4.2 consumption protocol

        val snapshot = handle.savedStateProvider.saveState()
        assertFalse(snapshot.containsKey("pending_receipt_id"))
    }
}
```

Three properties make this test the backbone of section 13.6's evidence. It runs per PR, so a restore regression lands in the commit that caused it, not in a release-lane kill test a week later. It asserts through the public state surface, so restore logic can move internally without rewriting the test. And it pins the consumption protocol: a key removed before the snapshot does not come back after death, which is the property that keeps 4.6's receipt from replaying.

The pure-JVM shortcut, for modules that do not carry Robolectric: construct the second handle from the same key map (`SavedStateHandle(mapOf("review_draft_id" to 41L))`). That asserts the restore logic and nothing else -- it does not exercise serialization or the `savedStateProvider` edge, which is precisely what the Robolectric variant adds. Record which variant a module runs; the checklist item in 13.6 asks.

Edge cases: the snapshot freezes one moment, so choose a representative one -- mid-draft, post-selection -- rather than the empty default. Keys written after the snapshot are lost by construction; that is the mechanism working, not the test failing.

### 11.3 Saver round trips

A `Saver` is a pure function pair, so its test needs no framework at all: save under a permissive `SaverScope`, restore, assert. Two cases earn their keep -- the identity case and the stale-shape case:

```kotlin
class FilterSaverTest {

    @Test
    fun `save then restore is the identity`() {
        val spec = FilterSpec(minPrice = 25, sortOrder = SortOrder.OLDEST, onlyLocal = true)
        val saved = with(SaverScope { true }) { FilterSaver.save(spec) }
        assertEquals(spec, FilterSaver.restore(saved))
    }

    @Test
    fun `a renamed enum value degrades to the default instead of crashing`() {
        // WHY: a bundle from an older release can carry a name this build no longer knows
        val stale = mapOf(
            "minPrice" to 25,
            "sort" to "PRICE_ASC_PRE_RENAME",
            "local" to true,
        )
        val restored = FilterSaver.restore(stale)
        assertNotNull(restored)
        assertEquals(SortOrder.NEWEST, restored?.sortOrder)   // degrade, never throw (12.3)
        assertEquals(25, restored?.minPrice)                  // valid fields still come back
    }
}
```

The `SaverScope { true }` stand-in is honest here: it answers `canBeSaved` with true because every part the saver emits is a primitive the bundle accepts. If a saver starts emitting something the real registry would reject, the composition-tier crash (Pair 7.1's save-time failure) is caught by 11.4's recreation test instead -- which is why both tests exist.

### 11.4 Recreation tests at the screen tier

`ActivityScenario.recreate()` drives the configuration-change path end to end: the framework snapshots, destroys, rebuilds the views and the composition, and delivers a non-null bundle. It is the cheapest test that proves the whole plumbing chain -- composition saveable registry to instance state and back -- rather than one link of it.

```kotlin
@Test
fun `recreation keeps the draft and the tab`() {
    ActivityScenario.launch(ReviewActivity::class.java).use { scenario ->
        scenario.onActivity { activity ->
            activity.viewModel.onDraftChanged("half-typed review")
            activity.viewModel.onTabSelected(Tab.DOCUMENTS)
        }

        scenario.recreate()                    // snapshot, destroy, rebuild, redeliver

        scenario.onActivity { activity ->
            // the screen's ViewModel exposes draft and selectedTab as StateFlows
            assertEquals("half-typed review", activity.viewModel.draft.value)
            assertEquals(Tab.DOCUMENTS, activity.viewModel.selectedTab.value)
        }
    }
}
```

What recreate() proves and what it does not: it exercises the bundle plumbing and the saveable registry, but it is still a configuration change -- the ViewModelStore is retained, so the same ViewModel instance survives (section 5.5's distinction). A test that passes here and nowhere else can hide a handle that was never written. The tier split is the defense: 11.2 proves the handle contract, 11.4 proves the plumbing, and neither substitutes for the other. A Compose screen under `createAndroidComposeRule` runs the same `scenario.recreate()` call and re-asserts through semantics nodes instead of ViewModel fields.

### 11.5 The process tier: a real kill in CI

The cheaper tiers stub the system; this one does not. One emulator lane, run per release, closes the gap between "the round trips pass" and "death actually restores":

```text
# Debuggable build; drive a screen to a state worth losing:
#   type a draft, select tab 2, scroll the list. Then:
adb shell am kill com.example.shop
#   (kills the CACHED process only -- background the app with home first,
#    not swipe-away; task removal is a different loss event)
# Relaunch from the launcher or Recents; the system delivers the saved bundle.
# Assert on the running app: same screen, same draft, same tab, list near the
# same neighborhood. Record the run as LAW-04 evidence: the laws file section 23.6
# owns the CI lane, and the Architecture gate's restore item cites it.
```

| Technique | Simulates | Does not simulate | Use it for |
|---|---|---|---|
| `ActivityScenario.recreate()` | configuration change and bundle plumbing | process death; fresh ViewModel instances | per-PR screen tier (11.4) |
| Dev option "Don't keep activities" | activity teardown on leaving | process death; the process and statics live on | catching view-clock leaks |
| `adb shell am kill` | the cached-process kill | task removal; bundle timing under memory pressure | release evidence (11.5) |
| Swipe-away from Recents | task removal (3.2's fourth event) | restore -- there is nothing to restore | the persistent tier only |

The last row is the trap: a team that tests by swiping the app away and relaunching is testing that nothing came back -- which is correct behavior -- and concludes nothing more. The events worth testing are the ones with a guaranteed restore.

### 11.6 Per-entry restore at the stack tier

Navigation's restore promise is per entry (8.1): each back-stack entry owns its handle and its saveable scope. The unit shape pins the independence property with two handles and two ViewModels; the smoke shape proves the stack itself.

```kotlin
@Test
fun `two entries of the same destination keep their own tabs`() {
    val entryA = SavedStateHandle(mapOf("order_id" to 1L, "order_detail_tab" to "summary"))
    val entryB = SavedStateHandle(mapOf("order_id" to 2L, "order_detail_tab" to "documents"))

    val vmA = OrderDetailViewModel(entryA)
    val vmB = OrderDetailViewModel(entryB)

    assertEquals("summary", vmA.selectedTab.value)
    assertEquals("documents", vmB.selectedTab.value)    // the 8.1 property, pinned
}
```

The companion smoke is instrumented and cheap: navigate to detail A, then detail B (two entries of one destination), background the app, `am kill`, relaunch, and assert both entries exist in order with their own tabs rendered. It is the integration proof over the unit above, and it is the one place a `SaveableStateProvider` key regression (8.3) shows up as visibly swapped scroll positions.

### 11.7 What restoration tests must not assert

- **Instance identity.** Rotation keeps the ViewModel; death does not (5.5). An assertion either way couples the test to one loss event and breaks on the other. Assert observable state.
- **Callback order and timing.** `onSaveInstanceState` timing, snapshot windows, and `onDestroy` delivery are system details; tests that pin them flake against the platform's own scheduling. Testing-depth's virtual-time harness (`../references/testing-depth.md` section 2.4) is the tool for the timing that genuinely matters.
- **Bundle internals beyond the key contract.** Key names are the contract (4.8); sizes and serialization details belong to 11.5's release evidence, not to per-PR assertions.
- **Anything routed through statics.** Recreation keeps statics alive, so an assertion that passes because a singleton held the value proves nothing about death -- it is the false positive Pair 5.1 exists for.
- **UI text pinned node by node.** The restoration property is state survival, not wording; the brittle-text-node anti-pattern lives in testing-depth's gallery (its section 11.9).

Cross-references: `../references/testing-depth.md` sections 2.6 and 12 (the first handle-restore tests and the harness they run on); [../examples/coroutine-flow-gallery.md](../examples/coroutine-flow-gallery.md) Pair 22 (the saved-state round trip with coroutines -- this section is its machinery); `../laws/android-architecture-laws.md` sections 20.4 and 23.6 (LAW-04 verification and the CI lane); R-AND-09; section 13.6 assembles these into gate evidence.

## 12. Good/bad pair gallery

Sections 4-9 carried eight pairs in the context that motivated them; this gallery adds the six that cut across mechanisms -- each broken version compiles, passes a rotation demo, and fails on one specific loss event or restore property. Numbering continues the file's convention (the pairs are cited as 12.n from earlier sections; Pair 12.1 was promised by 3.2 and 5.3). Each pair names the events it fails under, so the section 10 trees can route a requirement straight to it.

| Pair | The broken version fails under | Builds on |
|---|---|---|
| 12.1 The end-to-end draft | back-out -- and everything else, correctly | 3.2, 5.1, 5.4 |
| 12.2 The bundle that grew | the snapshot itself -- a crash displaced to another screen | 4.3, 6.1 |
| 12.3 The stale restore | a bundle saved by an older release | 4.8, 7.3 |
| 12.4 The export button's twins | every tap -- and the overcorrection kills live work | 9.2-9.4 |
| 12.5 The always-on collector | the STOPPED window the composition ignores | 2.2, 2.3 |
| 12.6 The activity that owns the screen | every event, half-heartedly | 5.5, 12.2 |

### 12.1 Pair 12.1: the end-to-end draft

Scenario: a product-review screen. The user types for minutes. Product rule: the draft survives everything short of submit or explicit discard -- rotation, a background kill, and backing out to check the order. Pair 5.1 fixed the restore half (id in the handle, body in Room); this pair assembles the whole pattern: the write path from the UI, the back-out contract, and the deletion on submit.

Broken:

```kotlin
class ReviewViewModel(
    private val savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // PROBLEM: the draft body lives ONLY in the handle
    val draft: StateFlow<String> =
        savedStateHandle.getStateFlow(KEY_DRAFT, "")

    fun onDraftChanged(text: String) {
        savedStateHandle[KEY_DRAFT] = text
    }

    private companion object {
        const val KEY_DRAFT = "review_draft"
    }
}
```

Why it breaks: rotation and process death restore the draft -- the handle's promise is real -- so the demo passes and the bug ships. The event that kills it is back-out: `popBackStack` destroys the entry, and the entry's handle dies with it (3.2's second loss event, the one teams forget). The user taps back "just to check the order", returns, and the draft is gone. The mourning question (3.3, question 4) puts user-authored text in the persistent tier; there is also a size shadow, because a long review rides every bundle snapshot.

Corrected:

```kotlin
interface ReviewDraftRepository {
    suspend fun newDraft(): Long
    suspend fun draftBody(id: Long): String
    suspend fun upsertBody(id: Long, body: String)
    suspend fun deleteDraft(id: Long)          // on submit or explicit discard
}

class ReviewViewModel(
    private val drafts: ReviewDraftRepository,
    private val savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // WHY: the handle carries the ID; the body rehydrates from Room on every
    // construction -- fresh entry, rotation, death, and back-out alike
    val draft: StateFlow<String> =
        savedStateHandle.getStateFlow(KEY_DRAFT_ID, NO_DRAFT)
            .mapLatest { id -> if (id == NO_DRAFT) "" else drafts.draftBody(id) }
            .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), "")

    fun onDraftChanged(text: String) {
        viewModelScope.launch {
            val id = savedStateHandle[KEY_DRAFT_ID] ?: drafts.newDraft().also {
                savedStateHandle[KEY_DRAFT_ID] = it
            }
            drafts.upsertBody(id, text)         // WHY: written as it changes (5.4 persist-ahead)
        }
    }

    fun onDiscardRequested() {
        viewModelScope.launch {
            savedStateHandle[KEY_DRAFT_ID]?.let { drafts.deleteDraft(it) }
            savedStateHandle.remove<String>(KEY_DRAFT_ID)   // nothing replays (4.2's protocol)
        }
    }

    fun onSubmit() {
        viewModelScope.launch {
            savedStateHandle[KEY_DRAFT_ID]?.let { drafts.deleteDraft(it) }
            savedStateHandle.remove<String>(KEY_DRAFT_ID)
            // the submission itself is must-finish work -> section 9's patterns
        }
    }

    private companion object {
        const val KEY_DRAFT_ID = "review_draft_id"
        const val NO_DRAFT = ""
    }
}

@Composable
fun ReviewRoute(
    viewModel: ReviewViewModel,
    onBack: () -> Unit,                        // the route layer's navigation callback
) {
    val draft by viewModel.draft.collectAsStateWithLifecycle()
    var confirmDiscard by rememberSaveable { mutableStateOf(false) }

    // WHY: back-out with a draft asks first -- "keep editing" stays (the Room row
    // already holds the text), "discard" deletes the row and removes the key.
    // Neither path relies on a callback that process death skips.
    BackHandler(enabled = draft.isNotBlank()) { confirmDiscard = true }

    if (confirmDiscard) {
        DiscardDraftDialog(                    // shaped by android-compose-ui-states.md
            onKeep = { confirmDiscard = false },
            onDiscard = {
                viewModel.onDiscardRequested()
                onBack()
            },
        )
    }

    ReviewScreen(
        draft = draft,
        onDraftChanged = viewModel::onDraftChanged,
        onSubmit = viewModel::onSubmit,
    )
}
```

Why the fix holds: walk the four loss events. Rotation: the handle refills the id, Room rehydrates the body. Death: same path. Back-out: the Room row persists, so a return finds the draft through the drafts list of this parent entity; the handle key dying is irrelevant. Task removal: the row persists too. The write path is the change handler, never a lifecycle callback, because there is no reliable "before death" hook (5.4). Submit or discard deletes the row and removes the key, so nothing replays after the draft is done.

Edge cases: per-keystroke Room upserts are fine at draft sizes; if profiling ever says otherwise, debounce through `snapshotFlow` -- but never move the write to `onStop`, which is a courtesy, not a design. The handle holds only the id either way, so draft length stopped being a bundle question. Multi-draft screens key rows by parent entity and let the list screen own the query.

Cross-references: 3.2, 3.3, 5.1, 5.4; R-AND-07; LAW-04; `android-compose-ui-states.md` (the unsaved-changes interception this pair's `BackHandler` serves); `../faq/android-faq.md` Q102.

### 12.2 Pair 12.2: the bundle that grew

Scenario: a search screen caches its results "so restore is instant". The result page is a list of parcelable summaries, and the handle holds the latest page.

Broken:

```kotlin
class SearchViewModel(
    private val search: SearchRepository,
    private val savedStateHandle: SavedStateHandle,
) : ViewModel() {

    val results: StateFlow<List<OrderSummary>> =
        savedStateHandle.getStateFlow(KEY_RESULTS, emptyList())

    fun onQueryEntered(query: String) {
        viewModelScope.launch {
            val page = search.query(query)
            // PROBLEM: a page of parcelables rides the bundle on every snapshot
            savedStateHandle[KEY_RESULTS] = page
        }
    }

    private companion object {
        const val KEY_RESULTS = "search_results"
    }
}
```

Why it breaks: the handle's ceiling is the binder transaction buffer (4.3), and the failure is both deferred and displaced. Deferred: a few rows fit, so every manual test passes. Displaced: the buffer is shared per snapshot transaction across everything being saved, so the logcat warnings ("excessive data") appear on screens nobody changed, and the `TransactionTooLargeException` stack can land in a different activity's `onSaveInstanceState`. Production with a fat result page crashes on a screen the last commit did not touch -- the classic unattributable restore crash.

Corrected:

```kotlin
class SearchViewModel(
    private val search: SearchRepository,
    private val savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // WHY: only the query rides the handle; the page rehydrates from the
    // repository on every construction, warm or cold
    val results: StateFlow<List<OrderSummary>> =
        savedStateHandle.getStateFlow(KEY_QUERY, "")
            .mapLatest { q -> if (q.isBlank()) emptyList() else search.query(q) }
            .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())

    fun onQueryEntered(query: String) {
        savedStateHandle[KEY_QUERY] = query
    }

    private companion object {
        const val KEY_QUERY = "search_query"
    }
}
```

Why the fix holds: the restore cost is one query keyed by the persisted string; the bundle holds one short value; the crash class disappears because nothing payload-shaped ever serializes. "Restore is instant" was already provided by the repository's cache -- R-AND-07's source of truth -- so the bundle was competing with the mechanism built for the job.

Edge cases: the same rule caps selection sets (6.1): store a filter expression or a capped id list, never the full set. The displaced crash is reviewable: grep device logs for the "excessive" saved-state warning in CI runs -- it is the smoke before the fire. If restore latency ever genuinely matters, the fix is a warmer repository cache, not a bigger bundle.

Cross-references: 4.3, 6.1; R-AND-07; LAW-04; `../faq/android-faq.md` Q102 and Q131; Pair 12.3 (validating what does ride the bundle).

### 12.3 Pair 12.3: the stale restore

Scenario: release 1 saves the detail screen's selected tab as an index into its tab list. Release 2 removes a tab. Users who update the app while the old process sits cached in memory relaunch into release 2 with release 1's bundle.

Broken:

```kotlin
private val TABS = listOf(Tab.SUMMARY, Tab.DOCUMENTS, Tab.HISTORY)

val selectedTab: StateFlow<Tab> =
    savedStateHandle.getStateFlow(KEY_TAB_INDEX, 0)
        .map { index -> TABS[index] }        // PROBLEM: a stale bundle crashes or mislands here

fun onTabSelected(tab: Tab) {
    savedStateHandle[KEY_TAB_INDEX] = TABS.indexOf(tab)   // PROBLEM: index, not identity
}
```

Why it breaks: saved state outlives the process and can outlive the release. Index 2 against a two-tab list is an `IndexOutOfBoundsException` on cold start -- a crash whose stack points at a line that has never run in this version. The quieter variant is worse: a benign reorder restores the user onto the *wrong* tab, and the bug report says "opened on the wrong screen" (the FAQ's Q126). The same trap fires for enum ordinals -- 4.8's validation rule and 7.1's name-not-ordinal rule both exist because of it.

Corrected:

```kotlin
private val TABS = listOf(Tab.SUMMARY, Tab.DOCUMENTS, Tab.HISTORY)

val selectedTab: StateFlow<Tab> =
    savedStateHandle.getStateFlow(KEY_TAB, Tab.SUMMARY.name)
        .map { name ->
            // WHY: validate and degrade -- a stale or unknown value falls back,
            // it never throws and never lands on a silently wrong screen
            TABS.firstOrNull { it.name == name } ?: Tab.SUMMARY
        }

fun onTabSelected(tab: Tab) {
    savedStateHandle[KEY_TAB] = tab.name      // WHY: the name, not the ordinal (7.1 rule 2)
}
```

Why the fix holds: names are stable across reorders and readable in diagnostics; validation bounds the restore to the tab list this build actually ships; degradation is a product-visible default instead of a crash. The stale-bundle path is pinned as a test -- 11.3's second case is exactly this property for a Saver, and the handle variant belongs in the same module's 11.2 suite.

Edge cases: capped selections validate length and membership (an id that no longer exists degrades to the default, not to a half-rendered screen). A release that deliberately migrates a stored shape (renaming a key) must read the old key once, write the new one, and remove the old -- the handle has no migration framework, only this discipline.

Cross-references: 4.8, 7.1, 7.3; `../faq/android-faq.md` Q126; section 11.3 (the stale-shape test).

### 12.4 Pair 12.4: the export button's twins

Scenario: an "export report" action enqueues an export worker. The first version enqueues bare; the first "fix" overcorrects with `REPLACE`.

Broken:

```kotlin
fun onExportTapped() {
    val request = OneTimeWorkRequestBuilder<ReportExportWorker>()
        .setInputData(workDataOf(ReportExportWorker.KEY_REPORT_ID to reportId))
        .build()

    // PROBLEM: no unique name -- every tap enqueues an independent twin
    WorkManager.getInstance(context).enqueue(request)
}
```

Why it breaks: five taps are five workers -- five exports of one report, five emails, five notifications, and battery and quota spent on duplicates. The natural overcorrection swaps one bug for another:

```kotlin
// PROBLEM: REPLACE cancels the RUNNING export when the user taps again mid-run
WorkManager.getInstance(context).enqueueUniqueWork(
    "report_export",
    ExistingWorkPolicy.REPLACE,
    request,
)
```

Why it breaks: `REPLACE` keeps the name unique but interprets a second enqueue as "kill whatever holds the name and start over" -- the user's in-flight export dies at 90 percent, which they will report as "the export button cancels itself".

Corrected:

```kotlin
fun onExportTapped() {
    val request = OneTimeWorkRequestBuilder<ReportExportWorker>()
        .setInputData(workDataOf(
            ReportExportWorker.KEY_REPORT_ID to reportId,
            ReportExportWorker.KEY_IDEMPOTENCY_KEY to idempotencyKeyFor(reportId),  // R-AND-42
        ))
        .build()

    WorkManager.getInstance(context).enqueueUniqueWork(
        "report_export_$reportId",             // WHY: unique per logical unit, not global
        ExistingWorkPolicy.KEEP,               // WHY: already scheduled or running? do nothing
        request,
    )
}
```

Why the fix holds: `KEEP` makes the tap idempotent -- one export per report no matter how many taps -- while the per-report name still lets distinct reports export in parallel. The idempotency key protects the path survival guarantees: a death-and-retry re-run may repeat the server call, and the server must be able to collapse it. `REPLACE` remains the correct choice where the product meaning really is "replace the pending unit" -- 9.2's re-picked receipt upload -- and `APPEND` variants fit additive batches (9.3).

Edge cases: the screen should render "already exporting" from the observed `WorkInfo` (9.5) instead of disabling the button silently; a finished-but-uninspected export is found via `getWorkInfosForUniqueWork` when the screen needs the last result. Chain heads get unique names for the same reason (9.3) -- without one, each trigger builds a rival chain.

Cross-references: 9.2, 9.3, 9.4, 9.5; R-AND-42; `../faq/android-faq.md` Q98 and Q129.

### 12.5 Pair 12.5: the always-on collector

Scenario: an order detail screen observes a live status flow; when the status flips to "ready", the screen shows a snackbar and marks the event observed.

Broken:

```kotlin
@Composable
fun OrderDetailRoute(viewModel: OrderDetailViewModel) {
    // PROBLEM: collection runs whenever the composition exists -- including while
    // the owner is STOPPED (app backgrounded, another screen over this one)
    val state by viewModel.uiState.collectAsState()

    LaunchedEffect(state.ready) {
        if (state.ready) {
            // PROBLEM: fires while the screen is invisible -- the snackbar event is
            // consumed by nobody, or queues until the user happens to return
            viewModel.onReadyObserved()
        }
    }

    OrderDetailScreen(state)
}
```

Why it breaks: `collectAsState` is tied to the composition, not to the owner's clock (2.3): a backgrounded-but-alive app keeps composing nothing but keeps collecting everything. Side effects fire off-screen and are consumed by nobody; per-update work runs while nobody watches; and the user-visible symptom is "the snackbar never appeared" -- the event was spent while the screen was dark. The View-side twin of this bug is the fragment collector bound to the wrong clock (2.2); the Compose-side fix is one call.

Corrected:

```kotlin
@Composable
fun OrderDetailRoute(viewModel: OrderDetailViewModel) {
    // WHY: collection follows the owner's clock -- starts on STARTED, stops on
    // STOPPED, resumes on return with the latest value (StateFlow's replay)
    val state by viewModel.uiState.collectAsStateWithLifecycle()

    // WHY: the "show once" protocol rides state the ViewModel owns (4.2's shape),
    // and the screen consumes it only while someone can see it
    LaunchedEffect(state.ready) {
        if (state.ready) {
            showReadySnackbar()
            viewModel.onReadyObserved()
        }
    }

    OrderDetailScreen(state)
}
```

Why the fix holds: the collection boundary now matches the visibility boundary, which is the whole content of R-AND-12 in Compose: UI-visible work happens only while the UI is visible, events are consumed by someone, and on return the `StateFlow` replays its current value so no update is "missed" -- resumption reads the truth, it does not replay history.

Edge cases: values that must update while backgrounded (a progress bar mirrored into a notification) are observed by the component that owns the notification, not by the composition. A flow that must keep producing while backgrounded for non-UI reasons is an app-scoped concern with its own scope -- not a reason to make the screen's collector always-on. `collectAsStateWithLifecycle` costs one import and nothing at runtime; there is no performance argument for the plain variant on ViewModel state.

Cross-references: R-AND-12, R-AND-26; 2.2, 2.3, 6.5; [coroutines-and-flow-depth.md](coroutines-and-flow-depth.md) section 21 (migration notes) and Pair 21 in the gallery; `../faq/android-faq.md` Q18 and Q33.

### 12.6 Pair 12.6: the activity that owns the screen

Scenario: a checkout screen written before ViewModels were trusted. The activity holds the state in fields, rebuilds them from the bundle in `onCreate`, writes them back in `onSaveInstanceState`, and feeds them to the composition through callbacks.

Broken:

```kotlin
class CheckoutActivity : AppCompatActivity() {
    // PROBLEM: screen state lives on the activity -- an undocumented fourth tier
    // that dies on process death and duplicates itself in every callback
    private var items: List<CartItem> = emptyList()
    private var shipping = Shipping.STANDARD

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (savedInstanceState != null) {
            items = savedInstanceState.getParcelableArrayList(KEY_ITEMS) ?: emptyList()
            shipping = savedInstanceState.getSerializable(KEY_SHIPPING) as Shipping
        }
        setContent {
            // PROBLEM: the composition reads FIELDS -- a snapshot at composition
            // time, not state; later updates are invisible
            CheckoutScreen(items = items, onShipping = { shipping = it })
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        // PROBLEM: the payload rides the bundle too (Pair 12.2's crash, relocated)
        outState.putParcelableArrayList(KEY_ITEMS, ArrayList(items))
        outState.putSerializable(KEY_SHIPPING, shipping)
    }

    private companion object {
        const val KEY_ITEMS = "checkout_items"
        const val KEY_SHIPPING = "checkout_shipping"
    }
}
```

Why it breaks: the activity reinvents the ViewModel tier badly. There are two sources of truth (the fields and the bundle copies) with no writer discipline between them; restore logic is coupled to one entry point, so a deep link must duplicate the whole dance; the payload half re-introduces 12.2's size crash; and the composition renders a field snapshot that silently goes stale after the first update. Rotation appears to work -- the fields are rebuilt from the bundle the activity itself wrote -- which is exactly why the pattern survives code review.

Corrected:

```kotlin
class CheckoutViewModel(
    private val cart: CartRepository,
    private val savedStateHandle: SavedStateHandle,
) : ViewModel() {

    // WHY: one source of truth, restored by construction -- the handle refills the
    // choice, Room refills the items, the flow keeps every recreation current
    val uiState: StateFlow<CheckoutUiState> =
        savedStateHandle.getStateFlow(KEY_SHIPPING, Shipping.STANDARD.name)
            .mapLatest { name ->
                val shipping = Shipping.entries.firstOrNull { it.name == name }
                    ?: Shipping.STANDARD          // the 12.3 degradation
                CheckoutUiState.Ready(cart.items(), shipping)
            }
            .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), CheckoutUiState.Loading)

    fun onShippingSelected(shipping: Shipping) {
        savedStateHandle[KEY_SHIPPING] = shipping.name
    }

    private companion object {
        const val KEY_SHIPPING = "checkout_shipping"
    }
}

class CheckoutActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            // WHY: the activity hosts composition and owns nothing else; the
            // ViewModel carries the state, the handle carries the restore point
            val viewModel: CheckoutViewModel by viewModels()
            val state by viewModel.uiState.collectAsStateWithLifecycle()
            CheckoutScreen(state = state, onShipping = viewModel::onShippingSelected)
        }
    }
}
```

Why the fix holds: one restore story serves fresh entry, rotation, death, and deep link; the bundle holds one validated enum name instead of a payload; the composition reads a flow and can never go stale; and `onSaveInstanceState` is gone from the codebase rather than half-right in it. The activity returns to what the framework meant it to be: a host.

Edge cases: an activity-scoped ViewModel is legitimate for app-shell state -- the shell's selected tab, the session -- obtained with `by viewModels()` at the activity and shared down. The ban is on activity-owned *screen* state, not on an activity-scoped owner. Framework-managed bundle reads (a permission dialog's own bookkeeping) stay framework business; the rule is about the screen's data, not about `super.onCreate(savedInstanceState)`.

Cross-references: R-AND-11, R-AND-14; 5.5; Pairs 12.2, 12.3; `../examples/annotated-kotlin-examples.md` topic 1 (UiState ownership in full).

## 13. Verification checklist

This section turns the file into gate evidence. Each item is a checkable statement about code that exists -- answer yes, no, or N-A with a reason, following the mark conventions of the gate pack (`../checklists/android-gate-checklists.md` section 1). A NO is a review finding, and the citation in the item is the section to open first. Run the placement and discipline groups per changed screen; run the evidence group per module per release.

### 13.1 State placement

- [ ] Every piece of screen state has a tier decision traceable to the five placement questions (3.3), and the decision names the loss events it survives (3.2). (LAW-04)
- [ ] Screen identity arrives through route arguments into `SavedStateHandle`; no statics, no companion bridges, no intent extras read outside the entry. (R-AND-09, R-AND-10; Pair 4.1)
- [ ] Payload-shaped state rehydrates from the repository behind an id; bundles hold ids, flags, enum names, and capped selections only. (R-AND-07; 4.3; Pairs 12.2, 12.3)
- [ ] Mourning-worthy drafts and selections are written to the persistent tier as they change -- not on pause, not on finish. (LAW-04; Pairs 5.1, 12.1)
- [ ] Screen-scope facts (tab, sort, filter) live in handle keys; component-transient values stay composition-local or in `rememberSaveable`. (6.1, 6.3)
- [ ] No layout knowledge is hoisted into a ViewModel (scroll offsets, per-row expansion) unless the screen contract demands it, with the exception commented. (R-AND-14; LAW-10)
- [ ] User-set component state (panel toggles, pager page) uses `rememberSaveable` or built-in Savers -- not plain `remember`, not the ViewModel. (6.2, 7.1; `../faq/android-faq.md` Q12)
- [ ] One-shot events that must not replay ride a replay-0 flow or channel; one-shot events that must survive death ride the handle's state-and-consume protocol -- never a boolean flag in UiState. (R-AND-04; Pairs 4.2, 6.1's emphasis)

### 13.2 SavedStateHandle discipline

- [ ] Every key is a named constant in a screen-prefixed companion block; no string literals at call sites. (4.8)
- [ ] Restored values are validated: bounds-checked indexes, enum names resolved through a whitelist, stale or unknown values degrading to defaults. (4.8; Pair 12.3)
- [ ] Consumed keys are removed; nothing obsolete stays in the snapshot. (4.2, 4.8)
- [ ] High-frequency values do not write the handle per frame; live copies stay in a plain `StateFlow` and checkpoint at milestones. (4.5)
- [ ] `savedStateProvider` users re-register when the owning object is recreated. (4.7)
- [ ] No secrets, tokens, or credentials enter the handle or any saveable state. (R-AND-40; 7.6)

### 13.3 rememberSaveable discipline

- [ ] Values are bundle-storable or carry an explicit Saver; no data class rides the autosaver hoping to be parcelable. (7.2; Pair 7.1)
- [ ] Growable shapes use `mapSaver`; `listSaver` is confined to fixed two-field records whose field order is frozen. (7.4)
- [ ] Parallel instances of one composable carry stable keys or a `SaveableStateHolder` scope. (7.5; R-AND-16)
- [ ] Navigation destinations scope saveable state through the NavHost and holder machinery; no two destinations can trade slots. (8.3)
- [ ] Nothing whose loss the user would mourn across back-out lives only in saveable state. (3.2, 7.6; Pair 12.1)

### 13.4 Collection and effect clocks

- [ ] View code collects under `viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED)`; no fragment-clock collectors, no `launchWhenStarted`. (R-AND-26; 2.2)
- [ ] Compose collects ViewModel state with `collectAsStateWithLifecycle()`; plain `collectAsState` appears nowhere on a screen whose state drives side effects. (R-AND-12; Pair 12.5; `../faq/android-faq.md` Q18)
- [ ] UI streams use `stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), ...)` or carry a recorded exception comment. (R-AND-31)
- [ ] Restore rehydration calls suspend repository APIs; blocking legacy reads (SharedPreferences, synchronous DAOs) are wrapped on an IO dispatcher, never called on main during construction. (R-AND-32; `../faq/android-faq.md` Q31)
- [ ] Keyed effects handle their own restart; state owned across a key change lives in the ViewModel or a saveable, not in a local `var`. (2.3, 6.5; examples topic 4)
- [ ] `onDestroy` is treated as a hint: cleanup that must happen lives in scopes and owners the system clears. (2.1; LAW-05)

### 13.5 Navigation, back stack, and work

- [ ] Per-entry state goes through the entry's own handle; no cross-entry globals, no shared "current tab" slots. (R-AND-10; Pair 8.1)
- [ ] `popBackStack` is treated as final: anything the user must see after popping lives one level up or in the persistent tier. (8.1, 3.2)
- [ ] Bottom tabs save ids (validated at restore) and use `saveState`/`restoreState` on `popUpTo`; pagers save position through their own support. (8.4; Pair 12.3)
- [ ] Work whose completion must survive the process runs in WorkManager with a unique name, constraints, and backoff; no coroutine in any scope promises survival. (9.1-9.4; LAW-07)
- [ ] `ExistingWorkPolicy` matches the product meaning of a second enqueue; re-runnable mutations carry idempotency keys. (R-AND-42; Pairs 9.1, 12.4)
- [ ] Work progress is observed as flows, never held as live references. (9.5)
- [ ] `android:configChanges` is absent unless audited entry by entry and justified in the manifest comment. (LAW-06; section 10)
- [ ] Deep links validate arguments before navigation and fail construction loudly on a malformed route. (R-AND-22; 8.5; Pair 4.1)

### 13.6 Test evidence

- [ ] Each ViewModel with restore keys has a handle-to-handle round trip; consumed keys are asserted absent from the snapshot. (11.2; `../references/testing-depth.md` section 2.6)
- [ ] Each Saver has a save/restore identity test and a stale-shape degradation test. (11.3)
- [ ] Top screens have a recreation test; the release evidence includes one real `am kill` run per the CI lane. (11.4, 11.5; `../laws/android-architecture-laws.md` section 23.6)
- [ ] Per-entry independence is pinned by a two-handle test plus one instrumented stack smoke. (11.6)
- [ ] No restoration test asserts instance identity, callback order, or anything routed through statics. (11.7)
- [ ] A stale-bundle case (keys or names from an older release) restores by degrading, pinned as a test. (11.3, Pair 12.3)

### 13.7 Decision tables for review

The trees in section 10 route a requirement to a mechanism; these tables are the same decisions compressed for review speed. They add no rules -- every row cites the section that owns the reasoning.

**Table 13-1: the requirement says ... so ship this.**

| The requirement says | Ship | Owned by |
|---|---|---|
| "Remember which tab was open" | handle key via `getStateFlow`, name-validated | 4.2, 12.3 |
| "Keep the filters panel open across rotation" | `rememberSaveable` boolean | 7.1 |
| "Keep the list where I left it" | `rememberLazyListState()` -- it already saves | 6.1 |
| "Never lose my review draft" | Room write-through, handle id, back interception | 12.1 |
| "Show the receipt exactly once, even after death" | handle state with a remove-on-acknowledge protocol | 4.2 |
| "The upload must finish even if the user leaves" | WorkManager: unique name, constraints, backoff | 9.2 |
| "Sync nightly on wifi" | periodic request plus constraints; no screen scopes it | 9.4 |
| "The deep link lands on the same order" | route args through the handle; validate first | 8.5, 4.1 |
| "Two open details must not share a tab" | per-entry handles only; no globals | 8.1 |
| "Restore the big selection" | capped ids or a filter expression; overflow to Room | 6.1, 12.2 |
| "Snack me when refresh finishes" | replay-0 SharedFlow or channel -- not the handle | 6.1, 4.2 |
| "Hover, focus, ripple" | `remember {}` -- nobody mourns them | 6.1 |

**Table 13-2: choosing `ExistingWorkPolicy`.**

| The second enqueue means | Policy | Watch for |
|---|---|---|
| "Already scheduled? do nothing" (the idempotent default) | `KEEP` | the finished record is found via `WorkInfo`, not a second run |
| "Re-pick the file / replace the pending unit" | `REPLACE` | it cancels a RUNNING worker -- wrong for in-flight transfers |
| "Queue this after the running one" (additive batch) | `APPEND` | the chain grows per tap; guard the trigger |
| "Additive batch, but a failed chain may be replaced" | `APPEND_OR_REPLACE` | replaces a failed chain silently |
| Nothing -- it was a double-click | fix the trigger; `KEEP` covers the race | the real fix is upstream debounce |

**Table 13-3: review finding, the rule it breaks, the section that fixes it.**

| Review finding | Rule | Fix section |
|---|---|---|
| Route id parked in a companion object | R-AND-09, R-AND-10 | 4.1 (Pair 4.1) |
| Result page stored in the handle | R-AND-07 | 12.2 |
| Tab restored by index or ordinal | 4.8 | 12.3 |
| User-set toggle in plain `remember` | 7.1 | 6.2 |
| `collectAsState()` on side-effecting state | R-AND-12 | 12.5 |
| `enqueue()` per tap, no unique name | R-AND-42, 9.3 | 12.4 |
| Handle written per scroll frame | 4.5 | 4.5 |
| Global "current tab" shared across entries | R-AND-10 | 8.1 |
| Screen state in activity fields plus hand-rolled parceling | R-AND-11, R-AND-14 | 12.6 |
| `configChanges` added to dodge a rotate bug | LAW-06 | 10 |
| Draft persisted only in the handle | 3.2, R-AND-07 | 12.1 |
| Dialog or panel state lost on rotation | LAW-04, LAW-06 | 6.2 |

A finding that fits no row is either new (add the row and the pair that justifies it) or not a violation (say so in review, explicitly). The tables are aids to consistency, not a substitute for the sections' reasoning.

## 14. Cross-references and snippet index

This section is the file's outward face: where a reader leaves to, which snippet carries which shape, and how the file plugs into laws, rules, gates, and workflows. It adds no new mechanisms; every row points back into sections 1-13.

### 14.1 The handoffs

| If you came here for | And now need | Go to |
|---|---|---|
| Where state lives (sections 3-8) | How the flows that carry it behave under sharing, retry, and cancellation | [coroutines-and-flow-depth.md](coroutines-and-flow-depth.md) sections 9, 12, 21 |
| The restore contract (sections 4-5, 11) | The full test architecture around it: pyramid, fakes, harness, CI lanes | [testing-depth.md](testing-depth.md) sections 2, 9 |
| What survives each loss event (this file) | What the screen should show in each state, and how interception dialogs are shaped | [android-compose-ui-states.md](android-compose-ui-states.md) |
| The patterns (sections 4-9, 12) | Six-part worked walkthroughs of the biggest ones | `../examples/annotated-kotlin-examples.md` topics 1, 2, 4, 5, 10 |
| The decision (section 10) | The concurrency half of the same decision style | [coroutines-and-flow-depth.md](coroutines-and-flow-depth.md) section 15 |
| A pair here | The same contrast as a runnable gallery entry | [../examples/coroutine-flow-gallery.md](../examples/coroutine-flow-gallery.md) Pairs 21-22 |
| The checklist (section 13) | The gates it feeds and the evidence bundle format | `../checklists/android-gate-checklists.md` sections 1, 3, 5, 8 |
| The run book (11.5) | The workflow step it belongs to | `../workflows/android-feature-workflows.md` (new-screen restore verification, background work) |

### 14.2 Snippet index by section

Every fenced block in the file, with the shape it contributes:

| Section | Snippet | Reuse as |
|---|---|---|
| 2.2 | fragment collector bound to `viewLifecycleOwner` | the View-side collection shape |
| 4.2 | handle read/write contract in a ViewModel | every handle-backed screen fact |
| 4.4 (Pair 4.1) | corrected: identity from the handle | route-argument plumbing |
| 4.5 | checkpointed progress beside a live flow | high-frequency values near the handle |
| 4.6 (Pair 4.2) | corrected: state plus consume protocol | one-shot events that must survive death |
| 5.3 (Pair 5.1) | corrected: id in handle, body in Room | persist-ahead rehydration |
| 5.4 | the recompute `init` | the default load path |
| 6.3 (Pair 6.1) | corrected: ViewModel/screen split | the hoisting boundary |
| 6.4 (Pair 6.2) | corrected: `rememberSaveable` toggle | component-transient survival |
| 7.3 (Pair 7.1) | `FilterSaver` via `mapSaver` | Savers for non-storable types |
| 7.4 | `mapSaver` versus `listSaver` | the choice and its positional hazard |
| 7.5 | keyed saveable and `SaveableStateHolder` | parallel instances and destinations |
| 8.3 | `NavHost` with per-entry providers | custom pane hosts |
| 9.2 (Pair 9.1) | enqueued unique worker plus `CoroutineWorker` | must-finish work |
| 9.3 | continuation chain | ordered dependent work |
| 9.5 | `getWorkInfosForUniqueWorkFlow` | observing work as flows |
| 10.2 | state-placement tree | requirement routing |
| 10.3 | work-placement tree | requirement routing |
| 11.2 | handle-to-handle round trip | ViewModel restore evidence |
| 11.3 | Saver identity and stale-shape tests | composition restore evidence |
| 11.4 | `ActivityScenario.recreate()` | screen-tier plumbing evidence |
| 11.5 | `am kill` run book | process-tier release evidence |
| 11.6 | two-handle independence test | the per-entry property |
| 12.1 | the end-to-end draft | persist-ahead with back interception |
| 12.2 | corrected: query in handle, page rehydrated | the small-bundle discipline |
| 12.3 | corrected: name-validated restore | stale-bundle degradation |
| 12.4 | corrected: unique name, `KEEP`, idempotency key | idempotent background work |
| 12.5 | corrected: `collectAsStateWithLifecycle` | lifecycle-aligned collection |
| 12.6 | corrected: ViewModel-owned checkout | activity as host, not state owner |

### 14.3 Snippet index by task

The inverse lookup: start from the thing you are about to write.

| The task | Start from |
|---|---|
| Bind a collector to the screen's visibility | 2.2, 12.5 |
| Route an argument into a screen | 4.1 |
| Expose a restore-relevant screen fact | 4.2 |
| Keep a high-frequency value out of the bundle | 4.5 |
| Make a one-shot event death-proof and consume-once | 4.2 |
| Rehydrate content behind an id | 5.1, 12.1 |
| Split a screen's state across the hoisting boundary | 6.3 |
| Save a component toggle | 6.4 |
| Save a value the autosaver rejects | 7.3 |
| Pick between `mapSaver` and `listSaver` | 7.4 |
| Keep parallel instances' saveable state apart | 7.5 |
| Host swappable destinations or panes | 8.3 |
| Save and restore bottom tabs | 8.4 |
| Hand off must-finish work | 9.2 |
| Chain dependent workers | 9.3 |
| Observe WorkManager progress from a screen | 9.5 |
| Route a requirement to a mechanism | 10.2, 10.3, 13.7 |
| Test a handle's restore | 11.2 |
| Test a Saver | 11.3 |
| Test recreation plumbing | 11.4 |
| Test per-entry independence | 11.6 |
| Persist a draft end to end | 12.1 |
| Validate a restored value | 12.3 |
| Choose an `ExistingWorkPolicy` | 12.4, 13.7 |
| Fix an activity-owned screen | 12.6 |
| Assemble the gate evidence | 13.6 |

### 14.4 The proof map: loss event to evidence

Section 3.2 named the loss events; section 11 built the tests. This table is the join -- which loss event, what must survive it, and the evidence that says so.

| Loss event | What must survive | The evidence |
|---|---|---|
| Configuration change | ViewModel state; saveable composition state | the 11.4 recreation test |
| Process death while cached | the bundle tier plus the persistent tier; scheduled work re-runs | the 11.2 round trips and the 11.5 lane |
| Back-out of the screen | nothing -- unless the persistent tier holds it by design | 12.1's Room row; the 13.5 `popBackStack` item |
| Task removal | the persistent tier only | 3.2's tier table; no restore test exists or should |
| App update while the process sits cached | the bundle read by new code without crashing or mislanding | the 11.3 and 12.3 degradation tests |
| Deep-link cold start | the link's route arguments as the restore contract | 8.5; the R-AND-22 validation table |

### 14.5 The short answers elsewhere

The FAQ carries the compressed versions of this file's positions; these are the items sections 1-13 back up:

| FAQ item | The short answer it gives | Backed by |
|---|---|---|
| Q12 | `remember` or `rememberSaveable` | 6.2, 7.1 |
| Q18 | collecting a Flow in a composable | 2.3, 12.5 |
| Q28 | what `WhileSubscribed(5_000)` does | 6.1, the 9.2 upstreams |
| Q33 | why a coroutine outlived the screen | 2.2, 6.5 |
| Q47, Q48 | the pyramid and ViewModel testing | 11.1, 11.2 |
| Q56 | gate evidence for a new screen | 13.6 |
| Q98 | a WorkManager job never runs or runs twice | 9.4, 12.4 |
| Q102 | lost state after a background kill | 5.1-5.4, 12.1, 12.2 |
| Q117 | back-press behavior and the state it ends | 8.1, 12.1 |
| Q126 | the app opens on the wrong tab after restore | 8.4, 12.3 |
| Q129 | a worker's result lost mid-run | 9.2, 9.4 |
| Q131 | data-size-shaped breaks | 4.3, 12.2 |

### 14.6 Laws, rules, gates, workflows

- **Laws.** LAW-04 (sections 3-5, 11-12), LAW-05 (section 2, 6.5), LAW-06 (sections 6-7, 10), LAW-07 (section 9), LAW-10 (section 6). The laws file's verification sections (its 20.4 and 23.6) are the evidence-side twins of section 11.
- **Rules.** The file's checkable contracts are R-AND-09 (identity through the handle), R-AND-12 (lifecycle-aware collection), R-AND-26 (STARTED-bounded collection), R-AND-31 (`WhileSubscribed` for UI streams), and R-AND-32 (blocking legacy APIs wrapped). It also enforces R-AND-04, R-AND-07, R-AND-10, R-AND-11, R-AND-14, R-AND-16, R-AND-22, R-AND-23, R-AND-40, and R-AND-42 along the way; each checklist group in section 13 cites its rules inline.
- **Gates.** The Architecture gate consumes 13.1, 13.2, and 13.5; the Compose UI gate consumes 13.3 and 13.4; the Concurrency gate consumes 13.4 and 13.5; the Test gate consumes 13.6 (`../checklists/android-gate-checklists.md`).
- **Workflows.** The new-screen workflow's restore-verification step is 11.5's run book; the background-work steps are section 9's patterns; `../workflows/android-feature-workflows.md` owns the sequences, this file the shapes.

### 14.7 Reading orders

**First pass (onboarding, half a day).** Sections 1-3 for the tiers and loss events; example topics 1-2 for UiState ownership; sections 4-5 for the handle and death; sections 6-7 for the ownership boundary; sections 8-9 for navigation and work; the section 10 trees skimmed; pairs 12.1 and 12.5 read slowly; section 13 read once as a preview of what review will ask.

**Review pass (before a gate run).** Table 13-1 to place the requirement; the section 10 tree to confirm; the pair the finding routes to (Table 13-3 is the index); the matching checklist group; section 11's test for the tier the change touched.

**Debug pass (state came back wrong, or did not come back).** Name the loss event with 3.2's table; open the mechanism section that owns that tier; run the matching proof from 14.4; if the fix changes a rule's meaning, record it per the laws file's exception convention rather than editing the checklist silently.

### 14.8 Adoption path: retrofitting a screen that predates this file

1. **Inventory the live-only holders.** Grep the screen's path for `companion object` fields, `object` singletons holding data, and activity fields set from the bundle -- Pair 5.1 and 12.6 are the shapes to search for.
2. **Give identity the handle.** Route arguments move into `SavedStateHandle` behind `checkNotNull` (Pair 4.1); statics die.
3. **Push payloads down.** Anything list-shaped moves behind an id with repository rehydration (Pairs 5.1, 12.2); the bundle keeps ids, flags, and validated names.
4. **Validate every restored value.** Names over ordinals, bounds over indexes, defaults over throws (4.8, Pair 12.3).
5. **Save the component layer.** `remember` becomes `rememberSaveable` where the user set the value (6.4); parallel instances get keys (7.5).
6. **Move must-finish work.** Coroutines that promise completion become WorkManager requests with unique names and idempotency keys (9.2, 12.4).
7. **Add the evidence.** The 11.2 round trip for each ViewModel with restore keys, the 11.3 Saver tests, one 11.4 recreation test, and the release-lane 11.5 run.
8. **Record the run.** The gate log line cites the evidence bundle; the checklist groups that went from NO to yes are named (`../checklists/android-gate-checklists.md` section 13's log).

The order is not cosmetic: each step shrinks the next one's surface, and a screen that skips step 3 will fight step 5's size discipline forever.

### 14.9 Self-test drills

Read the symptom, name the loss event, the section, and the fix. Answers follow each drill inline.

- "The draft is gone when I come back to the screen." Back-out; 12.1; the body belongs in Room behind the handle's id.
- "A crash in `onSaveInstanceState` of a screen I did not touch." The displaced bundle crash; 12.2; a payload left the bundle.
- "After an app update, the detail screen opens on a tab that does not exist." The stale restore; 12.3; validate and degrade.
- "The export ran five times for five taps." Missing unique name; 12.4; `KEEP` plus an idempotency key.
- "The snackbar never appeared." The always-on collector spent the event in the background; 12.5; align collection with the clock.
- "State is lost on rotation, but only for one component." Plain `remember` where `rememberSaveable` was meant; 6.4.
- "The screen renders twice after navigating back to it." A fragment-clock collector stacked on a live one; 2.2; bind to `viewLifecycleOwner`.
- "The upload stops when the user leaves the screen." Screen-scoped survival promise; 9.1-9.2; WorkManager.
- "Restore tests pass, but the release-lane kill loses the draft." The handle was never written on the tested path; 11.4's caveat; run 11.2 against the real write path.
- "Two open detail screens swap tabs." Cross-entry global; 8.1; per-entry handles only.

### 14.10 Maintenance notes

- A **new loss event** (a platform behavior that destroys something 3.2's table does not name) adds a row there, a pair here, and a 13.7 row -- all three or none, so the routing stays closed.
- A **new mechanism** (a library API that changes where a tier's truth lives) updates the owning section and its pair; the snippet index gains the row in the same change.
- **Deprecations** follow the sources file: version migrations are recorded in `../sources/android-library-repos.md`, and this file keeps citing mechanisms, not versions.
- Checklist items are **contracts**: changing one's wording requires the section citation to still hold, and the gate log keeps the history (`../checklists/android-gate-checklists.md` section 13.3's baseline policy is the precedent).

### 14.11 The file in five sentences

An Android screen owns three tiers of state, and every loss event takes a different slice of them. Identity travels as route arguments through `SavedStateHandle`; small per-screen facts ride handle keys; component-transient values ride `rememberSaveable`; payloads rehydrate from the source of truth behind an id; mourning-worthy content is written to the persistent tier as it changes. Work that must finish leaves the process's promise-keeping to WorkManager, with unique names, constraints, and idempotent re-runs. Configuration change is the cheap case of all of this, handled by construction rather than by `configChanges` entries. Section 11 proves the contract at each tier, section 13 turns the proof into gate evidence, and the trees in section 10 route the next requirement in one walk.

### 14.12 Pair anatomy and notation

Every pair in the file -- the eight carried in sections 4-9 and the six here -- has the same seven-part anatomy, so a reader who has read one pair can skim any other:

| Part | What it does |
|---|---|
| Scenario | the product situation, stated tightly enough to review against |
| Broken | a compiling version that passes a rotation demo and fails one loss event |
| Why it breaks | the mechanism the broken version betrays, with the section that owns it |
| Corrected | the smallest change that repairs the mechanism -- not a rewrite |
| Why the fix holds | the property the fix establishes, usually one sentence per loss event |
| Edge cases | the boundary where the corrected shape stops being the right answer |
| Cross-references | rules, laws, FAQ items, and the neighbor files that take over |

Inside code fences, `// PROBLEM:` marks the line or shape that fails under a loss event, and `// WHY:` marks the line that carries the fix's property. Broken versions are kept compiling on purpose: a broken snippet that cannot compile cannot be pasted into a scratch project and reproduced, and reproducibility is the whole reason the pairs exist. Fences are tagged `kotlin` or `text`; the `text` fences are run books (11.5) and trees (10.2, 10.3), never pseudocode.

### 14.13 Glossary

Terms this file uses with a specific meaning; the section that defines each is cited.

| Term | The file-specific meaning |
|---|---|
| The three clocks | activity, fragment view, and composition lifetimes, and where they disagree (section 2) |
| Tier | one of the three state homes: in-memory, saved instance state, persistent (3.1) |
| Loss event | one of the four destroyers: configuration change, back-out, process death, task removal (3.2) |
| Mourning question | the placement question for user-authored content: would its loss anger the user (3.3, question 4) |
| Restore point | the snapshot artifact for one owner: a bundle, a handle, a saveable slot |
| Snapshot window | the main-thread moment when the system serializes saved state; writes inside it must be small and synchronous (4.1) |
| Bundle ceiling | the binder transaction buffer that bounds saved state app-wide per snapshot transaction (4.3) |
| Handle-to-handle round trip | the test shape: act on instance one, snapshot, construct instance two from the snapshot (11.2) |
| Consumption protocol | write the fact, observe it, remove the key on acknowledge -- one-shot events that survive death (4.2) |
| Persist-ahead | writing user content to the persistent tier as it changes, never on a lifecycle callback (5.4) |
| The four recovery patterns | recompute, restore, persist-ahead, defer -- every screen's death story is one of them (5.4) |
| Hoisting boundary | where state stops being the ViewModel's contract and becomes composition-local (6.2) |
| Ownership table | the per-state-kind placement table this file reviews against (6.1) |
| Saveable slot | one `rememberSaveable` position-plus-key entry; parallel instances need distinct keys or a holder (7.5) |
| Saver | the explicit convert-to-primitives pair for a value the autosaver rejects (7.3, 7.4) |
| Clock alignment | collection and effects running exactly while their owner is visible (2.5, 12.5) |
| Displaced crash | a size-class failure whose stack lands in a different screen's save (12.2) |
| Stale restore | a bundle written by an older release read by newer code; answered by validation and degradation (12.3) |
| Degradation | a validated fallback to a default on unknown restored values -- never a throw, never a silent wrong screen (4.8, 12.3) |
| Unique name | the WorkManager key that turns enqueue into upsert, with `ExistingWorkPolicy` as the meaning of a repeat (9.4, 12.4) |
| Continuation chain | a WorkManager graph enqueued once, persisted as data, resuming at the failed link (9.3) |
| Composition locality | reading state close to its use -- the LAW-10 constraint the hoisting boundary respects (6.2) |

### 14.14 Known limits of this file

Stated plainly, so nobody mistakes coverage for the whole subject:

- **Multi-process apps** (a separate `:web` or playback process) change what "the process died" means; the file assumes the standard single-process app.
- **Widget and Glance state** has its own remote-view restore story; nothing here covers it.
- **Auto-backup and restore-from-backup** (the cloud tier of instance state) interacts with the exclusion rules in `../faq/android-faq.md` Q71; this file covers only the on-device snapshot.
- **Form-factor variants** (Wear, TV, foldables mid-posture-change) add clock wrinkles this file does not own; the laws file's platform notes lead.
- **Expedited work quota internals** and OEM scheduler pathologies are operations topics; `../faq/android-faq.md` Q98 and the vitals items own the debugging.
- **Compose Multiplatform** saveable machinery differs in its registry wiring; the shapes here transfer, the registry details do not.

### 14.15 The one-page digest

| Section | The one sentence |
|---|---|
| 2 | Three clocks measure three different things, and every lifecycle bug is a clock used where another was meant. |
| 3 | State lives in three tiers at three costs, and four loss events take different slices of them. |
| 4 | The handle is the ViewModel's restore contract: ids and validated facts, refilled before `init`. |
| 5 | Process death is silent and total; every screen has one of four recovery patterns, chosen on purpose. |
| 6 | Screen-scope facts belong to the ViewModel; component-transient values stay composition-local. |
| 7 | `rememberSaveable` holds small, user-set, bundle-storable values -- or carries a Saver that degrades honestly. |
| 8 | The back stack restores itself; per-entry state lives in per-entry handles and holders. |
| 9 | Work that must finish is declared to WorkManager; coroutines promise only what a process can keep. |
| 10 | Two trees route any requirement to a mechanism in one walk. |
| 11 | Each tier proves its own restore contract with the cheapest test that can catch its failure. |
| 12 | Six cross-cutting pairs fail under specific loss events; each names them. |
| 13 | The checklist turns the file into gate evidence, and three tables compress the decisions for review. |
| 14 | The handoffs, indexes, and glossary point every reader out of the file to the neighbor that continues. |

A file like this one earns its keep when the next lifecycle argument ends in thirty seconds: the requirement walks the tree, the finding hits a table row, the disagreement resolves into a section number. That is the bar each section above was written to.

### 14.16 Extending and arguing with this file

Disagreements and extensions follow a precedence ladder, so two readers never leave with two answers:

1. **The platform wins** over everything; a claim here that contradicts observed platform behavior is a defect to fix the same day it is demonstrated.
2. **The laws win** over sections: LAW-04 through LAW-10 are the reasons; a section that argues with its law is stale, not clever.
3. **The rules win** over the prose: if R-AND-09's checkable form and a paragraph here diverge, the rule catalog is corrected first and this file follows.
4. **Sections win** over the tables: a 13.7 row is a compressed citation; if the section's reasoning and the row disagree, the row is wrong.
5. **The digest (14.15) wins over nothing**: it is a map, and a map that contradicts the territory is redrawn, not obeyed.

Extending the file follows the same discipline the rest of the skill pack uses. A new pattern arrives as a pair first (Scenario, Broken, Corrected, the loss events it fails under); the section that owns its mechanism gains the prose; the pair index gains its row; a 13.7 row and a 13.x checklist item land only when the pair has justified them. A pattern that cannot name its loss event does not get a pair -- it gets a sentence in the section that already covers the mechanism, or it does not belong here.

Exceptions follow the laws file's convention: a screen that must deviate records the exception in code (`// Exception to <rule>: <reason and tracker>`) and the review cites the exception, not a silent divergence. The checklist's N-A mark exists for "this screen has no such state"; it does not exist for "this team disagrees" -- that is what the ladder above is for.

The file is complete when every claim in it routes somewhere: a mechanism to its section, a section to its rules, a finding to its pair, a pair to its loss events, and the whole file to the gates that consume it. Anything that routes nowhere is either a defect or a decoration, and both are removed.

### 14.17 The five questions every lifecycle review asks

A reviewer working from this file asks five questions of every changed screen. Each maps to one section, in the order the questions come up in a real review:

| The reviewer asks | The section that answers |
|---|---|
| "Where does each fact live when the process dies?" | 3.3 for placement, 4.2 for the handle contract |
| "What does back-out take with it, and is that intended?" | 3.2, and Pair 12.1 where the answer is "the Room row" |
| "Why is this state in the ViewModel -- or why is it not?" | 6.2 draws the boundary; Pairs 6.1 and 6.4 show both mistakes |
| "Could the restore be wrong, not just missing?" | Pair 12.3 and the 11.3 stale-shape test |
| "What evidence says the restore works?" | 13.6 assembles it; 14.4 maps each claim to its proof |

The sixth question -- "what would this screen do if the system never gave it a bundle at all?" -- is not a review question but a design drill, and it is the fastest way to find a screen whose restore story is a warm-memory assumption: the honest answer should always be "the same thing it does on a cold start", and anything else is a finding.

The file ends where the questions end: every screen's restore story is three sentences -- which tier holds each fact, which loss event each placement survives, and which proof says so. If a review can elicit those three sentences without opening this file, the file has done its job.

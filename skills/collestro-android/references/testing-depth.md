# Testing — Depth Reference (Android)

Collestro Android -- testing depth layer. This file is the deep reference behind the short answers: FAQ section 6 (`../faq/android-faq.md`, Q47-Q57) answers each testing question in six to fourteen lines, the test gate (`../checklists/android-gate-checklists.md`, section 8, items T-01 to T-08) turns the same rules into evidence-bearing checklist marks, and this file carries the full material -- the decision table that places a test on the pyramid, roughly thirty annotated snippets across ViewModel, data-layer, Compose, and Flow testing, the flakiness diagnosis tree, the screenshot strategy, the fixture discipline, the CI emulator plan, and the anti-pattern gallery.

Rules cite this file by section: R-AND-49 (JVM tests first), R-AND-50 (ViewModel tests with virtual time and Turbine-style collectors), R-AND-51 (Compose tests use semantics, never sleeps), R-AND-52 (serialization is contract-tested), R-AND-53 (critical components are screenshot-tested), R-AND-54 (flaky tests are fixed or deleted within the sprint) -- all in `../rules/android-rule-catalog.md` section 8. The mechanics of `StandardTestDispatcher`, `TestScope`, and virtual time are taught once, in `coroutines-and-flow-depth.md` sections 7 and 20 of this directory; sections 2 and 5 here use those mechanics without re-teaching them.

Reading contract:

- Every Kotlin snippet is shaped to compile once its imports and declared subjects exist; annotation lines say why a line exists, not what it says.
- Bad/good pairs in section 11 are real shapes seen in review, trimmed to the lines that matter.
- Nothing here overrides the laws in `../laws/android-architecture-laws.md`; where this file and a rule disagree, the rule wins and this file gets fixed.
- Commands are written as they run from the repo root; paths use the module layout of `../workflows/android-feature-workflows.md`.

## Table of contents

- [1. Test pyramid for Android](#1-test-pyramid-for-android)
- [2. ViewModel testing](#2-viewmodel-testing)
- [3. Repository and data-layer testing](#3-repository-and-data-layer-testing)
- [4. Compose UI testing](#4-compose-ui-testing)
- [5. Flow testing patterns](#5-flow-testing-patterns)
- [6. Flaky test elimination](#6-flaky-test-elimination)
- [7. Screenshot and snapshot testing](#7-screenshot-and-snapshot-testing)
- [8. Test fixtures and builders](#8-test-fixtures-and-builders)
- [9. CI emulator strategy](#9-ci-emulator-strategy)
- [10. Coverage honesty](#10-coverage-honesty)
- [11. Anti-pattern gallery](#11-anti-pattern-gallery)
- [12. Verification checklist](#12-verification-checklist)

## 1. Test pyramid for Android

### 1.1 The four rings

The Android pyramid has four rings, not three, because Robolectric occupies the middle: it runs on the JVM but with real Android framework classes shadowed in. Each ring costs roughly an order of magnitude more than the one above it -- in wall time, in flake surface, in CI infrastructure.

```text
        /\
       /  \        Ring 4: instrumented end-to-end (device or emulator)
      /----\       Ring 3: Compose UI tests (semantics, hostable on JVM)
     /------\      Ring 2: Robolectric (JVM with Android shadows)
    /--------\     Ring 1: pure JVM (domain, ViewModel, Flow, parsing)
   /----------\
```

| Ring | Runs on | Extra dependencies | Typical per-test time | Catches | Misses |
|------|---------|--------------------|-----------------------|---------|--------|
| 1. Pure JVM | Host JVM, plain `test` source set | Nothing beyond Kotlin test libs | 1-50 ms | Business rules, state machines, mapping, timing under virtual time | Resource ids, layout, threading into main, anything Android |
| 2. Robolectric | JVM, `test` source set with `@RunWith(RobolectricTestRunner::class)` | `org.robolectric:robolectric` | 50-500 ms | Framework-shaped code: Room on JVM, resource access, `Context`-dependent mapping | Real render, real binder behavior, GPU differences |
| 3. Compose UI | Instrumented, or Robolectric-hosted via `createComposeRule` | `compose-ui-test-junit4` | 100 ms-2 s | Semantics, state rendering, interaction, accessibility labels | Real perf, real focus/IME edge cases, multi-window |
| 4. Instrumented e2e | Device or emulator, `androidTest` source set | Emulator fleet or managed devices | 1-30 s | Wiring across layers, migrations against real SQLite, deep links, smoke paths | Nothing that the three rings above could not catch cheaper |

The rule that assigns tests to rings is R-AND-49: JVM tests first. Ring 4 exists for what the framework genuinely demands -- a Room migration against real SQLite, one smoke path per feature, anything that touches the binder. Everything else has a cheaper ring that catches the same bug.

### 1.2 The decision table: what belongs where

When a new behavior needs a test, find the row and take the ring in the "Home ring" column. The "If forced elsewhere" column names the acceptable alternative and its cost.

| Test subject | Home ring | Why | If forced elsewhere |
|--------------|-----------|-----|---------------------|
| Pure domain rule (pricing, validation, date math) | 1 | No dependencies to fake; millisecond feedback | Ring 2 works but adds Robolectric boot for zero gain |
| ViewModel state machine (Loading/Ready/Error/retry) | 1 | Test dispatchers make time deterministic; fake repo feeds states | Ring 3 via a Compose test only proves the last hop, not the sequence |
| Flow operators, debounce, retry backoff | 1 | Virtual time advances without waiting | Ring 4 would need real sleeps -- flaky by construction |
| JSON DTO parsing, error-body mapping | 1 | Recorded fixtures + contract test (R-AND-52) | Ring 4 through a real server tests the server, not the DTO |
| Repository cache logic (single-flight, stale fallback) | 1 with fakes | Fakes give precise arrival order | Ring 4 proves wiring but cannot hold a race still |
| DAO queries, entity mapping | 2 (Robolectric + in-memory Room) or 4 | Room needs SQLite driver; in-memory keeps it hermetic | Ring 1 is not possible without faking the driver |
| Room migration | 4 (instrumented, `MigrationTestHelper`) | Must run the real SQLite engine | Robolectric migration tests exist but diverge from device SQLite |
| HTTP client wiring (interceptors, auth headers, error parsing) | 1 against MockWebServer | Real OkHttp stack, scripted responses | Ring 4 against a test backend couples you to its uptime |
| Screen renders its state (empty/loading/error/ready) | 3 | Semantics tree is the contract | Ring 4 screenshots drift for reasons the semantics cannot see -- use section 7 |
| User interaction (tap, scroll, type) | 3 | `performClick`/`performScrollToNode` are deterministic | Ring 4 UiAutomator only for system dialogs |
| Navigation between destinations | 3 with a test nav host | Cheaper than launching an activity | Ring 4 smoke once per flow, not per case |
| Animation and timing on screen | 3 with `mainClock` virtual time | Frame-accurate without waiting | Ring 4 measures real time -- that is a performance test, not a correctness test |
| Permissions, intents, system UI | 4 | Only the platform provides them | Granting via adb in ring 3 hides the grant path you claim to test |
| Deep links | 4, one per entry surface | Needs the real launcher and manifest merge | Robolectric intent checks catch the filter, not the cold-start path |
| App startup, baseline profiles | Neither -- performance gate (`../checklists/android-gate-checklists.md` section 9) | Correctness tests cannot measure startup | -- |

Two rows deserve emphasis because they are the most common pyramid violations in review:

- **ViewModel tests written as instrumented tests.** They inherit emulator boot, run the same assertions slower, and add flake surface. If the test never touches an Android class, it belongs on the JVM (T-01 evidence: the domain and ViewModel tests run in the plain `test` task).
- **Business rules asserted only through an e2e path.** The e2e test proves one path through one configuration; the JVM test proves the rule for every branch, in milliseconds, in parallel.

### 1.3 The shape of a healthy suite

Per feature, a healthy distribution looks like this; per module, the shape matters more than the exact percentages:

| Feature kind | Ring 1 | Ring 2 | Ring 3 | Ring 4 |
|--------------|--------|--------|--------|--------|
| Pure feature (list, detail, form) | 60-75% | 0-10% | 20-30% | 1 smoke path |
| Feature with rich local persistence | 50-60% | 20-30% (DAO, mapping) | 15-25% | smoke + migration tests |
| Design-system component | 20-40% (state reduction logic) | 0-5% | 40-60% | 0 |
| Core capability (network, sync engine) | 70-85% | 5-10% | 0-5% | smoke + migration + contract fixtures |

Signs the pyramid is inverted -- each is a smell with a concrete correction:

- **"Works on my machine, fails in CI, passes on retry."** The suite leans on ring 4 where rings 1-3 would have been deterministic. Move the logic under test down a ring; keep the e2e path as smoke only.
- **A `src/androidTest` directory larger than `src/test`.** Logic has leaked into the platform layer, or tests assert wiring instead of behavior. Inventory the androidTest set: smoke paths and migration tests stay, everything else gets a JVM home.
- **Suite wall time grows linearly with feature count.** Rings 1-2 parallelize cheaply; if the minutes come from ring 4, shard by feature (section 9) and pull assertions down a ring.
- **A bug reached production that a listed row above says is catchable in ring 1-3.** The missing test goes in the same PR as the fix, and the pyramid table gains a note if the placement decision was ambiguous.

### 1.4 One feature, mapped

The article-list feature from `../workflows/android-feature-workflows.md`, fully mapped. Nine tests, one per row -- this is what "the cheapest sufficient test" means concretely:

```text
Ring 1  ArticleListViewModelTest
        - loads: fake repo emits feed -> assert [Loading, Ready(items)]
        - refresh error with rows on disk -> assert [Ready(stale), Error(retryable)]
        - retry after error -> assert [Error, Loading, Ready]
        - debounce on query change: 299 ms emits nothing, 300 ms emits one
Ring 1  ArticleFeedDtoTest
        - decodes recorded fixture; unknown category decodes to fallback
Ring 1  ArticleRepositoryTest
        - two concurrent refresh() calls -> one network call (single-flight)
Ring 2  ArticleDaoTest (Robolectric, in-memory Room)
        - upsert then observe: order, dedup by id
Ring 3  ArticleListScreenTest
        - ready state renders rows with title semantics
        - error state renders message and retry, tap retry pokes ViewModel
Ring 4  ArticleListSmokeTest (instrumented)
        - launch via deep link, first row visible, no crash on rotation
Ring 4  ArticleDatabaseMigrationTest
        - schema 4 -> 5, saved rows survive
```

Count: six of nine on the JVM. The two ring-4 tests are the ones the framework demands (real SQLite for the migration, real launcher for the smoke path), and the ring-3 tests are the only place the semantics contract can be proven. When a reviewer asks "why is there no e2e test for the empty state?", the answer is row five: the ring-3 test asserts it cheaper and more precisely.

### 1.5 What each ring cannot catch

Placement decisions fail when a test is asked to catch something its ring cannot see. The honest table, per ring:

| Ring | Cannot catch |
|------|--------------|
| 1 | Wrong resource id, wrong string, layout overlap, main-thread violations, real SQLite quirks, real JSON from the real server |
| 2 | Rendered output, GPU/driver differences, binder-level behavior, manufacturer quirks |
| 3 | Real performance (that is the performance gate), IME edge cases on real keyboards, process death |
| 4 | -- (it can catch everything; the question is only cost and determinism) |

The gap row that bites most often is ring 1 and real JSON: a DTO test against a hand-written fixture proves your fixture decodes, not that the server sends it. That is why R-AND-52 pairs fixtures with a contract process -- fixture files recorded from the real service and re-recorded when the API changes -- covered in section 3.4 here and in FAQ Q54.

## 2. ViewModel testing

### 2.1 The subject: a ViewModel built to be tested

Everything section 2 does rests on two constructor facts: dependencies arrive as interfaces, and dispatchers plus clock arrive as parameters (R-AND-47). The ViewModel under test throughout this section:

```kotlin
// :feature:articles  ArticleListViewModel.kt
class ArticleListViewModel(
    private val repo: ArticleRepository,          // domain-owned interface -- fake it
    private val dispatchers: DispatcherProvider,  // injectable dispatchers, never Dispatchers.IO inline
    private val clock: Clock,                     // injectable time -- virtual time in tests
    savedState: SavedStateHandle,                 // process-death input, also testable on JVM
) : ViewModel() {

    private val query = MutableStateFlow(savedState.get<String>("query") ?: "")

    val state: StateFlow<ArticleListState> =
        query
            .debounce { 300L }                    // timing behavior -- section 2.4 proves it
            .mapLatest { q -> repo.observeFeed(q) }
            .flatMapLatest { it }
            .map { result -> when (result) {
                is LoadResult.Success -> ArticleListState.Ready(result.data)
                is LoadResult.Failure -> if (result.canRetry) ArticleListState.Error.Retryable(result.reason)
                                         else ArticleListState.Error.Fatal(result.reason)
            } }
            .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), ArticleListState.Loading)

    fun retry() { viewModelScope.launch { repo.refresh() } }
}
```

Three properties make this testable, and each is checkable in review without running anything:

- No `Dispatchers.IO` or `Dispatchers.Main` inline -- both arrive via `dispatchers` and are replaced by test dispatchers (Q: why not `Dispatchers.setMain`? It works, but the constructor fact is stronger: a test can build two instances with two schedulers and prove independence).
- The state machine is one expression over the repository flow -- the test asserts the sequence it produces, including the initial `Loading` (T-02).
- One-shot effects are not smuggled into state; they use the event channel shown in section 2.6.

### 2.2 The harness: TestScope, StandardTestDispatcher, Turbine-style collection

The harness repeats in nearly every ViewModel test, so it lives in one place per module:

```kotlin
// :feature:articles  test/ArticleListViewModelTest.kt (harness portion)
@OptIn(ExperimentalCoroutinesApi::class)
class ArticleListViewModelTest {

    private val testDispatcher = StandardTestDispatcher()   // queued, not immediate: explicit control
    private val testScope = TestScope(testDispatcher)
    private val repo = FakeArticleRepository()              // section 2.3

    private fun vm(query: String? = null) = ArticleListViewModel(
        repo = repo,
        dispatchers = DispatcherProvider(testDispatcher, testDispatcher, testDispatcher),
        clock = Clock.fixed(Instant.ofEpochMilli(1_000), ZoneOffset.UTC),
        savedState = SavedStateHandle(mapOf("query" to query)),
    )

    @Test
    fun `loads - emits Loading then Ready`() = testScope.runTest {
        val vm = vm()
        val states = vm.state.testIn(backgroundScope)  // Turbine-style: ordered item queue

        repo.feed.value = listOf(articleFixture(1))     // fixture from section 8
        advanceUntilIdle()                              // run everything queued

        states.assertSequence(
            ArticleListState.Loading,                   // stateIn initial value -- assert it explicitly
            ArticleListState.Ready(listOf(articleFixture(1))),
        )
    }
}
```

Decisions baked into the harness, and why each is not negotiable:

- **`StandardTestDispatcher`, not `UnconfinedTestDispatcher`.** Queued execution means a missing `launch` in production code shows up as a missing state instead of an accidentally-passing race. `Unconfined` is reserved for the rare test that must step into a `flowOn`-bound producer inline (`coroutines-and-flow-depth.md` section 7).
- **`testIn(backgroundScope)`, not a manually collected list.** The queue asserts order; a manual list conflates. It also auto-cancels at test end, so a production bug that never completes cannot hang the suite -- the failure is the unasserted leftover items message instead.
- **`advanceUntilIdle()` after arranging, before asserting.** It runs every queued task, including nested ones; if the state does not arrive, the bug is in the pipeline, not in the harness.
- **One behavior per test, named as a sentence.** `loads - emits Loading then Ready` states the expected transition; a test named `viewModelTest` states nothing and asserts everything.

### 2.3 Fake repositories beat mocks

A fake is a working implementation of the interface, small enough to keep in test source. It outperforms a mocking framework for three reasons: its behavior reads in the test without stub chains, it is shared across tests so the protocol of the interface gets written down once, and it cannot accidentally assert interactions instead of behavior (anti-pattern 2 in section 11). FAQ Q55 covers when a mocking framework is still acceptable -- glue code, third-party interfaces you cannot fake cheaply.

```kotlin
// :feature:articles  test/fakes/FakeArticleRepository.kt
class FakeArticleRepository : ArticleRepository {
    val feed = MutableStateFlow<List<Article>>(emptyList())
    var refreshError: LoadResult.Failure? = null
    var refreshCalls = 0; private set                      // counted, not stubbed: used in assertions
    private val refreshGate = MutableStateFlow(0)          // 0 = respond at once; n = wait for n releases

    override fun observeFeed(query: String): Flow<LoadResult<List<Article>>> =
        feed.map { LoadResult.Success(it) }                // the simplest honest implementation

    override suspend fun refresh(): LoadResult<Unit> {
        refreshCalls++
        refreshGate.first { it > 0 }                        // hold the caller until the test releases it
        refreshError?.let { return it }
        return LoadResult.Success(Unit)
    }

    fun releaseRefresh() { refreshGate.value++ }
}
```

What this fake buys that a stub cannot:

- **Concurrency control.** `refreshGate` holds `refresh()` mid-call so a test can start two refreshes and prove single-flight before releasing (the repository-side twin of this test is section 3.2; gate item T-05 names it).
- **Observable call counts without verification DSL.** `refreshCalls` is read by the test as a plain fact: `assertEquals(1, repo.refreshCalls)` after tapping retry.
- **One place to learn the interface.** A new engineer reads the fake to learn what `ArticleRepository` actually promises -- including that `refresh()` is suspend and can fail with a `LoadResult.Failure`, which is exactly the contract the production implementation must honor.

Keep fakes in a `fakes/` package of the module's test source set; a fake duplicated per test class drifts, and a drifted fake tests a protocol that production no longer implements.

### 2.4 Virtual time: timing behavior becomes testable

Debounce, retry backoff, and cache TTL are timing behaviors, and timing is where real-clock tests flake. With a `TestScope`, the clock is under test control (`coroutines-and-flow-depth.md` section 20 works the same pattern for flows):

```kotlin
@Test
fun `query debounce - 299 ms emits nothing, 300 ms emits one`() = testScope.runTest {
    val vm = vm()
    val states = vm.state.testIn(backgroundScope)

    repo.onQuery("kotlin")            // drives the fake's query mapping; see note below
    advanceTimeBy(299)                // virtual milliseconds, real time cost: zero
    assertEquals(ArticleListState.Loading, states.awaitItem())  // still only the initial

    advanceTimeBy(1)                  // cross the 300 ms boundary
    advanceUntilIdle()
    states.assertSequence(
        ArticleListState.Loading,
        ArticleListState.Ready(repo.feedFor("kotlin")),
    )
}
```

Two conventions keep virtual-time tests honest:

- **Assert inside the window, not only after.** The `299 ms` half of the test is the one that catches a removed `debounce` -- a test that only asserts the final state passes for the wrong reason on a refactored pipeline.
- **Never `Thread.sleep` next to a `TestScope`.** A sleep does not advance virtual time; it advances the real wall clock, which means the assertion depends on scheduler speed -- the exact flake class R-AND-50 bans. Gate T-02 verifies this by reading the test files, and grep for `Thread.sleep` in `src/test` is part of the check.

### 2.5 Error paths: the sequence, the retry, the recovery

Error branches are the first to be skipped and the first to matter. The rule from T-03: every `ErrorReason` the new code can produce has a test that reaches it. This one covers the retryable path end to end:

```kotlin
@Test
fun `refresh failure with rows on disk - shows stale then retryable error, retry recovers`() =
    testScope.runTest {
        repo.feed.value = listOf(articleFixture(1))              // rows on disk: stale fallback applies
        val vm = vm()
        val states = vm.state.testIn(backgroundScope)
        advanceUntilIdle()

        repo.refreshError = LoadResult.Failure(ErrorReason.Network.Unreachable, canRetry = true)
        vm.retry()
        advanceUntilIdle()

        states.assertSequence(
            ArticleListState.Ready(listOf(articleFixture(1))),   // stale data stays visible
            ArticleListState.Error.Retryable(ErrorReason.Network.Unreachable),
        )

        repo.refreshError = null
        vm.retry()
        advanceUntilIdle()
        states.assertThat().hasNext()                            // further emissions exist...
        assertEquals(
            ArticleListState.Ready(listOf(articleFixture(1))),
            states.awaitItem(),                                  // ...and the next one is recovery
        )
    }
```

What makes this a sequence assertion rather than a snapshot: the stale `Ready` between the good state and the error is the behavior -- the screen must not flash empty while refresh fails. A test that only checks the final `Error` state passes on an implementation that blanks the list first, which is the production bug this class of test exists to catch.

### 2.6 One-shot events and process death

Events (navigate, show-snackbar) ride a `Channel(UNLIMITED)` exposed as `receiveAsFlow()`, consumed exactly once. State survives process death through `SavedStateHandle`; both are testable on the JVM with a second instance:

```kotlin
// Production shape
private val _events = Channel<ArticleListEvent>(Channel.UNLIMITED)
val events: Flow<ArticleListEvent> = _events.receiveAsFlow()
fun open(id: ArticleId) { viewModelScope.launch { _events.send(ArticleListEvent.OpenDetail(id)) } }

// Test: an event is delivered once, to the one collector
@Test
fun `open - emits OpenDetail once`() = testScope.runTest {
    val vm = vm()
    vm.events.test {
        vm.open(ArticleId(7))
        assertEquals(ArticleListEvent.OpenDetail(ArticleId(7)), awaitItem())
        expectNoEvents()                        // no replay, no duplicate -- a SharedFlow here would replay
    }
}

// Test: query survives process death
@Test
fun `process death - query restored from SavedStateHandle`() = testScope.runTest {
    val first = vm(query = "compose")
    advanceUntilIdle()
    val restored = ArticleListViewModel(
        repo, dispatchers, clock,
        savedState = SavedStateHandle(mapOf("query" to "compose")),  // the system re-delivers the handle
    )
    assertEquals("compose", queryOf(restored))  // helper reads the private flow via the public state
}
```

The event test is why the production shape is `Channel` and not `SharedFlow(replay = 1)`: with replay, a re-collected screen receives the old "navigate" event again and the user is teleported back to a screen they left. `expectNoEvents()` is the line that encodes that decision -- delete it and the test stops guarding the contract (R-AND-04, R-AND-09 for the consumption rules on the UI side).

## 3. Repository and data-layer testing

The data layer carries the state guarantees the whole app leans on: single-flight refresh, stale fallback, cache validity, and the mapping from transport errors to domain reasons. These behaviors are concurrency-shaped, which is exactly why they are tested on the JVM with fakes and scripted servers (R-AND-49) -- an instrumented test cannot hold two coroutines at a known suspension point; a `TestScope` can.

### 3.1 What the layer is, for testing purposes

```text
RemoteDataSource  -- OkHttp/Retrofit --  tested against MockWebServer (contract tests, 3.4-3.5)
LocalDataSource   -- Room DAO     --  tested against in-memory Room (3.2, 3.6)
Repository        -- the policy layer: caching, single-flight, error mapping -- tested with fakes (3.3)
```

Each seam gets its own tests; the repository tests use fakes for both seams so the policy under test is isolated from transport and storage quirks. The one instrumented integration path per feature (T-07) is the safety net that proves the fakes are honest about the real seams.

### 3.2 Room in-memory: the DAO test

Room needs a SQLite driver, so the JVM-only option is Robolectric with an in-memory database; the instrumented twin runs the same test against device SQLite. In-memory keeps each test hermetic -- no fixture files, no cleanup, database gone at `close()`:

```kotlin
// :core:data  test/ArticleDaoTest.kt (Robolectric)
@RunWith(RobolectricTestRunner::class)
class ArticleDaoTest {
    private lateinit var db: ArticleDatabase
    private lateinit var dao: ArticleDao

    @Before fun setUp() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        db = Room.inMemoryDatabaseBuilder(context, ArticleDatabase::class.java)
            .allowMainThreadQueries()      // test-only: the real impl uses IO dispatcher; here determinism wins
            .build()
        dao = db.articleDao()
    }

    @After fun tearDown() { db.close() }   // in-memory database dies with the instance: zero cleanup

    @Test fun `upsert then observe - ordered by publishedAt, dedup by id`() = runTest {
        dao.upsertAll(listOf(articleEntity(1, publishedAt = 200), articleEntity(2, publishedAt = 100)))
        dao.upsertAll(listOf(articleEntity(1, title = "updated", publishedAt = 200)))

        val rows = dao.observeAll().first()

        assertEquals(listOf("updated", "entity-2"), rows.map { it.title })  // newest first, one row per id
    }
}
```

Decisions worth naming:

- **`allowMainThreadQueries()` is acceptable here and nowhere else.** The test asserts query semantics, not threading; production threading is proven by the repository tests and the smoke path. It is test source only -- grep for it outside `test`/`androidTest` in gate T-07 review.
- **One insert, one assert, per behavior.** The test above covers ordering and dedup in a single read because they are one query's two promises; splitting them would re-run identical setup for no additional signal.
- **`runTest` on the JVM test works because the DAO methods are `suspend` or return `Flow`; `first()` on the flow reads one deterministic snapshot.**

When the DAO test grows flow assertions that need virtual time or Turbine-style collection, use the same harness as section 2.2 -- the DAO flow is just a flow.

### 3.3 The repository: single-flight and stale fallback

Gate T-05 names the two tests every repository with a cache must have. Both hinge on the ability to park a coroutine at a suspension point -- which is why the repository interface (section 2.3's fake mirrors it) exposes `refresh()` as `suspend`:

```kotlin
// :core:data  test/ArticleRepositoryImplTest.kt
@OptIn(ExperimentalCoroutinesApi::class)
class ArticleRepositoryImplTest {
    private val testDispatcher = StandardTestDispatcher()
    private val testScope = TestScope(testDispatcher)
    private val remote = FakeRemoteDataSource()   // scripted responses, see 3.4 for the real-shape contract
    private val local  = FakeLocalDataSource()

    private fun repo() = ArticleRepositoryImpl(remote, local, dispatcher = testDispatcher)

    @Test
    fun `two concurrent refresh calls - exactly one network call`() = testScope.runTest {
        remote.respondWith(LoadResult.Success(fixture))
        val repository = repo()
        val a = launch { repository.refresh() }
        val b = launch { repository.refresh() }        // arrives while a is parked on the network call
        advanceUntilIdle()

        assertEquals(1, remote.requestCount)           // the single-flight promise, counted at the seam
        a.join(); b.join()
    }

    @Test
    fun `refresh fails with rows on disk - observeFeed keeps serving stale data`() = testScope.runTest {
        local.seed(listOf(articleEntity(1)))
        val repository = repo()
        remote.respondWith(HttpFailure(HttpStatusCode.BadGateway))

        repository.refresh()                            // throws? no: returns a failure result

        val result = repository.observeFeed("").first()
        assertEquals(listOf(articleEntity(1)).map { it.toDomain() }, (result as LoadResult.Success).data)
        // The stale row survived a failed refresh -- the screen never blanks (gate T-05, stale fallback)
    }
}
```

Why the assertions sit at the seams:

- `remote.requestCount` counts HTTP-shaped calls, not repository method calls -- it would catch an implementation that calls the network from both the refresh path and the observe path when the contract says only one of them is remote.
- The stale-fallback test asserts through `observeFeed`, the method production actually reads, so the test breaks if the read path changes -- an assertion against an internal cache field would survive a refactor that breaks users (anti-pattern 3).
- `refresh()` returning a result instead of throwing is itself under test: the failure shape is data, which is what lets the ViewModel distinguish retryable from fatal (T-03).

### 3.4 Contract tests: recorded fixtures against the real DTOs

R-AND-52: serialization is contract-tested, and the contract is a file, not a stub written from memory. Fixture JSON lives in `src/test/resources/fixtures/`, is recorded from the real service when the API changes, and the test decodes it through the exact deserializer production uses:

```kotlin
// :core:data  test/ArticleFeedContractTest.kt
class ArticleFeedContractTest {
    private val json = ContentNegotiation.json()  // the same configuration object production builds
    private val decoder = json.decodeToString

    @Test
    fun `feed fixture decodes - and unknown category falls back`() {
        val body = fixtureText("/fixtures/feed_v3.json")     // recorded from the real service

        val dto = decoder<ArticleFeedDto>(body)

        assertEquals(42, dto.articles.size)
        assertEquals(Category.Other, dto.articles[7].category)  // the recorded fixture really contains one
        assertEquals("2025-03-14T09:30:00Z", dto.articles[0].publishedAt.toString())
    }

    @Test
    fun `error body fixture decodes to ApiError with code and traceId`() {
        val body = fixtureText("/fixtures/error_rate_limit.json")

        val error = decoder<ApiError>(body)

        assertEquals(429, error.status)
        assertTrue(error.traceId.isNotBlank())      // support asks for this field; the contract test keeps it real
    }
}
```

The discipline the test enforces: when the backend changes the payload, the recorded fixture is re-recorded, the diff is reviewed like code, and the DTO change is a data-layer PR -- not a production crash discovered by a screen. A hand-written stub would have kept passing forever; the recorded fixture is the reason the test can catch a schema change (the exact scenario T-04 asks for as evidence).

MockWebServer joins the contract test when the claim under test is the HTTP stack itself -- headers, status handling, timeout paths -- rather than pure decoding:

```kotlin
@Test
fun `auth interceptor - attaches bearer token from session`() = runTest {
    val server = MockWebServer()
    server.enqueue(MockResponse().setBody(fixtureText("/fixtures/feed_v3.json")).setResponseCode(200))
    server.start()
    val client = buildClient(baseUrl = server.url("/"), session = FakeSession(token = "tok-1"))

    client.feed().first()

    val recorded = server.takeRequest()
    assertEquals("Bearer tok-1", recorded.getHeader("Authorization"))
    server.shutdown()
}
```

### 3.5 Error mapping: every reason reachable

The mapping table -- transport outcome to `ErrorReason` to retryability -- is a decision table with a test per row (T-03). The MockWebServer lines are one row each; the mapping function is asserted directly for the rest:

```kotlin
private fun reasonFor(code: Int, body: String): ErrorReason = when (code) {
    in 500..599 -> ErrorReason.Network.Server(code)
    404 -> ErrorReason.Content.NotFound
    429 -> ErrorReason.Network.RateLimited
    401 -> ErrorReason.Auth.Expired
    else -> ErrorReason.Network.Unreachable          // default stays honest: unknown is unreachable, not fatal
}

class ErrorReasonMappingTest {
    @Test fun `500 maps to retryable Server`() {
        assertTrue(reasonFor(503, "").canRetry)
    }
    @Test fun `404 maps to non-retryable NotFound`() {
        assertFalse(reasonFor(404, "").canRetry)
    }
    @Test fun `malformed body maps to decoding error, not crash`() {
        val result = runCatching { decodeFeed("{ not json") }
        assertTrue(result.exceptionOrNull() is SerializationException)
    }
}
```

The `canRetry` assertions are the ones the UI depends on: a retryable reason shows a retry button, a fatal reason shows a support link. Mapping 503 to a fatal reason here would strand users on an error screen with no way forward -- and only this test would have caught it, because the e2e path never hits a 503 on demand.

### 3.6 Migrations: schema bumps are tested, not hoped for

T-06: every schema bump ships a migration test that validates the migrated schema and asserts data survival. The test runs instrumented with `MigrationTestHelper` because it must execute real SQLite:

```kotlin
// :core:data  androidTest/ArticleDatabaseMigrationTest.kt
@RunWith(AndroidJUnit4::class)
class ArticleDatabaseMigrationTest {
    private val helper = MigrationTestHelper(
        InstrumentationRegistry.getInstrumentation(),
        ArticleDatabase::class.java,
    )

    @Test
    fun `migrate 4 to 5 - saved flag backfilled to false, rows survive`() {
        helper.createDatabase(DB_NAME, 4).use { old ->
            old.execSQL("INSERT INTO articles (id, title, saved) VALUES ('a1', 'old title', NULL)")
        }

        val db = helper.runMigrationsAndValidate(DB_NAME, 5, true, MIGRATION_4_5)

        val row = db.query("SELECT saved FROM articles WHERE id = 'a1'").use { it.moveToFirst() }
        assertEquals(0, row.getInt(0))          // the backfill the migration promised, on real SQLite
    }
}
```

`runMigrationsAndValidate` checks the resulting schema against the entity definitions -- it fails when a column is missing, mis-typed, or the entity and migration disagree, which is the failure mode that otherwise ships and crashes on first launch after update. The data-survival assertion is what the migration log cannot tell you: rows read after migration must still be there, including the ones with `NULL` in the old column, because those are exactly the rows that break unguarded code.

## 4. Compose UI testing

### 4.1 Semantics are the contract

A Compose test talks to the semantics tree, not to pixels: every assertion in this section survives a theme change, a font change, a device change. The setup that makes tests writable and stable is (a) `testTagsAsResourceId` on, so `testTag` values are addressable, and (b) a tag convention that includes state:

```kotlin
// The app: semantics enabled exactly once, at the root
@Composable
fun ArticleListScreen(state: ArticleListState, onRetry: () -> Unit, modifier: Modifier = Modifier) {
    Column(modifier = modifier.semantics { testTagsAsResourceId = true }) {
        when (state) {
            is ArticleListState.Loading -> CircularProgressIndicator(Modifier.testTag("list_loading"))
            is ArticleListState.Error -> {
                Text(stringResource(state.reason.messageRes()), Modifier.testTag("list_error_message"))
                Button(onClick = onRetry, Modifier.testTag("list_retry")) { Text(stringResource(R.string.retry)) }
            }
            is ArticleListState.Ready -> LazyColumn(Modifier.testTag("list_ready")) {
                items(state.items, key = { it.id }) { ArticleRow(it, Modifier.testTag("article_row_${it.id}")) }
            }
        }
    }
}
```

The convention that pays off in every test below: tags name the widget and its role (`list_error_message`, not `error_msg_2`), dynamic content interpolates a stable key (`article_row_${it.id}`), and tags live next to the composable they name -- a tag file divorced from the tree drifts exactly like a fixture file does.

### 4.2 The first assertions: state renders, interaction pokes

```kotlin
// :feature:articles  androidTest/ArticleListScreenTest.kt
@RunWith(AndroidJUnit4::class)
class ArticleListScreenTest {
    @get:Rule val rule = createComposeRule()

    @Test
    fun `ready state - rows display titles with content descriptions`() {
        rule.setContent { AppTheme { ArticleListScreen(state = ArticleListState.Ready(sampleItems), onRetry = {}) } }

        rule.onNodeWithTag("list_ready").assertExists()
        rule.onNodeWithText("Kotlin 2.1 released").assertIsDisplayed()
        rule.onNodeWithContentDescription("Save article").assertExists()
    }

    @Test
    fun `error state - message and retry visible, tap retry pokes callback`() {
        var retryPokes = 0
        rule.setContent {
            AppTheme {
                ArticleListState.Error.Retryable(ErrorReason.Network.Unreachable).let { s ->
                    ArticleListScreen(state = s, onRetry = { retryPokes++ })
                }
            }
        }

        rule.onNodeWithTag("list_error_message").assertIsDisplayed()
        rule.onNodeWithTag("list_retry").performClick()

        assertEquals(1, retryPokes)      // the callback contract, not the ViewModel internals
    }
}
```

The `retryPokes` counter asserts the screen-to-owner contract: the screen's job is to surface state and forward intent; the ViewModel's reaction is proven by section 2.5. A test that drives a real ViewModel here couples two layers' tests and inherits the fake-repo setup for zero extra coverage.

### 4.3 Synchronization: the rules that delete flake

Compose tests auto-synchronize with recomposition -- the frame clock is paused while assertions run -- but three situations break the auto-sync, and each has a rule:

| Situation | Auto-sync | Rule |
|-----------|-----------|------|
| Recomposition from your own code | Works | `onNodeWithText(...).assertIsDisplayed()` is safe directly after `setContent` |
| Animation running (infinite `rememberInfiniteTransition`, `AnimatedVisibility`) | Blocks `awaitIdle` forever | Drive with `mainClock` (below) |
| Work on other dispatchers (disk, network, Coil load) | Not seen by the test clock | Idle resources (4.4) or `waitUntil` with a semantics condition |

```kotlin
@Test
fun `error banner animates in - mainClock drives frames, no real time`() {
    rule.mainClock.autoAdvance = false                        // take the frame clock
    rule.setContent { AppTheme { ArticleListScreen(state = fatalState, onRetry = {}) } }

    rule.mainClock.advanceTimeBy(250)                         // exactly the animation's duration
    rule.onNodeWithTag("list_error_message")
        .assertIsDisplayed()                                  // frame-accurate, zero wall-clock dependence

    rule.mainClock.autoAdvance = true                         // restore before anything else asserts
}
```

The grep behind gate T-08 is mechanical and final: `grep -r "Thread.sleep" src/androidTest` must return nothing. Every sleep replaced by `mainClock.advanceTimeBy` or `waitUntil` is a flake deleted, because the test stops racing the frame clock and instead steps it.

`waitUntil` is the tool for conditions the test cannot force -- it polls a predicate against the semantics tree with a timeout, so it fails with a readable message instead of hanging:

```kotlin
@Test
fun `image loads asynchronously - row shows placeholder until loaded`() {
    rule.setContent { AppTheme { ArticleListScreen(state = readyState, onRetry = {}) } }

    rule.waitUntil(timeoutMillis = 5_000) {
        rule.onAllNodesWithTag("article_image_loaded_${sampleItems[0].id}").fetchSemanticsNodes().isNotEmpty()
    }
    rule.onNodeWithTag("article_image_loaded_${sampleItems[0].id}").assertIsDisplayed()
}
```

### 4.4 Idle resources: teach the test about Coil and friends

Async work outside Compose (image loading, prefetch) does not register with the test's idle detector automatically. The pattern: an `IdlingResource` adapter around the loader, registered for the test, keeping the suite deterministic without sleeps:

```kotlin
// androidTest/ImageLoaderIdlingResource.kt
class CoilIdlingResource(private val imageLoader: ImageLoader) : IdlingResource {
    private val callbacks = mutableListOf<IdlingCallback>()
    override val isIdleNow: Boolean
        get() = imageLoader.memoryCache.keys.isEmpty() || !imageLoader.executors.any { it.runningJobs > 0 }

    override fun registerIdleTransitionCallback(callback: IdlingCallback) { callbacks += callback }
}

// In the test rule setup:
@Before fun setUp() {
    val loader = ImageLoader(context) { /* test config: no disk cache, deterministic decoder */ }
    idleResource = CoilIdlingResource(loader)
    rule.registerIdleTransitionCallback(idleResource)
}
```

The honest caveat, worth keeping next to the code: a resource that is never idle blocks `awaitIdle` forever -- the failure is a timeout with the resource's name in it, which is a diagnostic, not a flake. If wiring an idling resource is not practical (third-party loader without hooks), `waitUntil` on a semantics condition is the fallback, and the reason is noted in the test.

### 4.5 Lists: assert what is scrolled into view

Lazy lists only compose visible items, so `onNodeWithText` fails for off-screen rows -- that is the tree behaving correctly, not the test. Scroll with an intent and assert the target:

```kotlin
@Test
fun `long feed - scrolling to a specific row brings it into view`() {
    rule.setContent { AppTheme { ArticleListScreen(state = ArticleListState.Ready(feedOf(200)), onRetry = {}) } }

    rule.onNodeWithTag("list_ready")
        .performScrollToNode(hasTestTag("article_row_${feedOf(200)[150].id}"))

    rule.onNodeWithText(feedOf(200)[150].title).assertIsDisplayed()
}
```

Two list-test rules: assert the item that the interaction targets, and never assert row count against a lazy column's semantics -- composed-children count is an implementation detail; item count is proven by the ViewModel test.

### 4.6 Navigation: one smoke per flow, on the JVM where possible

Destination wiring is testable without an emulator when the graph is a plain composable function; the smoke path in ring 4 then proves the launcher and deep-link entry once. The JVM-shape test:

```kotlin
@Test
fun `row tap - navigates to detail with the tapped id`() {
    var navigatedTo: ArticleId? = null
    rule.setContent {
        AppTheme {
            ArticleListRoute(
                onOpen = { navigatedTo = it },
                state = ArticleListState.Ready(sampleItems),
            )
        }
    }

    rule.onNodeWithTag("article_row_${sampleItems[0].id}").performClick()

    assertEquals(ArticleId(sampleItems[0].id), navigatedTo)
}
```

The navigation itself (that `ArticleRoute(id)` resolves, that back stack behaves) is asserted once per feature in the instrumented smoke test; the per-row callback contract is asserted here, where it runs in milliseconds. R-AND-04 and R-AND-09 govern the event consumption the screen side must implement; section 2.6 tested the ViewModel side of the same channel.

## 5. Flow testing patterns

The mechanics -- `TestScope`, virtual time, collector ordering -- are taught in `coroutines-and-flow-depth.md` sections 13 and 20; this section is the pattern catalog that sits on top: what to assert for each flow type, and the two conflations that produce wrong assertions rather than failed ones.

### 5.1 StateFlow: assert the value and the transitions, in that order

A `StateFlow` always has a current value and conflates. The Turbine-style collector gives you both -- `awaitItem()` for transitions and a trailing value assertion for the resting state:

```kotlin
@Test
fun `theme selection - StateFlow transitions through the choice`() = testScope.runTest {
    val settings = FakeSettingsRepository()
    val vm = SettingsViewModel(settings)
    vm.theme.test {
        assertEquals(Theme.SYSTEM, awaitItem())      // StateFlow emits current value on subscribe: assert it

        vm.select(Theme.DARK)
        assertEquals(Theme.DARK, awaitItem())        // the transition, in order

        vm.select(Theme.DARK)                        // same value: no emission -- conflation by design
        expectNoEvents()
        cancelAndIgnoreRemainingEvents()
    }
}
```

The third assertion is the one that catches a broken implementation: a `MutableStateFlow` is the contract, and an accidental switch to `MutableSharedFlow(replay = 1)` changes what collectors see -- the test that asserts "no duplicate emission for the same value" documents and guards that choice.

### 5.2 Cold flows: terminal snapshots for short flows, collectors for long ones

For a flow that terminates -- a repository query, a mapped result -- the shortest sufficient assertion is a terminal operator. For a flow that runs indefinitely, use a queued collector:

```kotlin
@Test
fun `feed mapper - parses and sorts`() = runTest {
    val flow = flowOf(unsortedDtos).map { it.toDomainSorted() }

    assertEquals(expectedSorted, flow.first())       // terminal snapshot: one value, no collector machinery
}

@Test
fun `ticker - emits three then stops when scope cancels`() = testScope.runTest {
    val emitted = mutableListOf<Int>()
    val job = launch { ticker(intervalMs = 100).take(3).toList(emitted) }
    advanceTimeBy(300); advanceUntilIdle()
    job.join()

    assertEquals(listOf(0, 1, 2), emitted)           // take(3) bounds the infinite flow; the list asserts shape
}
```

The decision between the two: `first()`/`single()`/`toList(take(n))` when the flow's end is under your control in the test, `testIn`/`test {}` when the flow outlives the assertion. A test that collects an unbounded flow without `take` or cancellation is anti-pattern 7's cousin -- it does not fail, it hangs, and a hanging suite is worse than a red one.

### 5.3 Proving cancellation: the operator's promise, not just its output

`flatMapLatest` exists to cancel the previous inner flow. A test that only asserts the final value passes even if someone swaps in `flatMapConcat` -- the bug is a stale inner flow still running. Assert the cancellation:

```kotlin
@Test
fun `query change - previous inner collection is cancelled`() = testScope.runTest {
    val innerStarted = mutableListOf<String>()
    val flow = queries
        .flatMapLatest { q -> flow { innerStarted += q; emitAll(search(q)) } }

    flow.testIn(backgroundScope)
    queries.value = "a"; advanceTimeBy(50); advanceUntilIdle()
    queries.value = "b"; advanceTimeBy(50); advanceUntilIdle()

    assertEquals(listOf("a", "b"), innerStarted)     // both started...
    // ...and the assertion that matters: "a" produced no results after "b" arrived.
    // Assert via the fake's recorded completions:
    assertTrue(fakeSearch.cancelled.contains("a"))  // flatMapLatest cancelled it; flatMapConcat would not
}
```

The fake search that records `cancelled` is a two-line addition to the section 2.3 pattern: wrap the producer in a `coroutineContext[Job]?.invokeOnCompletion { cause -> if (cause is CancellationException) cancelled += query }`. The pattern generalizes: any operator whose value is cancellation semantics (`collectLatest`, `flatMapLatest`, `whileSubscribed`) gets a completion-recording fake, because the output alone cannot distinguish the right operator from the wrong one.

### 5.4 SharingStarted: collection starts and stops on the policy

`WhileSubscribed(5_000)` is a policy -- upstream collection starts on first subscriber, stops five seconds after the last one leaves. The fake upstream records collector count, and virtual time proves the timeout:

```kotlin
@Test
fun `WhileSubscribed - upstream starts on subscribe, stops 5 s after unsubscribe`() = testScope.runTest {
    val upstream = FakeUpstream()                    // counts active collectors, emits a heartbeat flow
    val state = upstream.heartbeat()
        .stateIn(this, SharingStarted.WhileSubscribed(5_000), 0)

    val collector = launch { state.collect() }       // subscriber one
    advanceUntilIdle()
    assertEquals(1, upstream.activeCollectors)       // started exactly on subscribe

    collector.cancel(); advanceUntilIdle()
    assertEquals(1, upstream.activeCollectors)       // still running: inside the 5 s grace window
    advanceTimeBy(5_001); advanceUntilIdle()
    assertEquals(0, upstream.activeCollectors)       // stopped: the policy held
}
```

This is the test that keeps a `WhileSubscribed(0)` -- renamed `Eagerly` by accident or by "it stopped working" -- from shipping: `Eagerly` would fail the fourth assertion (upstream runs forever), `Lazily` would fail the third (no grace window, restart on every re-subscribe). One test pins the exact sharing policy the battery budget assumed (LAW-09 via `../rules/android-rule-catalog.md` R-AND-57-adjacent items).

### 5.5 Conflation: know when the sequence is not the truth

The two conflation traps, stated as assertion rules:

| Trap | Wrong assertion | Right assertion |
|------|-----------------|-----------------|
| Asserting a StateFlow's emission sequence where emissions may conflate | `awaitItem()` twice expecting both intermediate values | Assert the final value; if intermediates matter, the subject is a SharedFlow or a cold flow |
| Asserting a SharedFlow's current value without a subscriber | `first()` on a no-replay SharedFlow hangs | Subscribe first (`testIn`), then act, then `awaitItem()` |

```kotlin
@Test
fun `progress updates - assert the final value, not each intermediate`() = testScope.runTest {
    val vm = DownloadViewModel(FakeDownloader())     // emits 10%, 40%, 80%, 100% in quick succession
    val collector = launch { vm.progress.test { skipItems(1) } }   // skip initial, do not count steps
    vm.start()
    advanceUntilIdle()

    assertEquals(100, vm.progress.value)             // conflation may have dropped 40%, 80% -- by design
}
```

If the intermediate steps are a real requirement (a progress bar that visibly steps), that requirement belongs to a SharedFlow with a buffer or a cold flow with `collectLatest` -- and then the sequence assertion from 5.1 applies. The pattern is: pick the flow type for the requirement, then the assertion style follows; never retrofit the assertion to whatever the current implementation happens to emit.

## 6. Flaky test elimination

R-AND-54 is the policy: a flaky test is fixed or deleted within the sprint. This section is the how -- the taxonomy of root causes, the diagnosis tree that finds which one you have, and the fix for each. Flake is not a test-quality problem; it is a determinism bug in the code under test or the harness, and the test is where the bug became observable.

### 6.1 Root cause taxonomy

| Cause | Signature in the failure | Typical code smell |
|-------|--------------------------|--------------------|
| Real time | Passes locally, fails in CI under load; failure message shows an assertion near a timing boundary | `Thread.sleep`, `delay` with real clock, `awaitIdle` during infinite animation |
| Order | Fails only when the full class or shard runs, passes alone | Shared mutable state (`object` singletons, companion fixtures), static caches, parallel test execution |
| Animation | Timeout in `awaitIdle` or a Compose test that never settles | Infinite transitions, marquee, lottie, indeterminate progress on screen during the test |
| Network | Failure messages carry socket or timeout text; passes with a VPN off | Tests hitting real endpoints, ports picked by the OS and reused, DNS differences |
| Shared environment | Fails on one CI runner flavor only | Emulator image drift, locale/timezone of the runner, file permissions |
| Resource exhaustion | `Connection refused`, `port in use`, emulator boot timeout | Fixed ports across tests, unbounded parallel emulator starts |
| Nondeterministic data | Assertion on a list fails on the order or on a duplicate | Unsorted query results, `Set` iteration order assumed stable, fixtures mutated by earlier tests |

### 6.2 The diagnosis tree

Run it top-down; each level's answer routes you to a cause and a fix. The tree assumes you can run the test standalone -- if you cannot reproduce it at all, that is itself a routing answer (level 3).

```text
Q1. Does it fail standalone, repeatedly (--rerun-toggles or 10 local runs)?
    |-- NO, never locally -> Q2 (environment or order-dependent)
    |-- YES -> Q4 (deterministic-but-wrong: a real bug or a stale expectation)
Q2. Does it pass alone in CI but fail in the full suite/shard?
    |-- YES -> ORDER cause. Bisect: run class with -Dtest.single, then pair with
    |          the neighbor class. The state that leaks is the pair's shared object.
    |-- NO  -> Q3 (environment-dependent)
Q3. Does it fail only on CI runners / only in one emulator image?
    |-- YES -> ENVIRONMENT cause. Diff: locale, timezone, SDK image, GPU mode.
    |          Pin them in the harness (6.3-env) and re-run.
    |-- NO  -> RESOURCE cause. Check ports, emulator boot, parallel shard count.
Q4. Does the failure move with retry count or machine load?
    |-- YES -> TIME cause. The assertion sits on a timing boundary; virtualize the
    |          clock (sections 2.4, 5.4) or the frame clock (4.3).
    |-- NO  -> DATA cause. The test's input or fixture mutated. Look for a
              companion-object fixture, a shared fake, an unsorted list assertion.
```

Three habits make the tree fast to walk:

- **Reproduce with repetition, not with time.** Ten cheap local runs of the single test beat one hour of waiting for CI to land on the same runner image. `./gradlew :module:test --tests "Cls" --rerun-toggles` (Gradle 7.6+: `--rerun` on the task) or a loop in the CI job.
- **Read the failure's tail, not its head.** The stack frame that matters is the last frame in test code; the framework frames above it are noise. A timing-boundary flake announces itself as "expected X, was Y" where X and Y are adjacent states.
- **One flake, one hypothesis.** A fix that touches three things ("added retry, plus a sleep, plus a try/catch") cannot be attributed when the flake returns. One cause, one fix, one re-verification.

### 6.3 Fixes per cause

Each fix removes the cause; "add a retry" is not in the list because retry hides the cause and multiplies CI minutes (the quarantine policy in 6.4 is where retries belong, and only temporarily).

| Cause | Fix |
|-------|-----|
| Time | Replace sleeps with virtual time: `TestScope` + `advanceTimeBy` for coroutines, `mainClock` for Compose frames, `waitUntil` for external conditions. Never mix real sleeps into a virtual-clock test. |
| Order | Make every fixture method-local (section 8's rule: no companion-object fixtures); reset fakes in `@BeforeEach`; if a test needs a process-wide singleton, inject it and give each test its own instance. |
| Animation | `mainClock.autoAdvance = false` plus `advanceTimeBy(duration)`; for infinite animations on screen, either drive the clock or exclude the animation from the tested subtree. |
| Network | MockWebServer with an ephemeral port per test, or a scripted fake at the repository seam. Real endpoints are a canary job's job, not a PR job's. |
| Environment | Pin what the runner varies: locale and timezone in the harness, one named emulator image per shard (section 9), GPU mode `swiftshader_indirect` for Compose on emulators. |
| Resources | Ephemeral ports (`server.start()` with port 0), bounded emulator parallelism, Gradle test JVM fork limits matching the shard budget. |
| Data | Sort before asserting or assert as a set when order is not the behavior; give every test its own fixture instance; forbid shared `var` fixture fields (enforced in review by section 8's checklist). |

The environment row deserves its one-line harness, because it is the cheapest flake killer nobody writes:

```kotlin
@Before fun pinLocaleAndTime() {
    Locale.setDefault(Locale.US)
    TimeZone.setDefault(TimeZone.getTimeZone("UTC"))
    // Same default the CI runner uses; a test that needs another zone sets it explicitly and restores it.
}
```

### 6.4 Quarantine policy: the leaky-roof rule

A quarantined test is a known-unreliable test that keeps running but cannot block merges. The policy has hard edges, because quarantine without them becomes permanent:

- **Entry requires a filed issue** with: test id, first-seen build, failing rate over the last N runs (CI keeps this if the job prints per-test results), suspected cause from the taxonomy, and an owner. No issue, no quarantine -- the test blocks until someone files it.
- **The quarantine lane runs on every CI pass but is excluded from the merge gate.** The lane exists so you keep the data: a quarantined test that starts failing 100% of the time has become a deterministic signal and moves straight back to blocking.
- **Exit within the sprint (R-AND-54).** Fix-and-promote, or delete with a note in the issue naming what will catch that behavior instead. A quarantined test older than the sprint is a policy failure reviewed in the retro, not a normal state.
- **Budget: one test per module, three per repo at any time.** Past the budget, quarantine is being used to park debt; the retro question is which module's determinism is broken, and the answer is usually one of the causes in 6.1 applied broadly.
- **Job-level retries are not quarantine.** `retry: 2` on the whole CI job re-runs everything, costs double minutes, and hides new flakes. Per-test retry belongs only in the quarantine lane, and even there it is a mitigation, not the fix.

The one-paragraph version for a team handbook: a flaky test that blocks merges slows every engineer on the repo; a flaky test in quarantine with an owner and an expiry slows nobody and disappears; a flaky test in quarantine with neither is a lie the suite tells. The gate item T-08's flake lines and FAQ Q57 both point here for the mechanics.

### 6.5 Prevention: the five harness rules

Flake elimination is mostly prevention by harness convention. Five rules, all cheap, all enforced by review:

1. **One clock, and it is fake.** Production injects `Clock` and dispatchers (R-AND-47); tests inject the test versions. A `System.currentTimeMillis()` call in test or production code fails review unless the test is the clock's own test.
2. **No shared mutable fixture state.** Method-local fixtures built by builders (section 8); fakes reset in `@BeforeEach`.
3. **Every external seam is scripted.** Network: MockWebServer or fake. Time: `Clock`. IDs: explicit, never `Random` without a seed.
4. **Deterministic ordering.** Tests assert sorted or keyed data; where iteration order is genuinely irrelevant, assert as a set and say so in the test name.
5. **The suite must be order-agnostic.** Run the full module test task with `--tests` shuffled in CI weekly (one job, cheap); it catches the order-dependent leak before it catches a release train.

## 7. Screenshot and snapshot testing

### 7.1 What Paparazzi-style testing is

Paparazzi-style tools render Compose (or classic views) on the JVM by driving Android's layoutlib -- the same renderer Android Studio uses for previews -- and write the result as an image file to compare against a committed golden. No emulator, no device, millisecond-scale per snapshot. The claim a screenshot test makes is narrow and useful: this composable, in this state, at this size and density, renders exactly the pixels we reviewed.

The three engines, and when each is the right one:

| Engine | Runs on | Best for | Cost |
|--------|---------|----------|------|
| Paparazzi (layoutlib) | JVM | Composable and view screenshots, previews as tests | Fast; does not exercise real measure/layout with platform differences |
| Robolectric Native Graphics (`@GraphicsMode(NATIVE)`) | JVM | Compose rendering closer to Skia behavior, still on JVM | Slower than layoutlib; closer to device output |
| Instrumented screenshot (emulator/device, e.g. via test rule) | Device | Full-screen verification with real fonts, dark mode, per-device quirks | Slowest; golden churn across devices -- use sparingly (section 9) |

R-AND-53 scopes the requirement to critical components: the design-system set and the state variants of primary screens. It is not a mandate to snapshot every screen at every density -- that suite's golden churn becomes a review tax (7.4).

### 7.2 The test shape

```kotlin
// :core:designsystem  test/ComponentSnapshotTest.kt
class ComponentSnapshotTest {
    @get:Rule val paparazzi = Paparazzi(
        deviceConfig = DeviceConfig.PIXEL_5.copy(fontScale = 1f),
        theme = "android:Theme.Material.Light.NoActionBar",
    )

    @Test
    fun `article card - default state`() {
        paparazzi.snapshot {
            AppTheme {
                ArticleCard(article = articleFixture(1), onClick = {})
            }
        }
    }

    @Test
    fun `article card - dark mode`() {
        paparazzi.snapshot("dark") {
            AppTheme(darkTheme = true) {
                ArticleCard(article = articleFixture(1), onClick = {})
            }
        }
    }

    @Test
    fun `error banner - long message wraps, no truncation`() {
        paparazzi.snapshot {
            AppTheme { ErrorBanner(message = longLocalizedMessage) }   // fixture text, not lorem ipsum
        }
    }
}
```

Three workflow commands, and the discipline around them:

```text
./gradlew :core:designsystem:recordPaparazzi   # write/replace goldens -- review the diff like code
./gradlew :core:designsystem:verifyPaparazzi   # the CI check; fails on any pixel diff
./gradlew :core:designsystem:verifyPaparazzi -Ppaparazzi.ignoreScreens=...   # scoped runs for iteration
```

The `recordPaparazzi` diff in a PR is the review artifact: a designer or reviewer sees the rendered change without running the app, which is the second benefit of the suite beyond regression safety. A golden updated without a rendering change in the PR description is a red flag -- usually a library or platform upgrade that silently shifted rendering, which is exactly the kind of change that must be reviewed on purpose.

### 7.3 When it is worth it

| Snapshot target | Worth it | Why |
|-----------------|----------|-----|
| Design-system components, every variant | Yes | Small surface, slow-changing, reviewed pixel-by-pixel once; catches theme and typography drift for months |
| Primary screen states (loading/empty/error/ready) | Yes, at one reference device | The states are the contract from PF-03; the snapshot is the visual half of that contract |
| Full screens at every density and font scale | No | Golden churn outpaces review capacity; pick density matrix in section 9's device table instead |
| Screens with live data, maps, webviews | No (semantics tests instead) | Pixels are non-deterministic by nature; the semantics tree is the honest contract |
| Animations mid-frame | Rarely, and deliberately | Pin `mainClock` and snapshot a chosen frame -- only when the frame itself is a reviewed artifact |

The honest failure mode of screenshot suites is not flake, it is atrophy: goldens get stale, the suite goes red for a week, someone disables it. Prevention is scope (variants of a small component set) plus the review rule that a golden diff is a reviewed change, not a mechanical `--record` dance. Where the suite starts producing churn, cut the matrix before cutting the suite -- one reference device, dark mode, and the long-locale variant cover the majority of real regressions.

## 8. Test fixtures and builders

### 8.1 Two patterns, one rule

The object mother provides named canonical instances; the builder provides per-test variation. The rule that governs both: fixtures are method-local and built per test, never shared mutable fields (the order-cause of flake in section 6.1). A fake or fixture mutated by an earlier test is a bug that reproduces only in the full suite -- the most expensive class of bug to chase.

```kotlin
// test/fixtures/Articles.kt -- the object mother: canonical, realistic, named
object Articles {
    fun short(): Article = article { title = "Kotlin 2.1 released" }
    fun long(): Article = article { title = "A field guide to every coroutine operator you will actually use" }
    fun rtl(): Article = article { title = "\u0623\u062E\u0628\u0627\u0631 \u0627\u0644\u062A\u0642\u0646\u064A\u0629", locale = "ar" }  // real RTL script, escaped for ASCII sources
}

// The builder: defaults that are realistic, overrides that are the point of the test
fun article(block: ArticleBuilder.() -> Unit = {}): Article = ArticleBuilder().apply(block).build()

class ArticleBuilder {
    var id: Long = 1L
    var title: String = "Sample article with a plausible title"
    var publishedAt: Instant = Instant.parse("2025-03-14T09:30:00Z")
    var category: Category = Category.TECHNOLOGY
    var saved: Boolean = false
    var body: String = "Two paragraphs of realistic body text; never lorem ipsum, never empty."

    fun build(): Article = Article(
        id = ArticleId(id), title = title, publishedAt = publishedAt,
        category = category, saved = saved, body = body,
    )
}
```

The division of labor: use the builder when a field is the point of the test (`article { saved = true }` reads as the test's arrangement), and the mother when the test needs "an article" and the fields are irrelevant. Both delegate to the same defaults, so a new required field in `Article` breaks one construction site, not thirty tests.

### 8.2 Realistic data: the dimension checklist

Unrealistic fixtures produce tests that pass on fake data and fail on user data. Every fixture set covers these dimensions -- the list is the review checklist for a new fixture file:

| Dimension | Include | Catches |
|-----------|---------|---------|
| Length | Very short title (1 char), very long (300+ chars) | Truncation bugs, layout overflow, ellipsis logic |
| Unicode and RTL | Arabic, CJK, emoji, combining diacritics | Text measurement bugs, direction bugs in mixed text |
| Numbers | ids 1 and 1_000_000, negative where legal, zero | Ordering, int overflow, off-by-one in paging |
| Empty and duplicate | Empty list, list with duplicate ids, duplicate titles | Dedup logic, empty-state handling, key collisions in `LazyColumn` |
| Time | Same-day timestamps, cross-midnight, far past/future, DST boundary | Sorting, grouping by day, relative-date formatting |
| Recursion of domain | Self-referencing category (category that maps to fallback) | The mapping fallback from section 3.5 |

The realism rule for text: every string a user could see is written as if a user would see it. `body = "Two paragraphs of realistic body text"` is the floor; the RTL and length dimensions are what actually break Compose layouts on real devices, which is why they are fixture dimensions and not test-time thoughts.

### 8.3 JSON fixtures: named, versioned, recorded

The contract fixtures from section 3.4 follow the same discipline, with two additions because they cross a trust boundary:

- **Naming encodes version and scenario:** `feed_v3.json`, `feed_v3_empty.json`, `error_rate_limit.json`. A test that decodes `feed.json` knows nothing about which shape it asserts; a test that decodes `feed_v3.json` fails the day the API bumps to v4, which is the point (R-AND-52).
- **Recorded, then reviewed.** Fixtures are captured from the real service and committed after diff review. The diff is the API change, seen in a PR instead of in a crash report.

```text
src/test/resources/fixtures/
  feed_v3.json              # 42 articles, mixed categories, one uncategorized, one with null subtitle
  feed_v3_empty.json        # 200 with an empty list -- the empty-state contract
  feed_v3_malformed.json    # truncation at 4096 bytes -- for the decode-failure path
  error_rate_limit.json     # 429 body with traceId
  error_not_found.json      # 404 body
```

The `malformed` fixture exists because "what does our decoder do with garbage" is a behavior, not an accident; it pairs with the decode-failure test in section 3.5. One fixture per named scenario, and the empty/malformed/error variants are not optional -- they are the rows of the error-mapping table, as fixtures.

## 9. CI emulator strategy

### 9.1 The lanes

CI runs three lanes, in order of speed; a PR gates on the first two and the third runs on a schedule:

```text
Lane A (every PR):      JVM tests -- testDebugUnitTest across modules, parallel by module
Lane B (every PR):      instrumented suite on emulators -- androidTest, sharded (9.4)
Lane C (nightly):       full device matrix + canary against a staging backend + screenshot verification
```

Lane A blocks merges alone; Lane B blocks merges when green; Lane C reports drift (device-matrix regressions, API changes on staging) without blocking a PR that did not touch the surface. The mapping to the pyramid: Lane A carries rings 1-2, Lane B carries ring 3 plus the smoke and migration tests of ring 4, Lane C is where broader ring-4 matrices live without taxing every PR.

### 9.2 Managed devices: the emulator is configuration, not a machine

Gradle Managed Devices build the emulator from a block in build.gradle, cache the snapshot, and run the same image locally and in CI -- the "environment cause" of flake (section 6.1) dies when the image stops varying:

```kotlin
// build.gradle.kts (module)
android {
    testOptions {
        managedDevices {
            devices {
                maybeCreate<com.android.build.api.dsl.ManagedVirtualDevice>("api34").apply {
                    device = "Pixel 5"
                    apiLevel = 34
                    systemImageSource = "aosp-atd"   // Automated Test Device: trimmed image, faster boot
                }
            }
            groups {
                maybeCreate("phone").devices.add("api34")
            }
        }
    }
}
```

The `aosp-atd` image source is the default for test fleets: it removes the parts of the system image that tests do not use (Play Store, some HALs), boots faster, and reduces the runner-variety flake. `google-atd` replaces it when a test needs Google Play services. For most suites the choice is "ATD unless a test genuinely needs GMS", and the one test that needs GMS is a Lane C test.

### 9.3 Caching: minutes come back from three places

| Cache | What it saves | Key |
|-------|---------------|-----|
| Gradle caches (~/.gradle) | Dependency and configuration time | Lockfile hash + Gradle version |
| Build outputs and test results | Incremental compilation, up-to-date test tasks | Branch + source hash; restore across branches |
| AVD/managed-device snapshot | Emulator boot time (the largest instrumented-lane cost) | device config hash -- AGP keys it for you |

The AVD cache is the one worth quoting: a cold emulator boot is 1-3 minutes per device per run; a cached snapshot boots in seconds. The CI job caches the AVD directory keyed on the managed-device block, so a device-config change (a new API level) invalidates once and every subsequent run boots warm.

### 9.4 Sharding and parallelism

The instrumented lane shards by module first (natural boundaries, no test coordination), then by class count within the largest module. Two rules keep sharding honest:

- **Shard on stable keys.** Sharding by a flaky key (test duration of the last run) reshuffles when tests flake, which makes flake look random across shards. Shard by module and class name.
- **A shard that is slow, not a shard that is flaky.** When one shard is the straggler, split its largest class file, not the whole matrix -- the straggler is usually one large test class, and splitting by class keeps the unit of retry meaningful.

### 9.5 The quarantine lane in CI

Section 6.4 defines the policy; CI is where it becomes configuration:

```text
Lane B1 (gate):      androidTest --groups nonQuarantined   -- blocks merge, no retries
Lane B2 (quarantine): androidTest --groups quarantined     -- runs, reports, retries up to 2x per test
```

Implementation notes that matter in review of the CI config itself: the quarantine list lives in one file in the repo (reviewed like code, with the issue link beside each name), both lanes run on the same device image so a quarantine-lane-only failure is a real signal, and the gate lane never retries -- a retry there is a flake the policy says gets fixed, and hiding it in a retry hides it from the taxonomy.

### 9.6 Choosing the device matrix

| Purpose | Devices | Where |
|---------|---------|-------|
| Merge gate | One: latest API, ATD image, Pixel-5 profile | Lane B, every PR |
| Minimum-API coverage | One: `minSdk` (the oldest supported) | Lane C, nightly |
| Orientations, font scale, dark mode | The merge-gate device with varied config | Screenshot suite + a Compose config test |
| Form factors | Tablet profile when a layout targets it | Lane C, before the form factor ships |

The default answer is "one device in the gate" -- a matrix in the merge gate multiplies minutes and flake surface for bugs the nightly catches just as well. Grow the matrix only when a matrix-level bug has actually been caught once (the tablet layout, the minSdk crash) and the nightly cadence is demonstrably too slow for that class of change.

### 9.7 Capturing failures so diagnosis is possible

A CI-only flake that leaves no artifacts is undiagnosable -- the tree in 6.2 starts with reproduction, and artifacts are what make reproduction possible from the desk. Every instrumented lane captures on failure:

- logcat for the test run (truncated to the failing test's window),
- screen recording or a final-frame screenshot,
- the emulator's `dumpsys` summary (memory, ANR traces) for the crash-shaped failures,
- the JUnit XML with per-test durations -- the input for shard rebalancing and flake-rate tracking.

The flake-rate tracking is the quiet payoff: per test, failures divided by runs over a rolling window. It is the number that drives the quarantine budget of section 6.4, and it catches a slow rot (a test at 4% flake) before it catches a merge breakage.

## 10. Coverage honesty

### 10.1 What coverage hides

Line coverage answers one question: did this line execute during some test. It does not answer whether anything was asserted, whether the assertion could fail, or whether the interesting branches were both taken. The three standard illusions:

| Illusion | Shape | What actually happened |
|----------|-------|------------------------|
| Executed but unasserted | A test runs the code path and asserts only "no exception" | The line is covered; a removed `return` would not be caught by this test |
| Branch covered by a fake | The path runs against a fake whose behavior differs from production | Coverage says tested; the production path is not |
| Both branches via one test | A `when` hit by data that covers two arms incidentally | Fragile: refactoring the data breaks the branch silently |

The honest reading: coverage is a gap detector, not a quality metric. Its useful signal is the floor ("this module has no test at all") and the map ("these branches never execute in the suite"). Its useless signal is the ceiling ("80% covered, therefore tested").

### 10.2 Configuring Kover to see branches, not lines

```kotlin
// build.gradle.kts (root)
plugins { id("org.jetbrains.kotlinx.kover") version "0.9.1" }

kover {
    reports {
        verify {
            rule("branch coverage") {
                bound { minValue = 60 }        // a floor, not a goal: see 10.4
            }
        }
    }
}

// The command the gate runs, per module:
// ./gradlew :feature:articles:koverHtmlReport :feature:articles:koverVerify
```

The floor lives per module, not per repo: a design-system module with mostly declarative composables and a pricing module of pure rules have different honest floors, and a repo-wide number lets one module hide behind another. The floor's only job is to catch the untested module and the new code that landed without tests; it is not reviewed upward ("can we make it 80?") because that question produces weak tests, not more testing.

### 10.3 Mutation-style spot checks

A mutation test changes the code and asks: did any test fail? Full mutation tooling is expensive; the spot check is manual, ten minutes, and answers the question coverage numbers cannot. The ritual: pick one module per week, apply each mutation below to one site, run the module's tests, record caught or missed.

| Mutation | Apply to | A good suite... |
|----------|----------|-----------------|
| Flip a boolean condition | `if (result.canRetry)` | has a test per branch (T-03's reason-to-test mapping) |
| Swap an operator | `>=` to `>` in a threshold | has a boundary test exactly at the threshold value |
| Delete an early return | the stale-fallback guard in the repository | fails the stale-fallback test from section 3.3 |
| Change a constant | debounce `300L` to `3_000L` | fails the virtual-time test from section 2.4 |
| Reorder a list construction | sort ascending to descending | fails the ordering assertion in the DAO test |
| Return null where a value is guaranteed | a mapper's non-null branch | fails a test that exercises the mapper, not a compile error |
| Remove an emission | one `send` in an event channel | fails the `expectNoEvents`-adjacent event test from section 2.6 |

Two records make the spot check durable: which mutation was missed (that is a concrete test to write this sprint -- the gap is now known, not vague), and which mutations are systematically missed per module (that is a suite-shape problem, usually "the module's tests assert happy paths only"). The spot check is the cheapest honest audit of a suite, because it audits the assertions rather than the lines.

### 10.4 The one-paragraph policy

Coverage floors are set per module, at the number the module's honest tests already achieve, and only rise when tests rise -- never by deleting code from the report or by adding assertion-free tests, both of which are visible in review and both of which fail the gate's evidence standard. The mutation spot check runs weekly with one module and one table row per sitting; its output is one test or one confirmed-sound module per week, which is the pace at which coverage becomes honesty instead of theater.

## 11. Anti-pattern gallery

Ten tests seen in review, each with the failure it causes and the fix. The gallery is not about style: every item here is a test that either passes for the wrong reason, fails for the wrong reason, or fails to catch the bug it exists to catch. Section numbers point back to the pattern that replaces the anti-pattern.

### 11.1 The sleep-based ViewModel test

```kotlin
// BAD
@Test
fun `loads articles`() {
    val vm = ArticleListViewModel(RealRepo())          // real repo: also a network dependency, see 11.6
    vm.refresh()
    Thread.sleep(800)                                  // "long enough on my machine"
    assertEquals(3, vm.state.value.items.size)
}
```

Why it fails: the sleep races the coroutine dispatcher. It passes on a fast laptop and fails on a loaded CI runner -- the time cause from section 6.1 -- and it can never be made long enough without making the suite slow enough to matter.

```kotlin
// GOOD
@Test
fun `loads - emits Loading then Ready`() = testScope.runTest {
    val repo = FakeArticleRepository()
    repo.feed.value = listOf(articleFixture(1), articleFixture(2), articleFixture(3))
    val vm = ArticleListViewModel(repo, dispatchers, clock, SavedStateHandle())
    val states = vm.state.testIn(backgroundScope)

    advanceUntilIdle()

    states.assertSequence(ArticleListState.Loading, ArticleListState.Ready(repo.feed.value))
}
```

The fix is the section 2.2 harness: virtual time instead of real time, a fake instead of a real dependency, an ordered sequence instead of a snapshot. Gate T-02 greps for exactly this shape.

### 11.2 The interaction-only test

```kotlin
// BAD
@Test
fun `retry works`() {
    val repo = mockk<ArticleRepository>()
    every { repo.refresh() } returns LoadResult.Success(Unit)
    val vm = ArticleListViewModel(repo, dispatchers, clock, SavedStateHandle())
    vm.retry()
    verify(exactly = 1) { repo.refresh() }             // asserts the mock was poked; asserts nothing about state
}
```

Why it fails: the test pins the implementation's call pattern, not its behavior. Refactoring `retry()` to go through a use case keeps user-visible behavior identical and fails this test -- and the reverse is worse: a retry that emits a broken state sequence still passes.

```kotlin
// GOOD
@Test
fun `retry after network failure - state returns to Ready`() = testScope.runTest {
    val repo = FakeArticleRepository()
    repo.refreshError = LoadResult.Failure(ErrorReason.Network.Unreachable, canRetry = true)
    val vm = ArticleListViewModel(repo, dispatchers, clock, SavedStateHandle())
    val states = vm.state.testIn(backgroundScope)
    vm.retry(); advanceUntilIdle()

    states.assertThat().itemAt(1).isInstanceOf(ArticleListState.Error.Retryable::class.java)

    repo.refreshError = null
    vm.retry(); advanceUntilIdle()

    states.assertThat().itemAt(2).isEqualTo(ArticleListState.Ready(repo.feed.value))
}
```

State assertions first; `refreshCalls` (a plain counter on the fake, section 2.3) only where the count is the contract -- single-flight is the example where it is.

### 11.3 The reflection test

```kotlin
// BAD
@Test
fun `internal cache is populated`() {
    val repository = ArticleRepositoryImpl(remote, local, dispatcher)
    repository.refresh()

    val cacheField = ArticleRepositoryImpl::class.java.getDeclaredField("cache")
    cacheField.isAccessible = true
    val cache = cacheField.get(repository) as MutableMap<ArticleId, Article>

    assertEquals(3, cache.size)                        // asserts a private implementation detail
}
```

Why it fails: the test survives every behavioral regression that keeps the field populated and breaks on every rename. It is coverage theater: the line executed, the assertion cannot fail for a reason a user would notice.

```kotlin
// GOOD
@Test
fun `after refresh - observeFeed serves the refreshed rows`() = testScope.runTest {
    val repository = ArticleRepositoryImpl(remote, local, dispatcher)
    remote.respondWith(LoadResult.Success(fixture))
    repository.refresh()

    val rows = (repository.observeFeed("").first() as LoadResult.Success).data

    assertEquals(fixture.map { it.toDomain() }, rows)  // behavior through the public API only
}
```

Public API assertions survive refactors that preserve behavior and fail on refactors that do not -- which is the definition of a test worth keeping.

### 11.4 The feature-tour test

```kotlin
// BAD
@Test
fun `articles feature works`() {
    vm = ArticleListViewModel(repo, ...)               // 80 lines below:
    vm.refresh()                                       // load, filter, save, retry, error, navigate,
    // ... 12 assertEquals across 4 different behaviors ...  // each sharing one arrangement
}
```

Why it fails: the first failed assertion hides the rest, so fixing one bug reveals the next on the following CI run -- the suite reports one bug per run, and every run is red until the fourth fix. It also fails its name: "works" asserts nothing.

```kotlin
// GOOD: four tests, one behavior each, named as sentences
@Test fun `loads - emits Loading then Ready`() = ...
@Test fun `filter narrows results - Ready carries filtered list`() = ...
@Test fun `save persists - observeSaved carries the row`() = ...
@Test fun `retry after failure - Ready again`() = ...
```

One behavior per test, one arrangement per behavior. The cost is duplicated setup; the cure is the harness (section 2.2) and the fixtures (section 8), not a mega-test.

### 11.5 The companion-object fixture

```kotlin
// BAD
companion object {
    val sharedArticles = mutableListOf(articleFixture(1), articleFixture(2))  // one list, every test
}
@Test fun `filter narrows results`() { sharedArticles += articleFixture(3); /* ... */ }
```

Why it fails: test order and parallelism determine the list's contents. Passes alone, fails in the suite, fails differently per shard -- the order cause of flake (section 6.1), and the classic "green locally, red on CI" ticket.

```kotlin
// GOOD
@Test
fun `filter narrows results`() {
    val articles = mutableListOf(articleFixture(1), articleFixture(2), articleFixture(3))
    // method-local: the test owns its data, order cannot touch it
}
```

The rule is mechanical: no mutable fixture state above a test method. Fakes get reset in `@BeforeEach` when they must survive class-level setup; fixtures never do.

### 11.6 The e2e business-rule test

```kotlin
// BAD
@RunWith(AndroidJUnit4::class)
class PricingLogicTest {
    @Test
    fun `bulk discount applies at five items`() {
        ActivityScenario.launch(MainActivity::class.java)   // boots the app on an emulator
        onView(withId(R.id.cart)).perform(click())         // UI dance to reach a pure function
        onView(withId(R.id.qty)).perform(typeText("5"))
        onView(withId(R.id.total)).check(matches(withText("45.00")))
    }
}
```

Why it fails: 30 seconds of emulator boot and UI driving to reach a rule that is a pure function. Every layer between the tap and the rule can break the test -- and each break looks identical from the outside, so the suite cannot tell you which layer moved. It is also the slowest possible home for a rule that needs six more cases (three items, boundary, negative, locale).

```kotlin
// GOOD
@Test
fun `bulk discount applies at exactly five items`() {
    assertEquals(Price(45.00), PricingPolicy.bulkDiscount(Price(50.00), quantity = 5))
}
@Test
fun `discount boundary - four items pay full price`() {
    assertEquals(Price(40.00), PricingPolicy.bulkDiscount(Price(50.00), quantity = 4))
}
```

Ring 1, milliseconds, every boundary case. The e2e layer keeps one smoke path that touches the pricing screen, not one test per pricing rule (section 1.2, first row).

### 11.7 The assertion-free smoke

```kotlin
// BAD
@Test
fun `app launches`() {
    ActivityScenario.launch(MainActivity::class.java)
    // ...and nothing else. No assertion, no observation.
}
```

Why it fails: the test exercises launch code and asserts nothing, so it passes for any launch that does not hard-crash -- including a launch that renders a blank screen, loses the saved state, or shows the wrong destination. Meanwhile it costs a full emulator boot in Lane B for zero signal. A test with no assertion is not a test; it is a slow log line.

```kotlin
// GOOD
@Test
fun `cold start - home destination shows and saved tab is restored`() {
    ActivityScenario.launch<MainActivity>(intentWithTab("saved"))

    Espresso.onView(ViewMatchers.withId(R.id.saved_list))
        .check(ViewAssertions.matches(ViewMatchers.hasMinimumChildCount(1)))

    ActivityScenario.launch<MainActivity>(Intent())   // relaunch: simulate process recreation
    Espresso.onView(ViewMatchers.withId(R.id.saved_list))
        .check(ViewAssertions.matches(ViewMatchers.isDisplayed()))
}
```

Every test asserts at least one observable outcome. The smoke path earns its emulator cost by asserting what only an instrumented test can see: cold-start behavior, state restoration across process recreation, the deep-link entry from section 1.4.

### 11.8 The order-sensitive list assertion

```kotlin
// BAD
@Test
fun `feed loads`() {
    val result = (repo.observeFeed("").first() as LoadResult.Success).data

    assertEquals(listOf("alpha", "beta", "gamma"), result.map { it.title })
    // passes only if the DAO happens to return rows in insertion order
}
```

Why it fails: SQLite returns rows in whatever order the query plan picks; the test encodes an accident. It passes until a schema change, a new index, or an engine update reorders rows -- then it fails, and the failure looks like a production bug because the assertion is about order nobody promised.

```kotlin
// GOOD
@Test
fun `feed loads - sorted by publishedAt descending, dedup by id`() = runTest {
    dao.upsertAll(listOf(articleEntity(1, publishedAt = 100), articleEntity(2, publishedAt = 200)))
    val result = (repo.observeFeed("").first() as LoadResult.Success).data

    assertEquals(listOf(2L, 1L), result.map { it.id })          // the order the query promises: explicit
    assertEquals(2, result.map { it.id }.distinct().size)       // the dedup the repository promises: explicit
}
```

If order is not part of the behavior, assert as a set (`assertEquals(expected.toSet(), actual.toSet())`) and say so in the test name; if it is, sort explicitly before inserting so the test proves the sort, not the storage accident. Section 6.3's data row is this fix, stated as policy.

### 11.9 The brittle text-node Compose test

```kotlin
// BAD
@Test
fun `error shows retry`() {
    rule.setContent { AppTheme { ArticleListScreen(fatalState, onRetry = {}) } }

    rule.onNodeWithText("OK").performClick()          // "OK"? the button says "Retry"... today
}
```

Why it fails: the matcher rides the localized string. A copy change, a translation, or a second screen reusing "OK" breaks or redirects the test -- and when two nodes match, `onNodeWithText` throws "multiple nodes" only some of the time, depending on what is composed. The failure message names neither the copy change nor the real bug.

```kotlin
// GOOD
@Test
fun `error shows retry`() {
    rule.setContent { AppTheme { ArticleListScreen(fatalState, onRetry = {}) } }

    rule.onNodeWithTag("list_retry")                  // tag from section 4.1: structural, translation-proof
        .assertIsDisplayed()
        .performClick()
}
```

Semantics and tags are the contract (R-AND-51); strings are content. Use `onNodeWithText` when the rendered string is itself the behavior (a formatted date, a price), and tags for everything a user interacts with.

### 11.10 The golden-master drift

```kotlin
// BAD: two test classes, two hand-copies of the same arrangement
class ArticleListViewModelTest {
    private fun makeVm() = ArticleListViewModel(FakeRepo(listOf(articleFixture(1))),
        TestDispatchers(), Clock.fixed(TIME, UTC), SavedStateHandle(mapOf("query" to "")))
}
class ArticleListViewModelEventsTest {
    private fun makeVm() = ArticleListViewModel(FakeRepo(listOf(articleFixture(9))),   // drifted: id 9, no query
        TestDispatchers(), Clock.fixed(TIME, UTC), SavedStateHandle())
}
```

Why it fails: the two classes test the same ViewModel against two quietly different worlds. When the arrangement in one class is updated (new required constructor arg, changed fixture shape) and the other is not, the suite reports a bug in the class that was updated and none in the one that was not -- the false-positive/negative pair that teaches engineers to distrust the suite.

```kotlin
// GOOD: one harness, shared by every test class in the module
class ArticleListViewModelTest { private val harness = ArticleListHarness() }
class ArticleListViewModelEventsTest { private val harness = ArticleListHarness() }

class ArticleListHarness {                        // the single arrangement: section 2.2's harness, extracted
    val repo = FakeArticleRepository()
    val testScope = TestScope(StandardTestDispatcher())
    fun vm(query: String? = null) = ArticleListViewModel(
        repo, TestDispatchers(), Clock.fixed(Instant.ofEpochMilli(1_000), ZoneOffset.UTC),
        SavedStateHandle(mapOf("query" to query)),
    )
}
```

The harness is to ViewModel tests what the object mother is to fixtures: one definition, many users, zero drift. The smell to grep for in review is a constructor call for the subject appearing in more than one test file -- extract the harness before the second copy lands.

## 12. Verification checklist

The pass/fail list for this file's subject. Items cite the section that carries the method and the gate item or rule that carries the evidence; run the named command or read the named artifact, then mark. The marks and evidence rules are the gate's own (`../checklists/android-gate-checklists.md` section 1) -- PASS needs the evidence attached, FAIL needs a fix or an exception, N/A needs a refutable reason.

### 12.1 Harness and pyramid

- [ ] **V-01** (sections 1.1-1.2, R-AND-49) Every new test sits in its home ring per the decision table; no business rule is tested only through an e2e path.
      Verify: read the new test files against the 1.2 table. Evidence: the ring placement noted in the PR description.

- [ ] **V-02** (section 2.2, T-02) The module has one ViewModel harness; tests use `TestScope` + `StandardTestDispatcher` + Turbine-style collection; no `runBlocking` with sleeps.
      Verify: `grep -rn "Thread.sleep\|runBlocking" src/test --include=*.kt`. Evidence: empty output, or a named justified hit.

- [ ] **V-03** (section 2.3) Fakes live in one `fakes/` package per module; no fake is duplicated per test class.
      Verify: read the fake locations. Evidence: one file per fake interface.

- [ ] **V-04** (section 2.1, R-AND-47) New constructors take dispatchers and `Clock` as parameters; no inline `Dispatchers.IO`/`Main` in tested subjects.
      Verify: `grep -rn "Dispatchers\." src/main --include=*.kt | grep -v DispatcherProvider`. Evidence: hits reviewed and justified or absent.

- [ ] **V-05** (section 1.4) Each feature's test list maps one-to-one to behaviors; the four UI states (loading, empty, error, ready) each have a test somewhere in rings 1-3.
      Verify: read the test names. Evidence: the mapping list in the PR.

### 12.2 ViewModel and Flow

- [ ] **V-06** (section 2.2, T-02) State-sequence assertions include the initial `Loading` and the transitions between states, not only final states.
      Verify: read the ViewModel tests. Evidence: `assertSequence`-shaped assertions visible.

- [ ] **V-07** (section 2.4, T-03) Timing behaviors (debounce, backoff, TTL) are asserted inside and outside the time window with `advanceTimeBy`.
      Verify: read the timing tests. Evidence: the boundary test per timing behavior.

- [ ] **V-08** (section 2.5, T-03) Every `ErrorReason` the code can produce has a reaching test with its retryability asserted.
      Verify: compare the sealed reasons against test names. Evidence: the reason-to-test mapping list.

- [ ] **V-09** (section 2.6) One-shot events are asserted delivered-once (`expectNoEvents` after consumption); process-death restoration is tested via a second instance.
      Verify: read the event tests. Evidence: the two tests by name.

- [ ] **V-10** (section 5.1, 5.5) `StateFlow` tests assert the resting value and guard no-duplicate-emission; no test counts intermediate emissions of a conflated flow.
      Verify: read the flow tests. Evidence: the value-based assertions.

- [ ] **V-11** (section 5.3) Cancellation-semantics operators (`flatMapLatest`, `collectLatest`) have a completion-recording fake proving the cancellation.
      Verify: read the operator tests. Evidence: the `cancelled` assertion per operator.

- [ ] **V-12** (section 5.4) `SharingStarted` policies are pinned by a test that proves start-on-subscribe and stop-after-grace.
      Verify: read the policy test. Evidence: the four assertions of the 5.4 test present.

### 12.3 Data layer

- [ ] **V-13** (section 3.2) DAO tests use in-memory Room (Robolectric or instrumented); `allowMainThreadQueries` appears in test source only.
      Verify: `grep -rn "allowMainThreadQueries" --include=*.kt | grep -v test`. Evidence: empty output.

- [ ] **V-14** (section 3.3, T-05) The repository has the single-flight test (two concurrent refreshes, one network call) and the stale-fallback test.
      Verify: read the repository test class. Evidence: the two tests by name, green.

- [ ] **V-15** (section 3.4, T-04, R-AND-52) Recorded fixtures decode through the production deserializer; fixture names encode version and scenario; the malformed and error fixtures exist.
      Verify: list `src/test/resources/fixtures/`. Evidence: the fixture paths and the green contract run.

- [ ] **V-16** (section 3.5) The transport-to-`ErrorReason` mapping has one test per row, with `canRetry` asserted.
      Verify: read the mapping tests against the table. Evidence: the row-to-test list.

- [ ] **V-17** (section 3.6, T-06) Every schema bump ships a `MigrationTestHelper` test that validates schema and asserts data survival, including the `NULL`-carrying rows.
      Verify: run the migration test task. Evidence: the migration test name, green.

- [ ] **V-18** (section 3.1, T-07) One instrumented smoke path per feature runs database and network against real engines end to end.
      Verify: run the androidTest task. Evidence: the smoke test name and device image.

### 12.4 Compose UI

- [ ] **V-19** (section 4.1, R-AND-51) `testTagsAsResourceId` is enabled once at the root; tags name widget and role; dynamic tags interpolate stable keys.
      Verify: read the screen composables. Evidence: the tag conventions visible in code.

- [ ] **V-20** (section 4.2) Screen tests assert state rendering and the callback contract; they do not drive a real ViewModel.
      Verify: read the Compose tests. Evidence: the `retryPokes`-shaped callback assertions.

- [ ] **V-21** (section 4.3, T-08) No sleeps in `androidTest`; animations are driven with `mainClock`; external conditions use `waitUntil` with semantics predicates.
      Verify: `grep -rn "Thread.sleep" src/androidTest`. Evidence: empty output.

- [ ] **V-22** (section 4.4) Async resources (image loader) are either idling-resource-wired or the test documents the `waitUntil` fallback.
      Verify: read the rule setup. Evidence: the adapter file or the documented fallback.

- [ ] **V-23** (section 4.5) List tests scroll with intent (`performScrollToNode`) and never assert composed-children counts.
      Verify: read the list tests. Evidence: the scroll-then-assert shape.

- [ ] **V-24** (section 4.6) Per-row navigation callbacks are asserted on the JVM; the graph is exercised once per flow in the smoke test.
      Verify: read both test sets. Evidence: the JVM navigation test plus the smoke path name.

### 12.5 Flake, fixtures, screenshots

- [ ] **V-25** (section 6.1-6.3) Known flake causes are absent: no sleeps, no shared mutable fixtures, no real network, no unsorted order assertions, pinned locale/timezone in the harness.
      Verify: apply the 6.3 fix table as a grep list. Evidence: the grep outputs.

- [ ] **V-26** (section 6.4, R-AND-54) Quarantined tests each have an issue with cause, owner, and expiry; the quarantine budget (one per module) is respected; the gate lane does not retry.
      Verify: read the quarantine list file and the CI config. Evidence: the issue links beside each name.

- [ ] **V-27** (section 6.5) The weekly order-agnostic run (shuffled suite) is scheduled in CI and reporting failures.
      Verify: read the CI config. Evidence: the job name and last result.

- [ ] **V-28** (section 8) Fixtures are method-local; builders carry realistic defaults; the dimension checklist (8.2) is covered by the fixture set.
      Verify: read the fixture files. Evidence: the dimensions present in fixtures.

- [ ] **V-29** (section 7, R-AND-53) Critical components have Paparazzi-style snapshots at one reference device plus dark mode; goldens are reviewed like code.
      Verify: run `./gradlew :core:designsystem:verifyPaparazzi`. Evidence: the green verify run and the golden file list.

- [ ] **V-30** (section 7.3) No full-screen multi-density golden matrices exist; the matrix lives in the nightly device table instead.
      Verify: read the screenshot test list. Evidence: the component set named and bounded.

### 12.6 CI and coverage

- [ ] **V-31** (section 9.1-9.2) CI lanes match the plan: JVM gate on every PR, instrumented gate on managed devices, matrix nightly; the ATD image is the default.
      Verify: read the CI config. Evidence: the lane definitions.

- [ ] **V-32** (section 9.3) Gradle caches, build outputs, and the AVD snapshot are cached with config-hash keys.
      Verify: read the cache steps. Evidence: the keys and the warm-boot time in the job log.

- [ ] **V-33** (section 9.7) Instrumented failures capture logcat, screenshot, and per-test durations; flake rate per test is tracked.
      Verify: read the artifact steps. Evidence: a sample artifact bundle from a red run.

- [ ] **V-34** (section 10.2) Kover branch floors are set per module at honest values; no repo-wide single threshold.
      Verify: read the build files. Evidence: the per-module bounds.

- [ ] **V-35** (section 10.3) A mutation spot check ran this month; each missed mutation became a test or a noted-sound decision.
      Verify: read the spot-check log. Evidence: the recorded rows and the follow-up test names.

- [ ] **V-36** (section 11) The anti-pattern greps pass on new code: no interaction-only tests, no reflection tests, no companion-object fixtures, no assertion-free smokes.
      Verify: reviewer pass against 11.1-11.10. Evidence: the review note naming the checked items.

### 12.7 The five-minute review pass

Before the full checklist, the pass a reviewer makes on every PR that adds tests -- it catches most of the gallery in one read:

1. **Names:** every test name is a sentence about behavior; no `test1`, no `viewModelTest`.
2. **Arrangement:** fixtures are method-local; the subject's constructor appears once per module (the drift check of 11.10).
3. **Assertions:** each test has at least one; assertions name behavior (states, values, callbacks), not internals (fields, reflection, mock verification).
4. **Time:** no sleeps anywhere; virtual time or frame clock used for anything timing-shaped.
5. **Placement:** the test is in its home ring per 1.2; a ring-4 test that touches no platform behavior is a placement bug to fix before merge.

A PR that passes the five-minute pass will usually pass V-01 to V-36; the checklist exists for the PRs where the pass found something.

### 12.8 Cross-reference map

Where each topic in this file connects to the rest of the pack:

| Topic | Short answer | Rule | Gate item | Depth here |
|-------|--------------|------|-----------|------------|
| Pyramid placement | Q47 | R-AND-49 | T-01 | 1.1-1.5 |
| ViewModel testing | Q48 | R-AND-50 | T-02, T-03 | 2.1-2.6 |
| Compose determinism | Q49 | R-AND-51 | T-08 | 4.1-4.6 |
| Platform-needing parts | Q50 | -- | T-07 | 1.2 (rows with ring 4) |
| CI flake mechanics | Q51 | R-AND-54 | T-08 | 6.1-6.5, 9.4-9.5 |
| Room migrations | Q52 | -- | T-06 | 3.6 |
| Screenshot testing | Q53 | R-AND-53 | -- | 7.1-7.3 |
| Contract testing | Q54 | R-AND-52 | T-04 | 3.4-3.5 |
| Mocking frameworks | Q55 | -- | -- | 2.3 (fakes first) |
| Evidence per screen | Q56 | -- | T-08 | 12.1-12.6 |
| Flake policy | Q57 | R-AND-54 | -- | 6.4 |
| Virtual time mechanics | -- | R-AND-50 | T-02 | `coroutines-and-flow-depth.md` sections 7, 13, 20 |

### 12.9 Summary

The testing layer's shape, in four sentences. The pyramid decides where a test lives, and the decision table in 1.2 makes the decision mechanical -- JVM first, framework-forced instrumented last, Compose semantics in between. The harness makes the cheap rings deterministic: injected dispatchers and clock, fakes over mocks, virtual time over sleeps, and one harness per module that the anti-pattern gallery's drift item keeps single. The policies keep the suite honest at scale: quarantine with expiry for flake, floors plus mutation spot checks for coverage, goldens with review discipline for pixels. The checklist in 12.1-12.6 turns all of it into marks a reviewer can verify with a command and a read -- which is the same standard every other gate in this pack holds, and the reason the test gate can sit beside them without special pleading.

### 12.10 Adoption path: retrofitting an existing suite

A greenfield repo can write its suite to this file directly; most repos inherit a suite instead. The adoption path runs in four stages, each ending in a verifiable state, and each stage is sized to be done inside one or two sprints -- an adoption that is "in progress" for a year is a stage that was never verifiable.

**Stage 1 -- stop the bleeding (one sprint).** The flake policy (6.4) goes live first: quarantine list file created, gate lane split from the quarantine lane, per-test retry removed from the gate. Nothing is rewritten yet; the suite stops lying. Verifiable state: the gate lane is red only for deterministic reasons, and every quarantined test has an issue.

**Stage 2 -- anchor the harness (one sprint).** One ViewModel harness (2.2), one fake package per module (2.3), the locale/timezone pin (6.3), and the fixture builders (8.1) land. New tests use them immediately; old tests migrate when touched. Verifiable state: a new feature's tests are written against the harness without inventing new setup, and the greps in V-02 and V-04 return clean for new code.

**Stage 3 -- close the placement gaps (one to two sprints).** The inventory pass: list every ring-4 test, apply the 1.2 table, and move down every test whose subject has a cheaper home ring. Business rules in e2e land in ring 1; ViewModel tests in androidTest land in `src/test`. Verifiable state: `src/androidTest` contains smoke paths, migration tests, and platform-forced tests only, and the suite's wall time dropped by the expected factor.

**Stage 4 -- make the floor hold (continuous).** Kover branch floors set per module at honest values (10.2), the mutation spot check scheduled (10.3), the screenshot suite for the design-system set recorded (7.2), the CI lanes and caching configured (9.1-9.3). Verifiable state: V-01 through V-36 can be marked with evidence on a random PR -- adoption is done when the checklist no longer needs a special run.

The ordering is deliberate: policy before harness before placement before floors. A team that starts with coverage floors rewrites tests to hit numbers while the flake policy is missing, and produces the worst of both worlds -- an expensive suite that still lies.

### 12.11 Symptom drills: read the symptom, name the section

The drills compress the file into the form used in triage: the symptom a developer actually reports, and the section that carries the fix. Use them in review comments -- "symptom 4, see 6.3" -- instead of restating the fix.

| # | Symptom | Diagnosis | Section with the fix |
|---|---------|-----------|----------------------|
| 1 | "Passes locally, fails in CI, passes on retry" | Time or order cause; the tree in 6.2 routes it | 6.2-6.3 |
| 2 | "The whole test class went red after a rename" | Reflection or interaction-only assertions | 11.2, 11.3 |
| 3 | "Suite minutes doubled this month" | Pyramid inversion or missing caches | 1.3, 9.3-9.4 |
| 4 | "One test hangs the suite" | Unbounded collection or a never-idle resource | 5.2, 4.4 |
| 5 | "Bug shipped; the suite is green" | Missing branch test or coverage illusion | 10.1, 10.3 |
| 6 | "Compose test fails only in CI" | Animation never settles; frame clock not driven | 4.3 |
| 7 | "DAO test fails on device, passes on JVM" | Robolectric SQLite divergence; move to instrumented | 3.2, 1.2 |
| 8 | "API change crashed a screen" | Contract fixture was hand-written, not recorded | 3.4 |
| 9 | "Screenshot suite disabled by the team" | Golden churn; matrix too broad | 7.3 |
| 10 | "Emulator lane flaky on one runner" | Image drift; pin with managed devices | 9.2 |
| 11 | "Fixing one test broke three others" | Shared mutable fixture or golden-master drift | 11.5, 11.10 |
| 12 | "Coverage says 80%, reviewers find untested paths" | Floors set repo-wide, branches unexamined | 10.2 |

Drills 1, 6, and 10 account for the majority of real triage traffic; the rest are the once-a-quarter surprises that the checklist is designed to prevent. When a drill's fix requires a section that keeps coming back empty (the section names no owner, no command), that is a bug in this file -- file it against the pack, the same standard the checklist applies to the code it reviews.

### 12.12 Command index

Every command this file asks a human or CI to run, in one place:

| Command | Proves | Gate/checklist |
|---------|--------|----------------|
| `./gradlew :core:domain:test` | Domain rules run on the JVM | T-01, V-01 |
| `./gradlew :feature:articles:test` | ViewModel and repository tests, rings 1-2 | T-02, T-05 |
| `./gradlew :feature:articles:test --tests "ArticleListViewModelTest" --rerun` | The test is deterministic under repetition | V-26 prep |
| `grep -rn "Thread.sleep\|runBlocking" src/test --include=*.kt` | No real time in JVM tests | T-02, V-02 |
| `grep -rn "Thread.sleep" src/androidTest` | No sleeps in Compose tests | T-08, V-21 |
| `grep -rn "allowMainThreadQueries" --include=*.kt | grep -v test` | The test-only flag stayed test-only | V-13 |
| `./gradlew :core:data:testDebugUnitTest --tests "*ContractTest"` | Recorded fixtures decode through the production deserializer | T-04, V-15 |
| `./gradlew :core:data:connectedAtdDebugAndroidTest` | Smoke and migration tests against a managed device | T-06, T-07 |
| `./gradlew :core:designsystem:recordPaparazzi` | Goldens written for review | R-AND-53, V-29 |
| `./gradlew :core:designsystem:verifyPaparazzi` | Rendering matches the reviewed goldens | R-AND-53, V-29 |
| `./gradlew :feature:articles:koverHtmlReport :feature:articles:koverVerify` | Branch floor holds for the module | V-34 |
| `./gradlew :feature:articles:connectedDebugAndroidTest -Pshard=2` | Sharded instrumented lane runs | 9.4 |

Commands are the evidence format: each checklist item above names one, and a gate mark without the command's output attached is the unverified-claim case the gate rules already describe (`../checklists/android-gate-checklists.md` section 1.2). When a command here and a gate item's verify line differ in wording, prefer the gate's -- this index is the convenience copy, not the source.

### 12.13 Where to go next

- The concurrency mechanics behind sections 2 and 5 -- scopes, exception propagation, cancellation, virtual time -- are in `coroutines-and-flow-depth.md`, sections 7 and 20 of this directory; this file deliberately uses, but does not re-teach, those mechanics.
- The screen-state layer that consumes the tested flows is in `android-compose-ui-states.md` of the same directory.
- The annotated six-part topics the gate items reference live in `../examples/annotated-kotlin-examples.md`; the pair for repository cache invariants is the one section 3.3 builds on.
- The laws that make the pyramid's bottom ring possible -- domain purity, injectable time -- are LAW-01 and LAW-12 in `../laws/android-architecture-laws.md`.
- The workflow that ends with the test gate is `../workflows/android-feature-workflows.md`; the gate's full item text with evidence formats is `../checklists/android-gate-checklists.md` section 8.

The maintenance rule for this file: when a new test pattern earns its place, it arrives as a snippet with a why-line, enters the decision table it belongs to, and gains one checklist item in 12.1-12.6 -- all three, or none, so the depth reference, the tables, and the checklist never drift apart. When a pattern stops matching practice, it is edited or deleted here first, and the gate item that cites it is updated in the same PR; a depth reference that cites a gate the team no longer runs is the golden-master drift of documentation, and section 11.10 has already shown what that costs.

### 12.14 Appendix A: the complete harness, assembled

Sections 2.2, 2.3, and 8.1 each showed a fragment; this appendix shows the fragments assembled into the one file a module actually contains. It is the shape a reviewer should expect to find in `src/test` of every feature module, and the shape the drift check in 11.10 protects:

```kotlin
// :feature:articles  test/ArticleListHarness.kt
// One file owns: the test scope, the fakes, the fixtures, the subject factory.
// Test classes receive it as a property; nothing about the arrangement is re-declared anywhere else.

@OptIn(ExperimentalCoroutinesApi::class)
class ArticleListHarness {
    val testDispatcher = StandardTestDispatcher()
    val testScope = TestScope(testDispatcher)
    val dispatchers = DispatcherProvider(testDispatcher, testDispatcher, testDispatcher)
    val clock: Clock = Clock.fixed(Instant.ofEpochMilli(1_000), ZoneOffset.UTC)
    val repo = FakeArticleRepository()

    // The only place SavedStateHandle is built; the query parameter is the only variation tests need.
    fun savedState(query: String? = null) = SavedStateHandle(
        if (query == null) emptyMap() else mapOf("query" to query),
    )

    fun vm(query: String? = null) = ArticleListViewModel(repo, dispatchers, clock, savedState(query))

    // A ready state to arrange in one line; tests that need specific rows use the builder directly.
    fun seedReadyFeed(count: Int = 3): List<Article> {
        val rows = (1L..count).map { article { id = it; title = "Article $it" } }
        repo.feed.value = rows
        return rows
    }
}
```

And the test class that consumes it -- five tests, no setup code of its own:

```kotlin
// :feature:articles  test/ArticleListViewModelTest.kt
class ArticleListViewModelTest {

    private val h = ArticleListHarness()

    @Test
    fun `loads - emits Loading then Ready`() = h.testScope.runTest {
        val rows = h.seedReadyFeed()
        val vm = h.vm()
        val states = vm.state.testIn(backgroundScope)

        h.testDispatcher.scheduler.advanceUntilIdle()

        states.assertSequence(ArticleListState.Loading, ArticleListState.Ready(rows))
    }

    @Test
    fun `refresh failure with rows on disk - stale stays, retryable error follows`() =
        h.testScope.runTest {
            h.seedReadyFeed()
            val vm = h.vm()
            val states = vm.state.testIn(backgroundScope)
            h.testDispatcher.scheduler.advanceUntilIdle()

            h.repo.refreshError = LoadResult.Failure(ErrorReason.Network.Unreachable, canRetry = true)
            vm.retry()
            h.testDispatcher.scheduler.advanceUntilIdle()

            states.assertThat().itemAt(1).isInstanceOf(ArticleListState.Error.Retryable::class.java)
        }

    @Test
    fun `retry recovers - Ready returns after the fake stops failing`() = h.testScope.runTest {
        h.seedReadyFeed()
        h.repo.refreshError = LoadResult.Failure(ErrorReason.Network.Unreachable, canRetry = true)
        val vm = h.vm()
        val states = vm.state.testIn(backgroundScope)
        vm.retry()
        h.testDispatcher.scheduler.advanceUntilIdle()

        h.repo.refreshError = null
        vm.retry()
        h.testDispatcher.scheduler.advanceUntilIdle()

        states.assertThat().itemAt(2).isEqualTo(ArticleListState.Ready(h.repo.feed.value))
    }

    @Test
    fun `process death - query restored from SavedStateHandle`() = h.testScope.runTest {
        val first = h.vm(query = "compose")
        h.testDispatcher.scheduler.advanceUntilIdle()

        val restored = ArticleListViewModel(
            h.repo, h.dispatchers, h.clock,
            SavedStateHandle(mapOf("query" to "compose")),
        )

        assertEquals("compose", first.state.value.queryOrNull())
        assertEquals("compose", restored.state.value.queryOrNull())
    }

    @Test
    fun `open - emits OpenDetail exactly once`() = h.testScope.runTest {
        val vm = h.vm()
        vm.events.test {
            vm.open(ArticleId(7))
            assertEquals(ArticleListEvent.OpenDetail(ArticleId(7)), awaitItem())
            expectNoEvents()
        }
    }
}
```

Three properties to verify when reviewing a harness file like this one: the fakes are the module's shared fakes, not re-declared here; the only `SavedStateHandle` construction in the module is `savedState()` (except the process-death test, which intentionally builds the system-delivered copy); and every test method contains arrangement, act, assert in that visual order -- a reader should be able to say what each test proves without reading the harness. When a test needs a variation the harness does not offer, the variation goes into the harness first and the test second, so the next test that needs it gets it for free.

### 12.15 Appendix B: doubles, naming, and the shared test module

The three kinds of test double this file uses, and the decision between them:

| Double | Use when | Do not use when | Lives in |
|--------|----------|-----------------|----------|
| Hand-written fake | The interface is small and domain-owned; behavior is the test's subject | The interface has 20 methods you never call | `fakes/` of the module's test source set |
| Mocking framework | Third-party interface you cannot fake cheaply; glue code where the call is the contract | The assertion would be `verify` on an interaction that is not user-visible behavior | Same test file, locally |
| Recorded fixture | The subject is serialization against a real service | The scenario has no recorded capture yet -- record one first (R-AND-52) | `src/test/resources/fixtures/` |

The default order is fake, then fixture, then mock -- the FAQ Q55 answer, restated as a rule of thumb: mocks are the last resort because their assertions default to implementation shape, and sections 11.2 and 11.3 are the failure gallery that results.

Naming conventions, enforced by review because consistency is what makes test failures readable:

| Subject | Convention | Example |
|---------|------------|---------|
| Test method | Sentence with the transition stated | `loads - emits Loading then Ready` |
| Fake class | `Fake` + interface name | `FakeArticleRepository` |
| Builder function | lowercase subject | `article { ... }` |
| Object mother | plural domain noun | `Articles.short()` |
| Fixture file | name + version + scenario | `feed_v3_empty.json` |
| Compose tag | widget + role, snake_case | `list_error_message` |
| Harness | subject + `Harness` | `ArticleListHarness` |

The shared test module question, decided once: when two modules need the same fake or the same builder, extract a `:core:testing` module rather than copy. The module contains fakes for the domain interfaces, builders, the dispatcher provider alias for tests, and nothing Android-specific -- a `:core:testing` that depends on the app module is the classic circular-dependency mistake, and the dependency direction (feature test sourcesets may depend on `:core:testing`; `:core:testing` depends only on `:core:domain`) is what keeps it honest. The cost of the module is one more build file; the cost of not having it is the drift of section 11.10 multiplied by every module.

### 12.16 Appendix C: self-test drills

Fifteen questions for onboarding or for a team session; each answer is one sentence and cites the section that carries the full method. If any answer takes more than the section, the drill did its job -- go read the section.

1. Where does a ViewModel state-machine test run, and why not on an emulator? (Ring 1; the emulator adds boot time and flake surface without touching the assertion -- 1.2.)
2. Why `StandardTestDispatcher` over `UnconfinedTestDispatcher` in the harness? (Queued execution surfaces a missing `launch` as a missing state instead of a passing race -- 2.2.)
3. What does the third assertion in 5.1's theme test guard? (That a duplicate value produces no emission -- the `StateFlow` contract.)
4. What makes the fake repository's `refreshGate` useful? (It parks `refresh()` at a suspension point so single-flight can be proven -- 2.3, 3.3.)
5. Why assert inside the 299 ms window in a debounce test? (Because a removed `debounce` still passes a final-state-only assertion -- 2.4.)
6. Why is `Channel` preferred over `SharedFlow(replay = 1)` for events? (Replay re-delivers a consumed navigation event on re-collection -- 2.6.)
7. What two things does `runMigrationsAndValidate` check? (Schema agreement with the entities, and that the migration code ran -- 3.6.)
8. Why is `allowMainThreadQueries()` acceptable in a DAO test? (The test asserts query semantics, not threading, and the flag is grepped out of main source -- 3.2, V-13.)
9. What does `mainClock.autoAdvance = false` fix that `waitUntil` does not? (Frame-accurate animation assertions with zero wall-clock dependence -- 4.3.)
10. Why must the screenshot matrix stay small? (Golden churn outpaces review capacity and the suite atrophies -- 7.3.)
11. What is the difference between the quarantine lane and job-level retry? (Quarantine is per-test, tracked, and expiring; a job retry hides new flakes and doubles minutes -- 6.4, 9.5.)
12. What does a missed mutation in the 10.3 table mean? (A known branch has no test that would fail if the branch were wrong -- a concrete test to write.)
13. Why is a companion-object fixture an anti-pattern? (It is mutable state shared across tests, so order and parallelism change results -- 11.5.)
14. What does `expectNoEvents()` prove in the event test? (That the event channel does not replay -- the contract that prevents re-navigation -- 2.6.)
15. Why must the harness live in exactly one file per module? (Two copies drift; the drifted copy tests a protocol production no longer implements -- 11.10, 12.14.)

### 12.17 Appendix D: maintenance record

This file changes with the practices it documents; the record below is the change log the maintenance rule in 12.13 requires, so reviewers can tell drift from deliberate revision:

| Date | Sections touched | Change |
|------|------------------|--------|
| Initial | 1-12 | File created: pyramid decision table, six-snippet groups for ViewModel, data, Compose; five Flow patterns; flake taxonomy and diagnosis tree; screenshot strategy; fixtures; CI lanes; coverage spot checks; ten anti-patterns; verification checklist with appendices. |

The update ritual is one line per change, in the same PR as the change: what moved, and which gate item or rule citation followed. A depth reference with no record is a reference nobody can trust on a merge review -- the same standard of evidence this file applies to everything else, applied to itself.

### 12.18 Appendix E: reading the eight failure messages

Most suite-triage time is spent translating a failure message into a cause. The eight messages below cover the majority of failures this file's suite shapes produce; each entry gives the message shape, the first reaction, and the section with the fix.

| Message shape | First reaction | Section |
|---------------|----------------|---------|
| `expected: <Ready(...)> but was: <Loading>` in a ViewModel test | A state was asserted before the pipeline ran; check for a missing `advanceUntilIdle()` between act and assert | 2.2 |
| `expected item but none was emitted within 3000 ms` (Turbine) | The producer never emitted: a missing `launch`, a gate that was never released, or a flow that conflate-dropped the value | 2.2, 2.3, 5.5 |
| `Expected exactly one network call, was 2` | Single-flight is broken: the second refresh reached the seam; read the fake's gate state | 3.3 |
| `Multiple nodes found with text: "OK"` | Ambiguous matcher riding a localized string; switch to the structural tag | 4.1, 11.9 |
| `awaitIdle timed out` in a Compose test | An infinite animation is running; drive `mainClock` or exclude the animation subtree | 4.3, 6.1 |
| `The test framework timed out` with no assertion failure | An unbounded collection or a never-idle resource; find the collector without `take` or cancellation | 5.2, 4.4 |
| `Screenshot mismatch: expected .../goldens/x.png got .../reports/x.png` | A rendering change; open both images, decide record-or-revert, and review the diff like code | 7.2 |
| `Migration didn't properly handle: articles(...)` | Entity and migration disagree on a column; fix the migration, not the entity | 3.6 |

Three reading habits cut triage further. Read the last test-code frame, not the framework frames above it -- the cause is always the deepest frame in `src/test` or `src/main`. Distinguish a failure from a timeout: a failure is information about behavior, a timeout is information about the harness, and they route to different sections. And when a message names a state you did not expect, resist fixing the assertion to match it -- an assertion "fixed" by restating the wrong behavior is the quiet corruption the gate's evidence standard exists to prevent.

### 12.19 Appendix F: the one-page digest

The whole file for the reader in a hurry, in one screen -- each line is a section, and the section is the full method:

- A test lives in the cheapest ring that can see the bug; the 1.2 table makes the placement a lookup, not a debate.
- ViewModel tests run on the JVM with a `TestScope`, queued dispatchers, fakes, and ordered state-sequence assertions that include `Loading` (2.2).
- Fakes are hand-written, shared per module, and carry counters and gates so concurrency contracts become plain assertions (2.3, 3.3).
- Serialization is contract-tested against recorded, version-named fixtures; error bodies and malformed payloads are fixtures too (3.4).
- Every `ErrorReason` maps to a test with `canRetry` asserted; the mapping table is the UI's retry button, under test (3.5).
- Compose tests talk to semantics and tags, drive animations with `mainClock`, and never sleep (4.1-4.3).
- Async resources are taught to the idle detector or waited on with semantics predicates; list tests scroll with intent (4.4-4.5).
- `StateFlow` tests assert resting values and no-duplicate-emission; cancellation operators get completion-recording fakes; `SharingStarted` policies are pinned by the grace-window test (5.1-5.4).
- Flake has seven named causes, one diagnosis tree, one fix table, and a quarantine policy with owners, expiry, and a budget (6.1-6.4).
- Screenshots belong to the design-system set and primary screen states at one reference device; goldens are reviewed diffs, not mechanical updates (7.2-7.3).
- Fixtures are method-local, builder-based, and realistic across the dimension checklist; JSON fixtures are named, versioned, recorded (8.1-8.3).
- CI runs three lanes -- JVM gate, instrumented gate on managed devices, nightly matrix -- with AVD caching, stable shard keys, and failure artifacts (9.1-9.7).
- Coverage is a gap detector: per-module branch floors, weekly mutation spot checks, no repo-wide vanity number (10.1-10.4).
- The gallery's ten anti-patterns are greppable shapes; the harness, the fakes, and the fixture builders are the fixes (11.1-11.10).
- The checklist (12.1-12.6), the review pass (12.7), and the cross-reference map (12.8) turn all of the above into marks with evidence -- the same standard the rest of the pack runs on.

That is the contract: every test in this file's shape proves one behavior, in milliseconds where possible, deterministically always, with evidence a reviewer can run. Everything else is the anti-pattern gallery.

### 12.20 Appendix G: glossary

Terms as this pack uses them; where a term has a home section, the definition is one link away.

- **Ring (1-4)** -- the four layers of the test pyramid: pure JVM, Robolectric, Compose UI, instrumented. Placement is a lookup in 1.2, not a judgment call.
- **Home ring** -- the ring a test subject belongs to per the decision table; moving a test down a ring is a placement fix, moving it up needs a platform-forced reason.
- **Harness** -- the one file per module that owns scope, fakes, fixtures, and the subject factory (2.2, 12.14). Two copies of a harness is the drift of 11.10.
- **Fake** -- a working implementation of a domain interface kept in test source; carries counters and gates so concurrency contracts become assertions (2.3).
- **Gate** -- a fake's mechanism for parking a coroutine at a suspension point so a test can prove ordering or single-flight (2.3, 3.3).
- **Object mother** -- a factory of named canonical fixtures for tests that do not care about field values (8.1).
- **Builder** -- a fixture constructor whose defaults are realistic and whose overrides are the point of the test (8.1).
- **Contract test** -- a decoding test against a recorded fixture file, version-named, that breaks when the API changes shape (3.4, R-AND-52).
- **Semantics tree** -- Compose's accessibility tree; the contract Compose tests assert against, addressed via tags and roles (4.1, R-AND-51).
- **Test tag** -- a stable structural name on a composable, convention `widget_role`, interpolated with stable keys for lists (4.1).
- **Virtual time** -- the `TestScope`/`mainClock` clock tests control instead of wall time; the reason timing tests do not flake (2.4, 4.3).
- **Idle resource** -- the registration that tells a Compose test an external async system is busy, so await-based synchronization stays deterministic (4.4).
- **Single-flight** -- the repository contract that concurrent refreshes produce one network call (3.3, T-05).
- **Stale fallback** -- the repository contract that a failed refresh keeps serving cached rows (3.3, T-05).
- **Flake** -- a test that passes and fails without a code change; always a determinism bug with a named cause in 6.1, never "just flaky".
- **Quarantine** -- the tracked, expiring removal of a flaky test from the merge gate into a reporting lane (6.4, 9.5).
- **Golden** -- a committed screenshot compared pixel-wise in CI; updated by reviewed diff only (7.2).
- **Mutation spot check** -- the weekly manual audit that mutates one site per 10.3's table and expects a test to fail (10.3).
- **Branch floor** -- the per-module Kover bound set at the module's honest achieved value; a gap detector, not a goal (10.2).
- **Evidence** -- the command output, artifact, or code excerpt that turns a checklist mark from a claim into a fact (12.1-12.6, and the gate's own rules).

### 12.21 Appendix H: a worked test-gate review, in dialogue

The checklist items are easiest to trust after watching one run end to end. Below, a review of a PR that adds an offline-first bookmark screen, abbreviated to the test-gate items; marks follow the gate's own rules (`../checklists/android-gate-checklists.md` sections 1 and 8).

**Reviewer:** T-02 first -- where are the ViewModel tests, and do they assert the sequence?

**Author:** One class, harness-based. The load test asserts `Loading` then `Ready`; the offline test asserts `Ready(cached)` then `Error.Retryable` when refresh fails. Harness is `BookmarkHarness`, the only `SavedStateHandle` construction in the module.

**Reviewer:** Good shape -- that is 12.14 exactly. T-05: the repository is new; show me single-flight.

**Author:** Here -- two concurrent `refresh()` launches, `assertEquals(1, remote.requestCount)`. And stale fallback: refresh fails with rows on disk, `observeFeed` still serves them.

**Reviewer:** Accepted, both tests by name are in the PR description. Now the part I always push on: T-03, the `ErrorReason` mapping.

**Author:** Three reasons reachable from this screen: `Network.Unreachable` (retryable), `Content.NotFound` (fatal), `Auth.Expired` (fatal, navigates to sign-in). One test each, `canRetry` asserted, plus the navigation assertion on the expired path.

**Reviewer:** The navigation one is the test most teams skip; noted as PASS. T-08: the Compose tests -- any sleeps?

**Author:** `grep -rn "Thread.sleep" src/androidTest` returns nothing. The empty-state fade-in is driven with `mainClock.autoAdvance = false` and `advanceTimeBy(250)`; image loading goes through the Coil idle adapter from 4.4.

**Reviewer:** Paste the empty grep output into the PR and that mark stands. One open item: the smoke path for the deep-link entry -- T-07 wants one instrumented test per feature.

**Author:** `BookmarkSmokeTest` launches via `bookmarks://` and asserts the first row. It runs on the ATD managed device, API 34.

**Reviewer:** Same image as the gate lane? If the smoke runs on a different image, a quarantine-lane-only failure is a real signal and a gate-lane flake is hidden -- 9.5's rule.

**Author:** Same `groups` block, same image. I will paste the job YAML link.

**Reviewer:** One more: R-AND-53 is scoped to critical components -- did anything in this PR enter the screenshot suite?

**Author:** The bookmark card did. Two snapshots at the reference device, light and dark, recorded and attached as images to the PR. The `recordPaparazzi` diff touches only the two new goldens.

**Reviewer:** That is the reviewable diff 7.2 asks for -- PASS. Last: the flake question. Two tests in this PR touched a locale-formatted date. Did you pin the locale?

**Author:** The harness pins `Locale.US` and UTC in `@Before` -- 6.3's one-liner. The date test also sets an explicit `Clock`, so it cannot depend on the runner's midnight.

**Reviewer:** Gate passes on my read: T-01 through T-08 PASS with the evidence named above; no exceptions needed. The tally card goes in the PR, and the two greps' outputs are the artifacts I will attach.

The shape of that dialogue is the point: every exchange is a mark, an evidence artifact, and a section of this file -- never an opinion about style. The reviewer asked for greps and test names, the author pointed at fakes and harness files, and nothing needed a phrase like "I think this is fine"; where it nearly did (the smoke-test image), the checkable fact -- which device group -- settled it in one line.

The same dialogue under a weaker author is where the FAIL marks earn their keep: "I did not write a repository test because the DAO test covers it" is a placement claim refutable from the 1.2 table; "the flake will be fixed later" is a promise, which the gate treats as FAIL with an expiry; "the smoke test runs on my emulator" is not evidence at all, because evidence from a developer machine names no image and no image means no reproduction. A review that ends with three FAILs and a written plan is a successful review -- the gate's job is the evidence standard, not the outcome.

### 12.22 Final notes

Two reminders close the file. First, the sections above are the methods, but the rules own the requirements: R-AND-49 through R-AND-54 in `../rules/android-rule-catalog.md` say what must hold, this file says how, and the gate items T-01 through T-08 say with what evidence. Second, a test suite is a product with users -- every engineer who waits on CI, reads a failure, or updates a golden -- and the same review standards this pack applies to features apply to it: naming that states intent, structure that survives refactor, and deletions done on purpose rather than by atrophy. When a pattern here stops matching how the team actually tests, change the pattern here first, then the code -- not the other way around.

And one standing invitation for the reader who disagrees with any placement decision in section 1.2 or any policy edge in section 6.4: the disagreement is most useful as a row. Bring the concrete subject, the ring it was given, and the failure that motivated the change; if the row survives a re-reading by someone who did not write the PR -- the same N/A test the gate applies in section 1.3 of the checklists -- it belongs here, and the update ritual in 12.17 records it. That is how the file stays a reference instead of becoming one more document the suite outgrew.

-- End of file.
